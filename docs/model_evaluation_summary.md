# StayValue – Model Evaluation and Management Summary

## 1. Overview

This document summarizes the model development, evaluation, selection, and prediction interval calibration for StayValue.

StayValue uses machine learning to estimate nightly accommodation prices in London, United Kingdom. The project uses listing data from Inside Airbnb.

The objective is to develop a regression model that can support:
- Travelers comparing advertised accommodation prices with estimated prices.
- Hosts estimating suitable nightly listing prices.

## 2. Dataset and Preparation

- Dataset: Inside Airbnb London listings
- Final cleaned dataset: 59,797 records
- Training samples: 47,837
- Testing samples: 11,960
- Target variable: `price` (GBP)
- Train-test split: 80:20
- Random state: 42

The preprocessing pipeline includes:
- Median imputation for numerical features.
- Most-frequent imputation for categorical features.
- One-hot encoding for categorical features.
- Unknown categories handled using `handle_unknown='ignore'`.

Preprocessing is integrated into the complete scikit-learn model pipeline.

## 3. Model Development

Six regression algorithms were initially evaluated:

1. Dummy Regressor
2. Linear Regression
3. Decision Tree Regressor
4. Random Forest Regressor
5. Extra Trees Regressor
6. Gradient Boosting Regressor

Both raw-price and log-transformed target approaches were explored.

Five-fold cross-validation was performed using the training data. Hyperparameter tuning was conducted for three shortlisted candidates using RandomizedSearchCV.

### Shortlisted Models

| Model | Cross-validation MAE (£) |
|---|---:|
| Gradient Boosting – Log Target | 79.38 |
| Random Forest – Log Target | 79.51 |
| Gradient Boosting – Raw Target | 85.38 |

Gradient Boosting with a log-transformed target was selected as the primary candidate based on its cross-validation MAE. Random Forest with a log-transformed target was retained as a challenger model.

## 4. Final Test Evaluation

The shortlisted models were evaluated on the held-out test dataset.

| Model | MAE (£) | RMSE (£) | R² |
|---|---:|---:|---:|
| Gradient Boosting – Log Target | 77.56 | 189.19 | 0.4072 |
| Random Forest – Log Target | 77.66 | 188.02 | 0.4145 |
| Gradient Boosting – Raw Target | 83.52 | 185.64 | 0.4293 |

### Selected Model

**Gradient Boosting Regressor with log-transformed target**

The model achieved:
- MAE: £77.56
- RMSE: £189.19
- R²: 0.4072

The Random Forest log-target model produced very similar MAE and slightly better RMSE and R². The selected Gradient Boosting model was retained because it had the best cross-validation MAE.

The test results were used for final evaluation, not further model tuning.

## 5. Residual Analysis

Residuals were calculated as:

`Residual = Actual Price - Predicted Price`

Key observations:

- Mean residual: approximately +£24.88.
- Median residual: approximately -£4.41.
- Residuals show a long positive tail.
- The model tends to underestimate some expensive accommodation listings.
- Prediction errors increase considerably at higher price levels.

### Performance by Actual Price Segment

| Actual Price Segment | Listings | MAE (£) |
|---|---:|---:|
| £0–100 | 3,030 | 25.83 |
| £100–250 | 5,373 | 45.95 |
| £250–500 | 2,692 | 88.24 |
| £500–1,000 | 711 | 275.11 |
| Above £1,000 | 154 | 1,100.04 |

The model performs more accurately on lower-priced listings. Predictions for expensive properties have substantially higher errors.

This limitation should be considered when presenting estimates to users.

## 6. Prediction Interval Calibration

To provide hosts with an estimated price range rather than only a single predicted price, a segmented residual calibration approach was implemented.

The method uses out-of-fold predictions generated from the training dataset.

For each predicted-price segment, the 5th and 95th percentiles of residuals were calculated. These quantiles were then used to construct an empirical central 90% prediction interval.

### Test Set Interval Validation

| Predicted Price Segment | Listings | Coverage (%) | Average Width (£) |
|---|---:|---:|---:|
| £0–100 | 3,032 | 90.34 | 111.21 |
| £100–250 | 5,741 | 89.74 | 266.91 |
| £250–500 | 2,752 | 90.04 | 487.22 |
| £500–1,000 | 398 | 91.46 | 1,226.23 |
| Above £1,000 | 37 | 86.49 | 2,818.48 |

**Overall test coverage: 90.01%**

The interval results are empirical estimates based on training out-of-fold residuals and validated on the held-out test set. They are not formally guaranteed prediction intervals.

The above-£1,000 segment has limited test samples, so its coverage estimate is less reliable.

## 7. MLflow Experiment Tracking

MLflow was integrated to track model development and evaluation.

Experiment name:

`StayValue_Model_Development`

Tracked information includes:
- Candidate model parameters.
- Target transformation type.
- Evaluation metrics.
- Cross-validation results.
- Hyperparameter tuning results.
- Final test evaluation.
- Prediction interval calibration results.
- Model artifacts.

The tracking database is stored locally and is excluded from GitHub.

## 8. Saved Model Artifacts

The following files are saved in the project's `models/` directory:

| File | Purpose |
|---|---|
| `stayvalue_price_model.joblib` | Selected fitted regression pipeline, including preprocessing |
| `price_interval_calibration.csv` | Residual quantiles used to calculate estimated price ranges |

The saved pipeline accepts raw feature inputs and performs the required preprocessing internally.

## 9. Model Limitations

- The model is trained on historical London listing data.
- It estimates advertised nightly listing prices, not actual transaction prices.
- Prediction accuracy decreases for expensive accommodation.
- The dataset may contain unusual or inaccurate listing prices.
- The prediction intervals are empirical and do not guarantee coverage for every individual price segment.
- The model does not account for live availability, seasonal changes, or real-time market conditions.

## 10. Conclusion

The model development and evaluation process established a working regression pipeline for StayValue.

Gradient Boosting with a log-transformed target was selected as the primary model based on cross-validation performance. Prediction interval calibration was also implemented to support estimated nightly price ranges.

The trained model and calibration summary are saved for integration into the application.

**Next Phase:** Phase 7 – Backend and Frontend Development.
