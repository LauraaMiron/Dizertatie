from fastapi import FastAPI
from db import create_user, list_users

app = FastAPI()

@app.post("/signup")
def signup(data: dict):
    success = create_user(data["username"], data["password"])
    return {"success": success}

@app.get("/users")
def users():
    return list_users()