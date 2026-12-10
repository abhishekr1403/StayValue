\# StayValue



\*\*StayValue\*\* is a machine learning-powered accommodation price estimation application focused on London, UK.



It helps travellers compare an accommodation's advertised nightly price with an estimated market price. It also helps hosts estimate a suitable nightly listing price based on property characteristics.



The project uses classical machine learning and a FastAPI backend.



\## Features



\### Traveller

\- Enter accommodation details and an advertised nightly price.

\- Get an estimated nightly price.

\- Compare the advertised price against the model estimate.

\- See whether the advertised price is below, around, or above the estimated price.



\### Host

\- Enter property characteristics.

\- Receive an estimated nightly listing price.

\- View an empirical prediction interval to understand the uncertainty around the estimate.



\## Technology Stack



| Area | Technologies |

|---|---|

| Programming language | Python 3.12 |

| Machine learning | Scikit-learn, NumPy, Pandas, SciPy |

| Backend | FastAPI, Uvicorn |

| Model persistence | Joblib |

| Experiment tracking | MLflow |

| Testing | Pytest, HTTPX |

| Dependency management | uv |

| Frontend | Planned |

| Containerization | Planned |



\## Project Structure



```text

StayValue/

│

├── backend/

│   ├── app/

│   │   ├── routes/

│   │   │   └── predictions.py

│   │   ├── services/

│   │   │   └── predictor.py

│   │   ├── \_\_init\_\_.py

│   │   ├── config.py

│   │   ├── main.py

│   │   └── schemas.py

│   │

│   └── tests/

│       └── test\_api.py

│

├── data/

│   ├── raw/

│   └── processed/

│

├── docs/

├── frontend/

├── models/

│   ├── stayvalue\_price\_model.joblib

│   └── price\_interval\_calibration.csv

│

├── notebooks/

├── reports/

├── src/

│

├── .env

├── .gitignore

├── mlflow.db

├── pyproject.toml

├── uv.lock

└── README.md

```



\*Note: Local datasets, environment files, virtual environments, and MLflow tracking files are not intended to be committed to Git.\*



\## Getting Started



\### 1. Prerequisites



Install the following:



\- Python 3.12

\- Git

\- uv



Official uv installation instructions: https://docs.astral.sh/uv/getting-started/installation/



Verify the installations:



```cmd

python --version

uv --version

git --version

```



\### 2. Clone the Repository



```cmd

git clone https://github.com/abhishekr1403/StayValue.git

cd StayValue

```



\### 3. Install Project Dependencies



The project uses \*\*uv\*\* for dependency management. The `pyproject.toml` file defines the dependencies, while `uv.lock` records the resolved versions.



Run:



```cmd

uv sync

```



This creates the project's virtual environment (`.venv`) and installs the required dependencies, including development dependencies.



\### 4. Verify the Environment



```cmd

uv run python --version

uv run pytest -v

```



The Python environment should use Python 3.12.



\## Running the Backend



The backend is built using FastAPI.



\### 1. Start the Development Server



From the project root directory, run:



```cmd

uv run uvicorn app.main:app --app-dir backend --reload

```



The backend will be available at:



```text

http://127.0.0.1:8000

```



\### 2. API Documentation



FastAPI automatically generates interactive API documentation.



Open:



\- Swagger UI: http://127.0.0.1:8000/docs

\- ReDoc: http://127.0.0.1:8000/redoc



\### 3. Available API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/` | Root endpoint |

| GET | `/health` | Health check |

| POST | `/api/v1/predictions/traveler` | Traveller price comparison |

| POST | `/api/v1/predictions/host` | Host nightly price estimation |



The prediction endpoints accept property information and return model-generated estimates.



\### 4. Run Backend Tests



From the project root:



```cmd

uv run pytest -v

```



The tests cover the backend API endpoints and prediction functionality.



\## Machine Learning



StayValue uses a regression pipeline to estimate accommodation nightly prices.



The model uses property characteristics such as:



\- London neighbourhood

\- Room type

\- Property type

\- Accommodates

\- Bedrooms

\- Beds

\- Bathroom count



Preprocessing is integrated into the machine learning pipeline, including numerical imputation and categorical encoding.



The selected model is a Gradient Boosting regression pipeline trained using a log-transformed target.



\### Model Evaluation



Final test-set results:



| Metric | Result |

|---|---:|

| MAE | £77.56 |

| RMSE | £189.19 |

| R² | 0.407 |



The model estimates advertised nightly listing prices. Predictions are estimates and should not be interpreted as guaranteed booking prices or host revenue.



\### Prediction Intervals



StayValue also provides empirical prediction intervals using segmented out-of-fold residual calibration.



These intervals communicate uncertainty around an estimate. They are not guaranteed price ranges.



\## MLflow Experiment Tracking



MLflow is used to track machine learning experiments and model development.



The experiment is named:



```text

StayValue\_Model\_Development

```



The tracking database is:



```text

mlflow.db

```



To launch the MLflow interface:



```cmd

uv run mlflow ui --backend-store-uri sqlite:///mlflow.db

```



Open:



```text

http://127.0.0.1:5000

```



Stop the MLflow interface with `Ctrl + C`.



\## Dependency Management with uv



Use the following commands when managing project dependencies.



\*\*Install dependencies from the lockfile:\*\*



```cmd

uv sync

```



\*\*Add a production dependency:\*\*



```cmd

uv add package-name

```



\*\*Add a development dependency:\*\*



```cmd

uv add --dev package-name

```



\*\*Remove a dependency:\*\*



```cmd

uv remove package-name

```



\*\*Update the lockfile:\*\*



```cmd

uv lock

```



\*\*Verify the lockfile:\*\*



```cmd

uv lock --check

```



Use `uv run` to execute Python scripts and project commands inside the project's virtual environment.



\## Dataset



The project uses London accommodation listing data from Inside Airbnb.



Dataset source: https://insideairbnb.com/get-the-data/



The dataset is used for machine learning development and model evaluation.



The project does not redistribute the original raw dataset. Refer to Inside Airbnb's data terms and attribution requirements when using or sharing the data.



\## Development Status



\- \[x] Project setup and dependency management

\- \[x] Dataset audit

\- \[x] Data cleaning and preparation

\- \[x] Exploratory data analysis

\- \[x] Feature engineering and preprocessing

\- \[x] Model development and MLflow integration

\- \[x] Model evaluation and management

\- \[x] FastAPI backend development and testing

\- \[ ] Frontend development

\- \[ ] Docker containerization

\- \[ ] Deployment and documentation



\## Future Work



\- Develop the frontend interface.

\- Integrate the frontend with the FastAPI backend.

\- Containerize the application using Docker.

\- Deploy the application.



\## License and Data Attribution



This project is developed for portfolio and educational purposes.



The accommodation dataset is sourced from Inside Airbnb. Please refer to the original source for its licensing and attribution requirements.



