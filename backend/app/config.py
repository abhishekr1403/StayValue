import os
from pathlib import Path

from dotenv import load_dotenv

# Project root directory
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Load environment variables from the project root
load_dotenv(PROJECT_ROOT / ".env")

APP_NAME = os.getenv("APP_NAME", "StayValue API")
APP_ENV = os.getenv("APP_ENV", "development")

# Model artifact paths
MODEL_PATH = PROJECT_ROOT / os.getenv(
    "MODEL_PATH",
    "models/stayvalue_price_model.joblib"
)

CALIBRATION_PATH = PROJECT_ROOT / os.getenv(
    "CALIBRATION_PATH",
    "models/price_interval_calibration.csv"
)