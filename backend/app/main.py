from fastapi import FastAPI

from app.config import APP_NAME
from app.routes.predictions import router as predictions_router

# FastAPI application
app = FastAPI(
    title=APP_NAME,
    description="London accommodation nightly price estimation API",
    version="1.0.0",
)

# Register prediction endpoints
app.include_router(predictions_router)

@app.get("/")
def root():
    return {
        "message": "Welcome to StayValue API",
        "status": "running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }