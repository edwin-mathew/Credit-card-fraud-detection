import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import IsolationForest
from sklearn.pipeline import Pipeline
import joblib
import os

print("📌 Loading dataset...")

csv_path = "creditcard.csv"
df = pd.read_csv(csv_path)

df = df.dropna()
df = df.replace([np.inf, -np.inf], 0)

print(f"Rows Loaded: {len(df)}")

# Isolation Forest needs NO label during training
X = df.drop(columns=["Class"])
y = df["Class"]

# Training ONLY on legit transactions ensures anomaly detection works correctly!
X_legit = X[y == 0]

print(f"Training only with legit: {len(X_legit)} samples")

pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("model", IsolationForest(
        n_estimators=300,
        contamination=0.0015,   # Expected fraud ratio
        random_state=42,
        n_jobs=-1
    ))
])

print("🚀 Training Isolation Forest Model...")
pipeline.fit(X_legit)

# Save Model
os.makedirs("models", exist_ok=True)
joblib.dump(pipeline, "models/fraud_model.pkl")

print("✔ Model Saved Successfully: models/fraud_model.pkl")
print("🎯 Training Completed!")
