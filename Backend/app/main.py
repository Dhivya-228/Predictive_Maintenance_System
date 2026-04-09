from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("models/predictive_model.pkl")

class MachineInput(BaseModel):
    air_temperature: float
    process_temperature: float
    rotational_speed: float
    torque: float
    tool_wear: float

@app.get("/")
def home():
    return {"message": "Edge Predictive Maintenance API Running"}

@app.post("/predict")
def predict(data: MachineInput):
    values = [[
        data.air_temperature,
        data.process_temperature,
        data.rotational_speed,
        data.torque,
        data.tool_wear
    ]]

    prediction = model.predict(values)[0]

    if prediction == 1:
        result = "Potential Failure Detected"
    else:
        result = "Machine is Healthy"

    return {
        "prediction": int(prediction),
        "result": result
    }