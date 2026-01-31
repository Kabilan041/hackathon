import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

MODEL_PATH = 'student_performance_model.pkl'
RISK_MODEL_PATH = 'student_risk_model.pkl'

def generate_synthetic_data(n_samples=500):
    np.random.seed(42)
    # Features
    attendance = np.random.randint(50, 100, n_samples)
    internal = np.random.randint(5, 20, n_samples)
    assignments = np.random.randint(5, 10, n_samples)
    test_score = np.random.randint(20, 50, n_samples)
    
    # Target: GPA (0-10)
    # Heuristic formula
    gpa = (attendance * 0.05) + (internal * 0.15) + (assignments * 0.1) + (test_score * 0.1) - 2 # -2 to normalize slightly
    gpa = gpa + np.random.normal(0, 0.5, n_samples)
    gpa = np.clip(gpa, 0, 10)
    
    # Risk Level
    risk = []
    for g in gpa:
        if g < 5.0:
            risk.append(2) # High
        elif g < 7.5:
            risk.append(1) # Medium
        else:
            risk.append(0) # Low
            
    df = pd.DataFrame({
        'attendance': attendance,
        'internal_marks': internal,
        'assignments': assignments,
        'test_score': test_score,
        'gpa': gpa,
        'risk': risk
    })
    return df

def train_and_save_model():
    df = generate_synthetic_data()
    X = df[['attendance', 'internal_marks', 'assignments', 'test_score']]
    y_gpa = df['gpa']
    y_risk = df['risk']
    
    # GPA Model
    gpa_model = LinearRegression()
    gpa_model.fit(X, y_gpa)
    
    # Risk Model
    risk_model = RandomForestClassifier(n_estimators=100, random_state=42)
    risk_model.fit(X, y_risk)
    
    joblib.dump(gpa_model, MODEL_PATH)
    joblib.dump(risk_model, RISK_MODEL_PATH)
    print("Models trained and saved.")

def predict_performance(data):
    # data is dict keys: attendance, internal_marks, assignments, test_score
    if not os.path.exists(MODEL_PATH) or not os.path.exists(RISK_MODEL_PATH):
        train_and_save_model()
        
    gpa_model = joblib.load(MODEL_PATH)
    risk_model = joblib.load(RISK_MODEL_PATH)
    
    df = pd.DataFrame([data])
    # Ensure correct column order
    df = df[['attendance', 'internal_marks', 'assignments', 'test_score']]
    
    predicted_gpa = gpa_model.predict(df)[0]
    predicted_risk = risk_model.predict(df)[0] # 0=Low, 1=Medium, 2=High
    
    risk_map = {0: 'Low Risk', 1: 'Medium Risk', 2: 'High Risk'}
    
    return {
        'predicted_gpa': round(predicted_gpa, 2),
        'risk_level': risk_map[predicted_risk],
        'risk_score': int(predicted_risk)
    }

if __name__ == "__main__":
    train_and_save_model()
