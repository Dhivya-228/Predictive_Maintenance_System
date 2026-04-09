import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib

# creting new varriable for Loading into the dataset 
df = pd.read_csv("dataset/predictive_system_dataset.csv")

# Select features from the dataset
X = df[[
    "Air temperature [K]",
    "Process temperature [K]",
    "Rotational speed [rpm]",
    "Torque [Nm]",
    "Tool wear [min]"
]]

# Select Target column from dataset
y = df["Machine failure"]

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model using RandomForestClassifier Algorithm
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

# Model Accuracy test
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)
print("Accuracy:", accuracy)

# Finnaly Save the model
joblib.dump(model, "models/predictive_model.pkl")
print("...Your Model is Saved Successfully...")