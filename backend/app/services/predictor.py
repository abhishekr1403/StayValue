import joblib
import pandas as pd

from app.config import MODEL_PATH, CALIBRATION_PATH


class PricePredictor:
    def __init__(self):
        # Load the trained model and interval calibration
        self.model = joblib.load(MODEL_PATH)
        self.calibration = pd.read_csv(CALIBRATION_PATH)

    def predict(self, features: dict) -> float:
        # Convert input features into the model's expected format
        input_data = pd.DataFrame([features])

        # Generate the predicted nightly price
        prediction = self.model.predict(input_data)[0]

        return float(prediction)

    def predict_interval(self, predicted_price: float) -> dict:
        # Select the calibration segment based on predicted price
        if predicted_price <= 100:
            category = "£0–100"
        elif predicted_price <= 250:
            category = "£100–250"
        elif predicted_price <= 500:
            category = "£250–500"
        elif predicted_price <= 1000:
            category = "£500–1000"
        else:
            category = "Above £1000"

        # Retrieve the matching residual bounds
        calibration_row = self.calibration[
            self.calibration["predicted_price_category"] == category
        ].iloc[0]

        # Calculate the empirical prediction interval
        lower_bound = max(
            0.0,
            predicted_price + calibration_row["lower_residual"]
        )

        upper_bound = max(
            lower_bound,
            predicted_price + calibration_row["upper_residual"]
        )

        return {
            "lower_bound": round(float(lower_bound), 2),
            "upper_bound": round(float(upper_bound), 2),
        }