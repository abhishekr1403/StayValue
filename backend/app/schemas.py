from pydantic import BaseModel, Field

class PropertyFeatures(BaseModel):
    neighbourhood_cleansed: str = Field(min_length=1)
    room_type: str
    property_type: str
    accommodates: int = Field(gt=0, le=20)
    bedrooms: float = Field(ge=0, le=10)
    beds: float = Field(ge=0, le=20)
    bathroom_count: float = Field(ge=0, le=10)

class TravelerRequest(BaseModel):
    advertised_price: float = Field(gt=0, le=5000)
    property: PropertyFeatures

class HostRequest(BaseModel):
    property: PropertyFeatures

class PricePredictionResponse(BaseModel):
    predicted_price: float
    lower_bound: float
    upper_bound: float
    currency: str = "GBP"