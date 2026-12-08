
from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


# Sample property details for testing
PROPERTY_DATA = {
    "neighbourhood_cleansed": "Kensington and Chelsea",
    "room_type": "Entire home/apt",
    "property_type": "Entire rental unit",
    "accommodates": 2,
    "bedrooms": 1,
    "beds": 1,
    "bathroom_count": 1,
}


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["status"] == "running"


def test_health_endpoint():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_traveler_prediction():
    response = client.post(
        "/api/v1/predictions/traveler",
        json={
            "advertised_price": 250,
            "property": PROPERTY_DATA,
        },
    )

    assert response.status_code == 200

    result = response.json()

    assert result["advertised_price"] == 250
    assert result["predicted_price"] > 0
    assert result["comparison"] == "Above estimated price"
    assert result["currency"] == "GBP"


def test_host_prediction():
    response = client.post(
        "/api/v1/predictions/host",
        json={
            "property": PROPERTY_DATA,
        },
    )

    assert response.status_code == 200

    result = response.json()

    assert result["predicted_price"] > 0
    assert result["lower_bound"] >= 0
    assert result["upper_bound"] >= result["lower_bound"]
    assert result["currency"] == "GBP"


def test_invalid_traveler_request():
    response = client.post(
        "/api/v1/predictions/traveler",
        json={
            "advertised_price": -100,
            "property": PROPERTY_DATA,
        },
    )

    assert response.status_code == 422
