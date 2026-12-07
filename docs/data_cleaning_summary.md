# StayValue – Data Cleaning Summary

## 1. Overview

This document describes the data cleaning and preparation process for the StayValue project, a London accommodation nightly-price prediction application.

The objective of this phase was to prepare a consistent dataset for machine learning while preserving useful information and avoiding unnecessary data removal.

**Source:** [Inside Airbnb – Get the Data](https://insideairbnb.com/get-the-data/)

## 2. Initial Dataset

- Original dataset: 91,954 listings
- Initial valid positive price records: 59,905
- City scope: London
- Target variable: `price` (GBP per night)

## 3. Target Preparation

The original `price` column contained currency symbols and was stored as a string.

The following operations were performed:

- Removed non-numeric currency characters.
- Converted price values into numeric format.
- Excluded records with missing or non-positive prices.
- Excluded listings priced above £5,000 per night.

The £5,000 threshold was selected to limit the influence of extreme and potentially unreliable prices in the initial MVP.

After price filtering: **59,816 records**.

## 4. Feature Selection

Eight columns were retained for the initial model dataset.

| Feature | Type | Description |
|---|---|---|
| `neighbourhood_cleansed` | Categorical | London neighbourhood |
| `room_type` | Categorical | Type of accommodation |
| `property_type` | Categorical | Property classification |
| `accommodates` | Numerical | Guest capacity |
| `bedrooms` | Numerical | Number of bedrooms |
| `beds` | Numerical | Number of beds |
| `bathroom_count` | Numerical | Extracted bathroom count |
| `price` | Target | Nightly price in GBP |

## 5. Bathroom Feature Engineering

The original `bathrooms` column was entirely missing, so it was excluded.

Instead, `bathrooms_text` was used to create `bathroom_count`.

The following rules were applied:

- Extracted numerical bathroom counts from the text descriptions.
- Half-bath descriptions were assigned a value of 0.5.
- Listings explicitly reporting no bathroom were assigned 0.
- Listings with missing bathroom descriptions retained missing values.
- The original `bathrooms_text` column was removed after extraction.

## 6. Missing Value Strategy

Missing values in the selected numerical features were retained.

No manual imputation was performed during data cleaning.

Imputation will be handled during model development using a scikit-learn preprocessing pipeline. Imputation statistics will be learned from the training data only to prevent data leakage.

## 7. Extreme Feature Value Handling

During numerical feature validation, the following diagnostic thresholds were used:

- Bedrooms above 10
- Beds above 20
- Bathrooms above 10

A total of 19 listings matched at least one of these conditions.

These records were excluded from the initial MVP training dataset because some contained inconsistent combinations of property characteristics and guest capacity.

This was a project-specific data-quality decision, not a claim that every excluded listing was invalid.

No additional IQR-based deletion or capping was applied.

## 8. Categorical Feature Review

The final categorical feature counts were:

| Feature | Unique categories |
|---|---:|
| `neighbourhood_cleansed` | 33 |
| `room_type` | 4 |
| `property_type` | 84 |

All three features were retained.

Categorical encoding and infrequent-category handling will be implemented in the model preprocessing pipeline.

## 9. Final Dataset

| Description | Records |
|---|---:|
| Original listings | 91,954 |
| Valid positive price records | 59,905 |
| After price filtering | 59,816 |
| After extreme feature filtering | 59,797 |

**Final dataset shape: 59,797 rows × 8 columns.**

Output file: `data/processed/stayvalue_cleaned.csv`

The processed dataset is a local project artifact and should not be committed to GitHub.

## 10. Final Notes

- The original raw dataset was not modified.
- Missing values were retained for pipeline-based imputation.
- No additional outlier capping was performed.
- Quote-derived price fields were excluded to avoid target leakage.
- The cleaned dataset is prepared for the next phase: model development and MLflow experiment tracking.

**Data source attribution:** Inside Airbnb. Data is provided under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. StayValue is an independent project and is not affiliated with or endorsed by Airbnb.
