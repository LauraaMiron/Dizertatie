from flask import Flask, request, jsonify
import pickle
import pandas as pd

app = Flask(__name__)

model = pickle.load(open("model.pkl", "rb"))
encoder = pickle.load(open("encoder.pkl", "rb"))
threshold = pickle.load(open("threshold.pkl", "rb"))

from main import add_variant_features, add_gene_features, feature_cols

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    protein_change = data["protein_change"]
    gene_symbol = data["gene_symbol"]

    df = pd.DataFrame({
        "protein_change": [protein_change],
        "gene_symbol": [gene_symbol]
    })

    df = add_variant_features(df)
    df = add_gene_features(df)

    df["aa_from"] = encoder.transform(df["aa_from"].astype(str))
    df["aa_to"] = encoder.transform(df["aa_to"].astype(str))

    X = df[feature_cols].values

    prob = model.predict_proba(X)[0]
    pred = int(prob >= threshold)

    return jsonify({
        "prediction": "PATHOGENIC" if pred == 1 else "BENIGN",
        "probability": float(prob)
    })


if __name__ == "__main__":
    app.run(debug=True)