# ai-service/training/train_model.py
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib

# Simulated dataset
np.random.seed(42)
data = pd.DataFrame({
    'age_diff': np.random.rand(1000),
    'interest_sim': np.random.rand(1000),
    'distance': np.random.rand(1000) * 100,
    'liked': np.random.choice([0, 1], size=1000)
})

X = data[['age_diff', 'interest_sim', 'distance']]
y = data['liked']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = RandomForestClassifier()
model.fit(X_train, y_train)

print("Accuracy:", model.score(X_test, y_test))
joblib.dump(model, 'match_model.pkl')
print("✅ Model saved as match_model.pkl")