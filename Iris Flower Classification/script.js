// Reads the exported JSON weights and predicts the class with the largest score.
// Keep iris_model_weights.json in this same folder.
// Expected JSON keys: classes, weights, intercepts, features.

const resultBox = document.getElementById("result");
let modelParams = null;

// Optional friendly names for the standard Iris dataset when classes are 0, 1, 2.
// If your JSON already contains class names, those names are used instead.
const friendlyNames = {
  "0": "Iris setosa",
  "1": "Iris versicolor",
  "2": "Iris virginica",
  "Iris-setosa": "Iris setosa",
  "Iris-versicolor": "Iris versicolor",
  "Iris-virginica": "Iris virginica"
};

async function loadModel() {
  const response = await fetch("./iris_model_weights.json");
  if (!response.ok) throw new Error("Could not load iris_model_weights.json");
  modelParams = await response.json();

  // Basic checks catch mismatched or incomplete exports.
  if (!modelParams.classes || !modelParams.weights || !modelParams.intercepts) {
    throw new Error("JSON must contain classes, weights and intercepts.");
  }
  if (modelParams.weights.length !== modelParams.classes.length ||
      modelParams.intercepts.length !== modelParams.classes.length) {
    throw new Error("Weight rows, intercepts and classes do not match.");
  }
}

function predict(values) {
  const { classes, weights, intercepts } = modelParams;

  // Each class score = intercept + sum(feature * corresponding coefficient).
  // The input order must match the feature order used to train the model.
  const scores = weights.map((row, classIndex) =>
    row.reduce((sum, coefficient, featureIndex) =>
      sum + coefficient * values[featureIndex], intercepts[classIndex])
  );

  // Scikit-learn's multiclass LogisticRegression predicts the class with the
  // highest decision score. This avoids assuming a particular probability setup.
  let bestIndex = 0;
  scores.forEach((score, i) => {
    if (score > scores[bestIndex]) bestIndex = i;
  });

  const rawClass = String(classes[bestIndex]);
  const name = friendlyNames[rawClass] || rawClass;

  return { name, score: scores[bestIndex] };
}

document.getElementById("prediction-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!modelParams) {
    resultBox.textContent = "Model weights are not loaded yet. Refresh and try again.";
    return;
  }

  const form = new FormData(event.target);
  // Keep this order aligned with the four features used to train the model.
  const values = [
    Number(form.get("sepal_length")),
    Number(form.get("sepal_width")),
    Number(form.get("petal_length")),
    Number(form.get("petal_width"))
  ];

  if (values.some(value => !Number.isFinite(value))) {
    resultBox.textContent = "Please enter valid numbers for all four measurements.";
    return;
  }

  const prediction = predict(values);
  resultBox.innerHTML =
    `<span>Predicted species</span><br><strong>${prediction.name}</strong>`;
});

// Load the JSON file once when the page opens.
loadModel().catch(error => {
  resultBox.textContent =
    error.message + ". Make sure all files are added";
  console.error(error);
});
