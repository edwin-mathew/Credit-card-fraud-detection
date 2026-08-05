import pickle
import numpy as np
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model_path = os.path.join(BASE_DIR, "models", "fraud_model.pkl")
scaler_path = os.path.join(BASE_DIR, "models", "scaler.pkl")

with open(model_path, "rb") as f:
    model = pickle.load(f)

with open(scaler_path, "rb") as f:
    scaler = pickle.load(f)


def predict_fraud(df):
    features = df.select_dtypes(include=[np.number])
    scaled = scaler.transform(features)

    probabilities = model.predict_proba(scaled)[:, 1]
    preds = model.predict(scaled)

    results = []
    for i in range(len(preds)):
        results.append({
            "id": i,
            "prediction": "Fraud" if preds[i] == 1 else "Legit",
            "score": float(probabilities[i])
        })
    return results
