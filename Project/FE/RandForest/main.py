import re
import time
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from mmodel.DecisionTree import DecisionTree

from sklearn.model_selection import GroupShuffleSplit
from sklearn.metrics import (
    roc_auc_score,
    classification_report,
    confusion_matrix,
    roc_curve,
    precision_recall_curve,
    f1_score
)

from sklearn.preprocessing import LabelEncoder
from mmodel.RandomForest import RandomForest
# =========================
# Logger
# =========================
def log(msg):
    print(f"[{time.strftime('%H:%M:%S')}] {msg}", flush=True)


# =========================
# 1) Load dataset
# =========================
log("STEP 1: Loading dataset...")
df = pd.read_csv("dataset_AB_full.csv")

log(f"Dataset shape: {df.shape}")
log(f"Columns: {list(df.columns)}")

y = df["label"].astype(int).values

unique, counts = np.unique(y, return_counts=True)
log(f"Label distribution: {dict(zip(unique, counts))}")


# =========================
# 2) Feature engineering
# =========================
log("STEP 2: Feature engineering...")

AA = set(list("ACDEFGHIKLMNPQRSTVWY"))

hydro = {"A":1.8,"C":2.5,"D":-3.5,"E":-3.5,"F":2.8,"G":-0.4,"H":-3.2,"I":4.5,
"K":-3.9,"L":3.8,"M":1.9,"N":-3.5,"P":-1.6,"Q":-3.5,"R":-4.5,"S":-0.8,
"T":-0.7,"V":4.2,"W":-0.9,"Y":-1.3}

vol = {"A":88.6,"C":108.5,"D":111.1,"E":138.4,"F":189.9,"G":60.1,"H":153.2,"I":166.7,
"K":168.6,"L":166.7,"M":162.9,"N":114.1,"P":112.7,"Q":143.8,"R":173.4,"S":89.0,
"T":116.1,"V":140.0,"W":227.8,"Y":193.6}

charge = {a:0 for a in AA}
for a in ["D","E"]: charge[a] = -1
for a in ["K","R","H"]: charge[a] = 1


def parse_protein_change(hgvsp):
    if not isinstance(hgvsp, str):
        return None, None, None
    s = hgvsp.strip()
    if s.startswith("p."):
        s = s[2:]

    m1 = re.match(r"^([A-Z])(\d+)([A-Z])$", s)
    if m1:
        return m1.group(1), int(m1.group(2)), m1.group(3)

    return None, None, None


def add_variant_features(d):
    d = d.copy()
    aa_from, aa_to, pos = [], [], []

    for v in d["protein_change"].astype(str):
        f, p, t = parse_protein_change(v)
        aa_from.append(f)
        aa_to.append(t)
        pos.append(p)

    d["aa_from"] = aa_from
    d["aa_to"] = aa_to
    d["aa_pos"] = pd.Series(pos).fillna(0)

    d["hydro_diff"] = [hydro.get(t,0)-hydro.get(f,0) if f and t else 0 for f,t in zip(aa_from,aa_to)]
    d["vol_diff"] = [vol.get(t,0)-vol.get(f,0) if f and t else 0 for f,t in zip(aa_from,aa_to)]
    d["charge_diff"] = [charge.get(t,0)-charge.get(f,0) if f and t else 0 for f,t in zip(aa_from,aa_to)]
    d["pos_missing"] = (d["aa_pos"] == 0).astype(int)

    return d


df = add_variant_features(df)

log("Feature engineering done")
log(f"Example rows:\n{df.head(3)}")


# =========================
# 3) Split
# =========================
log("STEP 3: Splitting dataset...")

groups = (
    df["gene_symbol"].astype(str) + "_" +
    df["protein_change"].astype(str) + "_" +
    df["aa_pos"].astype(str)
)

gss1 = GroupShuffleSplit(test_size=0.4, random_state=42, n_splits=1)
train_idx, temp_idx = next(gss1.split(df, y, groups))

df_train = df.iloc[train_idx].copy()
df_temp = df.iloc[temp_idx].copy()
y_train = y[train_idx]
y_temp = y[temp_idx]

groups_temp = groups.iloc[temp_idx]

gss2 = GroupShuffleSplit(test_size=0.5, random_state=42, n_splits=1)
val_idx, test_idx = next(gss2.split(df_temp, y_temp, groups_temp))

df_val = df_temp.iloc[val_idx].copy()
df_test = df_temp.iloc[test_idx].copy()
y_val = y_temp[val_idx]
y_test = y_temp[test_idx]

log(f"Train={len(df_train)}, Val={len(df_val)}, Test={len(df_test)}")
log(f"Train label dist: {np.bincount(y_train)}")
log(f"Val label dist: {np.bincount(y_val)}")
log(f"Test label dist: {np.bincount(y_test)}")


