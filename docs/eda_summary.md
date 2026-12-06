# Phase 2 – Exploratory Data Analysis (EDA)

## 1. Dataset Overview
- Project: StayValue – London Accommodation Price Prediction
- Dataset: Inside Airbnb – London Listings
- Total valid-price records analysed: 59,905
- Original dataset size: 91,954 records
- Target variable: `price` (nightly accommodation price in GBP)

## 2. Key Findings

### Price Distribution
- Median nightly price: £175
- Mean nightly price: £248.35
- Price distribution is strongly right-skewed.
- 6.27% of valid-price listings are potential IQR outliers.
- Log transformation produces a more balanced distribution.
- Extreme prices require investigation during data cleaning rather than automatic deletion.

### Accommodation Characteristics
- Entire homes/apartments have the highest median price (£227).
- Private rooms have a median price of £80.
- Prices vary considerably across London's 33 neighbourhoods.
- Accommodation capacity, bedrooms, beds and bathrooms are relevant candidate predictors.

### Bathroom Information
- The original `bathrooms` column is entirely missing.
- Bathroom information can be extracted from `bathrooms_text`.
- The extracted `bathroom_count` feature will be retained.

### Amenities and Reviews
- Amenity counts show a general positive relationship with median listing price.
- Amenity count is excluded from the initial MVP because it is inconvenient as a user input.
- Review-related features are excluded from the initial MVP because users may not have this information available.

## 3. Preliminary Feature Selection

**Selected candidate features:**
- `neighbourhood_cleansed`
- `room_type`
- `property_type`
- `accommodates`
- `bedrooms`
- `beds`
- `bathroom_count` (engineered from `bathrooms_text`)

**Excluded from the initial MVP:**
- `bathrooms` – entirely missing.
- `bathroom_access` – not essential for the initial app.
- `amenities_count` – inconvenient user input.
- Review-related features – excluded from the initial user-input workflow.
- Quote-derived price fields – excluded to prevent target leakage.

## 4. Conclusion

EDA identified important price variations across neighbourhoods and accommodation types. Accommodation capacity and bathroom information are useful candidate predictors.

The preliminary feature shortlist prioritizes both predictive relevance and practical user input requirements.

**Phase 2 – EDA completed.**

**Next Phase:** Phase 3 – Data Cleaning and Feature Engineering.