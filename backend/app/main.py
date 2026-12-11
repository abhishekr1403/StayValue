import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import APP_NAME
from app.routes.predictions import router as predictions_router


# FastAPI application
app = FastAPI(
    title=APP_NAME,
    description="London accommodation nightly price estimation API",
    version="1.0.0",
)

# Allowed frontend origins
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]

# Additional origins configured through environment variables
production_origins = os.getenv("ALLOWED_ORIGINS", "")

allowed_origins.extend(
    origin.strip()
    for origin in production_origins.split(",")
    if origin.strip()
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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