# =========================
# 4) Gene features
# =========================
log("STEP 4: Computing gene statistics...")

gene_stats = df_train.groupby("gene_symbol")["label"].agg(["mean","count"])
global_mean = y_train.mean()

log(f"Global mean (pathogenic rate): {global_mean:.4f}")
log(f"Number of genes in train: {len(gene_stats)}")


def get_gene_features(g):
    if g in gene_stats.index:
        m = gene_stats.loc[g, "mean"]
        c = gene_stats.loc[g, "count"]
    else:
        m = global_mean
        c = 0
    return (c*m + 50*global_mean)/(c+50), c


def add_gene_features(df):
    priors, counts = [], []
    for g in df["gene_symbol"]:
        p, c = get_gene_features(g)
        priors.append(p)
        counts.append(c)
    df["gene_prior"] = priors
    df["gene_count"] = counts
    df["gene_rare"] = (df["gene_count"] < 5).astype(int)
    return df


df_train = add_gene_features(df_train)
df_val = add_gene_features(df_val)
df_test = add_gene_features(df_test)

log("Gene features added")


# =========================
# 5) Encode AA
# =========================
log("STEP 5: Encoding amino acids...")

aa_encoder = LabelEncoder()
aa_encoder.fit(pd.concat([df_train["aa_from"], df_train["aa_to"]]).astype(str))

for d in [df_train, df_val, df_test]:
    d["aa_from"] = aa_encoder.transform(d["aa_from"].astype(str))
    d["aa_to"] = aa_encoder.transform(d["aa_to"].astype(str))

log("AA encoding done")
# =========================
# Prepare feature matrices
# =========================
feature_cols = [
    "gene_prior","gene_count","gene_rare",
    "aa_pos","hydro_diff","vol_diff",
    "charge_diff","pos_missing","aa_from","aa_to"
]

X_train = df_train[feature_cols].values
X_val = df_val[feature_cols].values
X_test = df_test[feature_cols].values
log(f"Train shape: {X_train.shape}, Val shape: {X_val.shape}, Test shape: {X_test.shape}")

# =========================
# Apply SMOTE
# =========================
from imblearn.over_sampling import SMOTE

smote = SMOTE(sampling_strategy='auto', random_state=42)
X_train_res, y_train_res = smote.fit_resample(X_train, y_train)
log(f"Train shape after SMOTE: {X_train_res.shape}, {np.bincount(y_train_res)}")

# =========================
# Train model
# =========================
model = RandomForest(
    n_trees=200,
    max_depth=5,
    min_samples_leaf=3,
    class_weights=None
)

model.fit(X_train_res, y_train_res)

val_prob = model.predict_proba(X_val)
test_prob = model.predict_proba(X_test)

log("Model training done")
# =========================
# 7) Threshold tuning
# =========================
log("STEP 7: Threshold tuning...")

best_t = 0.5
best_f1 = 0

for t in np.linspace(0.1, 0.95, 18):
    pred = (val_prob >= t).astype(int)
    f1 = f1_score(y_val, pred)
    log(f"Threshold {t:.2f} -> F1: {f1:.4f}")

    if f1 > best_f1:
        best_f1 = f1
        best_t = t

log(f"Best threshold: {best_t:.2f} | F1: {best_f1:.4f}")


# =========================
# 8) Final evaluation
# =========================
log("STEP 8: Final evaluation...")

test_pred = (test_prob >= best_t).astype(int)

print("\nClassification Report:")
print(classification_report(y_test, test_pred))


# Confusion Matrix
cm = confusion_matrix(y_test, test_pred)

plt.imshow(cm)
plt.title(f"Confusion Matrix (t={best_t:.2f})")
plt.colorbar()

for i in range(cm.shape[0]):
    for j in range(cm.shape[1]):
        plt.text(j,i,cm[i,j],ha="center",va="center")

plt.xlabel("Predicted")
plt.ylabel("True")
plt.show()

import pickle

pickle.dump(model, open("model.pkl","wb"))
pickle.dump(aa_encoder, open("encoder.pkl","wb"))
pickle.dump(best_t, open("threshold.pkl","wb"))

# ROC
test_auc = roc_auc_score(y_test, test_prob)
log(f"Test AUC: {test_auc:.4f}")

fpr, tpr, _ = roc_curve(y_test, test_prob)

plt.plot(fpr, tpr, label=f"AUC={test_auc:.3f}")
plt.plot([0,1],[0,1],"--")
plt.legend()
plt.title("ROC Curve")
plt.show()

pickle.dump(gene_stats, open("gene_stats.pkl", "wb"))
pickle.dump(global_mean, open("global_mean.pkl", "wb"))


# Feature importance
log("Feature importance:")
importances = model.feature_importances_

for name, val in sorted(zip(feature_cols, importances), key=lambda x: -x[1]):
    print(f"{name}: {val:.4f}")
