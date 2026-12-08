from fastapi import APIRouter, HTTPException

from app.schemas import (
    TravelerRequest,
    HostRequest,
    PricePredictionResponse
)

from app.services.predictor import PricePredictor

router = APIRouter(prefix="/api/v1/predictions", tags=["Predictions"])

# Initialize the prediction service
predictor = PricePredictor()


@router.post("/traveler")
def traveler_prediction(request: TravelerRequest):
    try:
        features = request.property.model_dump()

        predicted_price = predictor.predict(features)

        price_ratio = request.advertised_price / predicted_price

        if price_ratio < 0.90:
            comparison = "Below estimated price"
        elif price_ratio <= 1.10:
            comparison = "Around estimated price"
        else:
            comparison = "Above estimated price"

        return {
            "advertised_price": request.advertised_price,
            "predicted_price": round(predicted_price, 2),
            "price_ratio": round(price_ratio, 3),
            "comparison": comparison,
            "currency": "GBP"
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Unable to generate price comparison."
        )from error


@router.post("/host", response_model=PricePredictionResponse)
def host_prediction(request: HostRequest):
    try:
        features = request.property.model_dump()

        predicted_price = predictor.predict(features)

        interval = predictor.predict_interval(predicted_price)

        return {
            "predicted_price": round(predicted_price, 2),
            "lower_bound": interval["lower_bound"],
            "upper_bound": interval["upper_bound"],
            "currency": "GBP",
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Unable to generate price estimate."
        )from error