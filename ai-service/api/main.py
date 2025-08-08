from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI()

# Load pre-trained model
model = joblib.load("match_model.pkl")

class MatchRequest(BaseModel):
    age_diff: float
    interest_sim: float
    distance: float

@app.post("/match/score")
def predict_match(req: MatchRequest):
    features = np.array([[req.age_diff, req.interest_sim, req.distance]])
    prob = model.predict_proba(features)[0][1]
    return {"match_score": float(prob)}