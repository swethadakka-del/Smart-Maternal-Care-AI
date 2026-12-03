import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import accuracy_score, classification_report

import joblib
import os


# =====================================================
# SMART MATERNAL CARE
# Maternal Risk Prediction - ML Training
# =====================================================

print("\n======================================")
print(" SMART MATERNAL CARE")
print(" Maternal Risk ML Training")
print("======================================\n")


# -----------------------------------------------------
# 1. Create demonstration training data
# -----------------------------------------------------

np.random.seed(42)

data = []


for _ in range(1500):

    age = np.random.randint(18, 46)

    systolic_bp = np.random.randint(
        90,
        181
    )

    diastolic_bp = np.random.randint(
        60,
        121
    )

    blood_sugar = np.random.uniform(
        60,
        201
    )

    body_temperature = np.random.uniform(
        36.0,
        39.5
    )

    heart_rate = np.random.randint(
        60,
        131
    )


    # ---------------------------------------------
    # Calculate demonstration risk score
    # ---------------------------------------------

    risk_score = 0


    if systolic_bp >= 140:
        risk_score += 2


    if diastolic_bp >= 90:
        risk_score += 2


    if blood_sugar >= 140:
        risk_score += 2


    if body_temperature >= 38:
        risk_score += 1


    if heart_rate >= 100:
        risk_score += 1


    if age >= 35:
        risk_score += 1


    # ---------------------------------------------
    # Convert score into risk class
    # ---------------------------------------------

    if risk_score <= 2:

        risk = 0

    elif risk_score <= 4:

        risk = 1

    else:

        risk = 2


    data.append([
        age,
        systolic_bp,
        diastolic_bp,
        blood_sugar,
        body_temperature,
        heart_rate,
        risk
    ])


# -----------------------------------------------------
# 2. Create DataFrame
# -----------------------------------------------------

columns = [

    "age",

    "systolic_bp",

    "diastolic_bp",

    "blood_sugar",

    "body_temperature",

    "heart_rate",

    "risk"
]


df = pd.DataFrame(
    data,
    columns=columns
)


print("Dataset created successfully.")

print(
    f"Total records: {len(df)}"
)


print("\nRisk distribution:")

print(
    df["risk"].value_counts()
)


# -----------------------------------------------------
# 3. Separate features and target
# -----------------------------------------------------

X = df.drop(
    "risk",
    axis=1
)

y = df["risk"]


# -----------------------------------------------------
# 4. Split training and testing data
# -----------------------------------------------------

X_train, X_test, y_train, y_test = train_test_split(

    X,

    y,

    test_size=0.20,

    random_state=42,

    stratify=y
)


print("\nTraining records:", len(X_train))

print("Testing records:", len(X_test))


# -----------------------------------------------------
# 5. Feature scaling
# -----------------------------------------------------

scaler = StandardScaler()


X_train_scaled = scaler.fit_transform(
    X_train
)


X_test_scaled = scaler.transform(
    X_test
)


# -----------------------------------------------------
# 6. Create Random Forest model
# -----------------------------------------------------

model = RandomForestClassifier(

    n_estimators=150,

    random_state=42
)


print("\nTraining Random Forest model...")


model.fit(
    X_train_scaled,
    y_train
)


print("Model training completed.")


# -----------------------------------------------------
# 7. Evaluate model
# -----------------------------------------------------

predictions = model.predict(
    X_test_scaled
)


accuracy = accuracy_score(
    y_test,
    predictions
)


print("\n======================================")

print(
    f"Model Accuracy: {accuracy * 100:.2f}%"
)

print("======================================")


print("\nClassification Report:\n")

print(
    classification_report(
        y_test,
        predictions
    )
)


# -----------------------------------------------------
# 8. Save model
# -----------------------------------------------------

model_directory = os.path.dirname(
    os.path.abspath(__file__)
)


model_path = os.path.join(
    model_directory,
    "maternal_risk_model.pkl"
)


scaler_path = os.path.join(
    model_directory,
    "scaler.pkl"
)


joblib.dump(
    model,
    model_path
)


joblib.dump(
    scaler,
    scaler_path
)


print("\n======================================")

print("MODEL SAVED SUCCESSFULLY")

print("======================================")

print(
    "\nModel:"
)

print(
    model_path
)


print(
    "\nScaler:"
)

print(
    scaler_path
)


print("\nTraining completed successfully!")