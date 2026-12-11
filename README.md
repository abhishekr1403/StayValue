# StayValue

**Machine learning-powered accommodation price estimation for London, UK.**

StayValue is an end-to-end classical machine learning web application that helps travellers compare advertised nightly accommodation prices and hosts estimate nightly listing prices based on property characteristics.

## Live Demo

- **Web application:** [StayValue](https://stayvalue.onrender.com/)
- **Backend API:** [StayValue API](https://stayvalue-backend.onrender.com/)
- **Interactive API documentation:** [Swagger UI](https://stayvalue-backend.onrender.com/docs)

> The backend uses Render's free tier. The first prediction after inactivity may take longer due to a cold start.

## Features

### Traveller

- Enter property details and an advertised nightly price.
- Receive a model-generated nightly price estimate.
- Compare the advertised price against the estimate and view the price difference.
- Identify whether the advertised price is below, around, or above the estimate.

### Host

- Enter property characteristics.
- Receive an estimated nightly listing price and an empirical prediction interval.

### Application

- Responsive interface with light and dark modes.
- Validated REST API requests and structured responses.
- Dockerized local execution and public HTTPS deployment.

## Technology Stack

| Area | Technologies |
|---|---|
| Languages | Python 3.12, TypeScript |
| Data processing | Pandas, NumPy, SciPy |
| Machine learning | Scikit-learn |
| Experiment tracking | MLflow |
| Model persistence | Joblib |
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | React, Vite, React Router |
| UI | Tailwind CSS, shadcn/ui, Magic UI, Lucide |
| Testing | Pytest, HTTPX |
| Dependency management | uv, npm |
| Web server | Nginx |
| Containerization | Docker, Docker Compose |
| Version control | Git, GitHub |
| Deployment | Render |

## System Architecture

### Cloud Deployment

```mermaid
flowchart TD
    A[User Browser] --> B[React Static Site]
    B -->|HTTPS API request| C[FastAPI Docker Web Service]
    C --> D[Input Validation]
    D --> E[Preprocessing Pipeline]
    E --> F[Gradient Boosting Model]
    F --> G[Result Processing]
    H[Interval Calibration Data] --> G
    G -->|JSON Response| B
```

The frontend is hosted as a Render Static Site and the backend as a Docker-based Render Web Service.

### Local Docker Architecture

```mermaid
flowchart LR
    A[User Browser] -->|Port 8080| B[Nginx Frontend Container]
    B --> C[React Static Assets]
    B -->|API Requests| D[FastAPI Backend Container]
    D --> E[ML Model and Calibration Data]
```

Docker Compose manages both containers and their internal network. Nginx serves the compiled frontend and proxies API requests to FastAPI without publishing a separate backend host port.

## Dataset

- **Source:** [Inside Airbnb](https://insideairbnb.com/get-the-data/)
- **Location:** London, United Kingdom
- **Target:** Advertised nightly listing price in GBP
- **Processed dataset:** Approximately 59,800 listings
- **Data license:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

The dataset underwent auditing, cleaning, feature preparation and exploratory data analysis. The original raw dataset is not redistributed in this repository.

## Machine Learning

### Input Features

| Feature | Description |
|---|---|
| Neighbourhood | London borough or neighbourhood category |
| Room type | Accommodation room category |
| Property type | Type of accommodation |
| Accommodates | Number of guests supported |
| Bedrooms | Number of bedrooms |
| Beds | Number of beds |
| Bathroom count | Number of bathrooms |

The traveller's advertised price is used for comparison, not as a regression input feature.

### Preprocessing and Model Development

The preprocessing pipeline uses median numerical imputation, most-frequent categorical imputation and one-hot encoding with support for unseen categories.

Dummy Regressor, Linear Regression, Decision Tree, Random Forest, Extra Trees and Gradient Boosting models were evaluated using raw and log-transformed target configurations where applicable. Cross-validation, hyperparameter tuning and MLflow experiment tracking supported model selection.

The selected model is a **Gradient Boosting Regressor trained using a log-transformed target**, with preprocessing integrated into the saved inference pipeline. Model selection primarily emphasized MAE.

### Model Evaluation

Final held-out test-set results:

| Metric | Result |
|---|---:|
| Mean Absolute Error (MAE) | £77.56 |
| Root Mean Squared Error (RMSE) | £189.19 |
| R² | 0.407 |

### Prediction Intervals

The Host workflow uses segmented out-of-fold residual calibration to provide empirical prediction intervals. Observed test-set interval coverage was **90.01%**. This does not guarantee coverage for future individual predictions.

### Model Artifacts

- `models/stayvalue_price_model.joblib`
- `models/price_interval_calibration.csv`

The backend loads the saved artifacts for inference without retraining the model for each request.

## Repository Structure

```text
StayValue/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── config.py
│   │   ├── main.py
│   │   └── schemas.py
│   ├── tests/
│   └── Dockerfile
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── package-lock.json
├── data/
├── docs/
├── models/
│   ├── stayvalue_price_model.joblib
│   └── price_interval_calibration.csv
├── notebooks/
├── reports/
├── src/
├── .dockerignore
├── .gitignore
├── compose.yaml
├── pyproject.toml
├── uv.lock
└── README.md
```

Local datasets, private environment files, virtual environments and MLflow tracking files are excluded from version control.

## Getting Started

### Prerequisites

For local development: Python 3.12, [uv](https://docs.astral.sh/uv/getting-started/installation/), Node.js 24, npm and Git. For containerized execution, install Docker with Docker Compose.

### Clone the Repository

```bash
git clone https://github.com/abhishekr1403/StayValue.git
cd StayValue
```

### Run Locally

From the project root, install dependencies and start the backend:

```bash
uv sync --locked
uv run uvicorn app.main:app --app-dir backend --reload
```

Backend: http://127.0.0.1:8000

Open a separate terminal from the project root and start the frontend:

```bash
cd frontend
npm ci
npm run dev
```

Frontend: http://localhost:5173

The frontend defaults to the local backend URL. For custom configuration, create `frontend/.env` using `frontend/.env.example` as a reference:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## Running with Docker

From the project root:

```bash
docker compose up --build -d
```

Open http://localhost:8080.

View status and logs:

```bash
docker compose ps
docker compose logs -f
```

Stop and remove containers:

```bash
docker compose down
```

### Containerization Strategy

- Separate frontend and backend containers.
- Debian-based slim Python image for ML inference.
- Multi-stage frontend build using Node.js and Nginx.
- Locked Python and npm dependencies.
- Internal networking and Nginx reverse proxy.
- Training datasets, local environments and unnecessary development files excluded from production images.

## API Documentation

- Local Swagger UI: http://127.0.0.1:8000/docs
- Production Swagger UI: https://stayvalue-backend.onrender.com/docs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API root |
| GET | `/health` | Health check |
| POST | `/api/v1/predictions/traveler` | Traveller price comparison |
| POST | `/api/v1/predictions/host` | Host price estimation |

### Example Traveller Request

```json
{
  "advertised_price": 200,
  "property": {
    "neighbourhood_cleansed": "Westminster",
    "room_type": "Entire home/apt",
    "property_type": "Entire rental unit",
    "accommodates": 4,
    "bedrooms": 2,
    "beds": 2,
    "bathroom_count": 1
  }
}
```

## Testing

Run the backend tests from the project root:

```bash
uv run pytest -v
```

All five tests passed during deployment preparation, covering the root endpoint, health check, Traveller and Host predictions, and invalid request validation. The frontend production build, Dockerized application and deployed prediction workflows were also manually verified.

To build the frontend for production:

```bash
cd frontend
npm ci
npm run build
```

## MLflow Experiment Tracking

MLflow tracks model configurations, hyperparameters and evaluation metrics during development.

- Experiment: `StayValue_Model_Development`
- Local tracking database: `mlflow.db`

```bash
uv run mlflow ui --backend-store-uri sqlite:///mlflow.db
```

Open http://127.0.0.1:5000. Previously recorded runs are not included when cloning the repository because the local tracking database is excluded from version control. MLflow is not required for production inference.

## Cloud Deployment

StayValue uses Render's free hosting tier, managed HTTPS and GitHub-based deployment from the `master` branch.

### Backend Configuration

| Setting | Value |
|---|---|
| Service | Web Service |
| Runtime | Docker |
| Root Directory | Repository root (leave empty) |
| Dockerfile Path | `./backend/Dockerfile` |
| Docker Build Context | `.` |
| Health Check Path | `/health` |
| Instance Type | Free |
| Auto-Deploy | On Commit |

```env
ALLOWED_ORIGINS=https://stayvalue.onrender.com
```

### Frontend Configuration

| Setting | Value |
|---|---|
| Service | Static Site |
| Root Directory | `frontend` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

```env
VITE_API_BASE_URL=https://stayvalue-backend.onrender.com
```

React Router rewrite rule:

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

The cloud architecture uses managed static hosting instead of the local Nginx container. Docker Compose remains available for local execution and alternative deployment environments.

## Technical Documentation

- [Data Cleaning Summary](docs/data_cleaning_summary.md)
- [Exploratory Data Analysis Summary](docs/eda_summary.md)
- [Model Evaluation Summary](docs/model_evaluation_summary.md)

## Limitations

- The model uses historical London listing data, not real-time market information.
- Estimates represent advertised nightly prices, not confirmed booking prices or guaranteed host revenue.
- Real-time demand, seasonality, special events, amenities and occupancy rates are not directly modeled.
- Accuracy may vary across property categories and price ranges.
- Empirical prediction intervals are not guaranteed price ranges.
- Traveller comparisons are relative to the model estimate, not definitive assessments of value.
- Free backend hosting may experience cold starts and resource limitations.

## Future Improvements

- Periodic dataset updates and model retraining.
- Additional property and temporal features.
- Improved accuracy and uncertainty calibration.
- Expansion to additional cities.
- Automated CI/CD and production monitoring.

## Project Status

- [x] Project setup and dependency management
- [x] Dataset audit
- [x] Data cleaning and preparation
- [x] Exploratory data analysis
- [x] Feature engineering and preprocessing
- [x] Model development and MLflow integration
- [x] Model evaluation and management
- [x] Backend and frontend development
- [x] Docker containerization
- [x] Cloud deployment and integration testing
- [x] Project documentation

## Data Attribution

Accommodation listing data is provided by [Inside Airbnb](https://insideairbnb.com/get-the-data/) under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/). The data has been cleaned, transformed and processed for machine learning development and evaluation.

StayValue is an independent educational and portfolio project and is not affiliated with Airbnb or Inside Airbnb. The dataset license does not establish a software license for this repository.

## Author

**Abhishek**

- [GitHub](https://github.com/abhishekr1403)
- [Source Code](https://github.com/abhishekr1403/StayValue)
- [Live Application](https://stayvalue.onrender.com/)
