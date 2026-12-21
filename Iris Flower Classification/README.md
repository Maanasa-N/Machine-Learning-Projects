
# Iris Flower Classification

A complete end-to-end machine learning project that classifies Iris flowers into one of three species—*Iris setosa*, *Iris versicolor*, and *Iris virginica* using physical sepal and petal measurements.

## Problem Statement
Botanists often need to identify the exact species of an Iris flower in the field using physical measurements. Manually distinguishing between closely related species can be time-consuming and prone to human error.

This project builds and deploys a machine learning model that automatically predicts the Iris species from four features:
- **Sepal length** (cm)
- **Sepal width** (cm)
- **Petal length** (cm)
- **Petal width** (cm)

## Stakeholders
- **Botanists & Researchers:** Fast, reliable field classification without manual guesswork.
- **Agricultural & Botanical Institutions:** Scalable, automated species documentation and biodiversity tracking.

## Tech Stack
- **Language:** Python
- **Data Manipulation & Visualization:** Pandas, NumPy, Matplotlib, Seaborn
- **Machine Learning & Tuning:** Scikit-learn, Optuna
- **Model Export & Deployment:** Joblib (`.pkl`), JSON weights (`iris_model_weights.json`) for web UI integration

## Dataset & Key Insights
- **Source:** Iris dataset (150 rows, 4 numerical features, 1 target column `species`).
- **Data Quality:** Clean dataset with zero missing values and balanced classes (50 samples per species before removing **3 duplicates**, leaving **147 unique rows**).
- **EDA Highlights:**
  - *Iris setosa* is cleanly separable across all feature measurements (`petal_width < 0.75`, `petal_length <= 2.1`).
  - Noticeable overlap exists between *Iris versicolor* and *Iris virginica*.
  - `petal_length` and `petal_width` show the strongest positive correlation (**0.96**).

## Model Progression & Results

### 1. Baseline (Single 80/20 Split, 30 Test Samples)
- Logistic Regression, Decision Tree, and Random Forest tied at **93.33%** accuracy (`0.9333` F1).
- KNN scored **86.67%**.

### 2. Dimensionality Reduction (PCA)
- Reducing 4 features to 2 principal components preserved **95.84%** of the variance, but cross-validation accuracy dropped (~0.92). Subtle boundaries between *versicolor* and *virginica* were lost, so **PCA was dropped**.

### 3. 5-Fold Stratified Cross-Validation + Optuna Tuning (Final)
| Model | Best 5-Fold CV Accuracy | Key Hyperparameters |
| :--- | :---: | :--- |
| **Logistic Regression** | **0.9793** | `C=14.53`, `solver='lbfgs'` |
| **K-Nearest Neighbors (KNN)** | **0.9726** | `n_neighbors=12`, `weights='uniform'`, `p=2` |
| **Random Forest** | **0.9589** | `n_estimators=275`, `max_depth=10`, `min_samples_split=11` |
| **Decision Tree** | **0.9520** | `max_depth=7`, `min_samples_split=2`, `criterion='gini'` |

> **Final Recommendation:** The tuned **Logistic Regression** pipeline (with `StandardScaler`) is selected as the final model. It achieves **97.93% cross-validated accuracy**, runs fast, avoids overfitting on a small dataset, and exports cleanly as weights for a lightweight JavaScript web app.

## Project Structure
```text
Iris Flower Classification/
├── iris-flower-classification.ipynb   # Full EDA, tuning, evaluation & visuals
├── iris_logistic_regression.pkl       # Saved Scikit-learn pipeline (Python)
├── iris_model_weights.json            # Exported weights & intercepts (JavaScript)
└── README.md                          # Project documentation
```
## Live Demo
**[Try the Iris Species Predictor](https://maanasa-n.github.io/Machine-Learning-Projects/Iris%20Flower%20Classification/)**
