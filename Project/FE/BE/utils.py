import re
import pandas as pd

AA = set(list("ACDEFGHIKLMNPQRSTVWY"))

hydro = {
"A":1.8,"C":2.5,"D":-3.5,"E":-3.5,"F":2.8,"G":-0.4,"H":-3.2,"I":4.5,
"K":-3.9,"L":3.8,"M":1.9,"N":-3.5,"P":-1.6,"Q":-3.5,"R":-4.5,"S":-0.8,
"T":-0.7,"V":4.2,"W":-0.9,"Y":-1.3
}

vol = {
"A":88.6,"C":108.5,"D":111.1,"E":138.4,"F":189.9,"G":60.1,"H":153.2,"I":166.7,
"K":168.6,"L":166.7,"M":162.9,"N":114.1,"P":112.7,"Q":143.8,"R":173.4,"S":89.0,
"T":116.1,"V":140.0,"W":227.8,"Y":193.6
}

charge = {a:0 for a in AA}
for a in ["D","E"]:
    charge[a] = -1
for a in ["K","R","H"]:
    charge[a] = 1
    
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



def get_gene_features(g, gene_stats, global_mean):
    if g in gene_stats.index:
        m = gene_stats.loc[g, "mean"]
        c = gene_stats.loc[g, "count"]
    else:
        m = global_mean
        c = 0
    return (c*m + 50*global_mean)/(c+50), c

def add_gene_features(df, gene_stats, global_mean):
    priors, counts = [], []

    for g in df["gene_symbol"]:
        p, c = get_gene_features(g, gene_stats, global_mean)
        priors.append(p)
        counts.append(c)

    df["gene_prior"] = priors
    df["gene_count"] = counts
    df["gene_rare"] = (df["gene_count"] < 5).astype(int)

    return df