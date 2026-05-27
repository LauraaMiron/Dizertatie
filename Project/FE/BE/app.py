from fastapi import Depends, FastAPI, HTTPException
import pickle
import pandas as pd

from jwtEncode import create_access_token, verify_token
from db import add_entry, create_user, get_entries_by_user, list_users, verify_user
from utils import add_variant_features, add_gene_features
from config import feature_cols
import sys
import os
from fastapi.middleware.cors import CORSMiddleware
from werkzeug.security import generate_password_hash, check_password_hash

sys.path.append(os.path.abspath("C:/Users/Laura/Desktop/FE/RandForest"))
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = pickle.load(open("model.pkl", "rb"))
encoder = pickle.load(open("encoder.pkl", "rb"))
threshold = pickle.load(open("threshold.pkl", "rb"))
gene_stats = pickle.load(open("gene_stats.pkl", "rb"))
global_mean = pickle.load(open("global_mean.pkl", "rb"))

@app.post("/predict")
def predict(data: dict):
    df = pd.DataFrame({
        "protein_change": [data["protein_change"]],
        "gene_symbol": [data["gene_symbol"]]
    })

    df = add_variant_features(df)
    df = add_gene_features(df, gene_stats, global_mean)

    df["aa_from"] = encoder.transform(df["aa_from"].astype(str))
    df["aa_to"] = encoder.transform(df["aa_to"].astype(str))

    X = df[feature_cols].values
    if X.ndim == 1:  
        X = X.reshape(1, -1)

    probs = model.predict_proba(X)
    print("DEBUG probs:", probs) 

   
    try:
        if probs.ndim == 2:  
            prob = probs[0][1]
        elif probs.ndim == 1:  
            prob = probs[1] if len(probs) > 1 else probs[0]
        else: 
            prob = float(probs)
    except Exception as e:
        print("Error reading probability:", e)
        prob = 0.0  # default fallback

    pred = int(prob >= threshold)
    print("Prob:", prob, "Threshold:", threshold)
    return {
        "prediction": "PATHOGENIC" if pred == 1 else "BENIGN",
        "probability": float(prob)
    }


@app.post("/signup")
def signup(data: dict):
    username = data.get("username", "").strip()
    password = data.get("password", "").strip()
    if not username or not password:
        return {"success": False, "message": "Username și parola sunt obligatorii!"}

    hashed_pw = generate_password_hash(password)
    success = create_user(username, hashed_pw)
    if not success:
        return {"success": False, "message": "Username există deja!"}

    # token JWT
    user = {"id": list_users()[-1]["id"], "username": username}  # luăm ultimul user creat
    token = create_access_token(user)
    return {"success": True, "message": "User creat cu succes!", "token": token}


@app.post("/login")
def login(data: dict):
    username = data.get("username", "").strip()
    password = data.get("password", "").strip()
    if not username or not password:
        return {"success": False, "message": "Username și parola sunt obligatorii"}

    user = verify_user(username, password)
    if not user:
        return {"success": False, "message": "User not found, please sign up"}

    token = create_access_token(user)
    return {"success": True, "user": user, "token": token}

@app.post("/logout")
def logout():
    # doar returnăm succes, fără token
    return {"success": True, "message": "Logout realizat"}


@app.post("/add_entry")
def add_entry_api(data: dict, current_user: dict = Depends(verify_token)):
    user_id = current_user["id"]
    entry_id = add_entry(user_id, data)
    return {"success": True, "entry_id": entry_id}


@app.get("/entries")
def get_entries_api(current_user: dict = Depends(verify_token)):
    user_id = current_user["id"]
    entries = get_entries_by_user(user_id)
    return {"success": True, "entries": entries}