IRIS SPECIES PREDICTOR — GITHUB PAGES

Files:
- index.html
- style.css
- script.js
- iris_model_weights.json  <-- copy your downloaded JSON file here

Important:
1. The JSON file must contain: classes, weights, intercepts, features.
2. The input order must be sepal length, sepal width, petal length, petal width.
3. If you trained with StandardScaler, the exported coefficients must already be
   adjusted to work on raw input measurements. If you trained with a different
   preprocessing pipeline, update the export/prediction code accordingly.
4. Open index.html through a local web server for testing because browsers often
   block fetch() from file:// URLs. For example, in VS Code use the Live Server
   extension.
5. Upload all four files to the root of your GitHub repository, then enable
   Settings > Pages > Deploy from a branch > main > /(root).

This app chooses the class with the largest Logistic Regression score. It does
not display scores as probabilities because the correct probability calculation
depends on the model configuration.
