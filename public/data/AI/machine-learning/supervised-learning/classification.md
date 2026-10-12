
# Classification: predicting categories

Classification learns from examples paired with known labels and predicts a
category, such as a document topic. Some models also estimate class
probabilities. A threshold converts probabilities into decisions and should
reflect the costs of different errors.

## Model families

| Family | Examples | Typical strength or consideration |
| --- | --- | --- |
| Linear | Logistic Regression, Linear Discriminant Analysis (LDA) | Fast baselines; LDA models class distributions under assumptions. |
| Distance-based | K-Nearest Neighbors (KNN) | Uses nearby examples; sensitive to scaling and distance choice. |
| Tree-based | Decision Tree, Random Forest, Extra Trees, Gradient Boosted Trees | Models nonlinear splits and interactions; control complexity. |
| Boosting | AdaBoost, XGBoost, LightGBM, CatBoost | Sequential ensembles; tune carefully and avoid leakage. |
| Probabilistic | Naive Bayes, Bayesian Networks | Represents uncertainty; assumptions about dependencies differ. |
| Margin-based | Support Vector Machine (SVM) | Finds a separating margin; kernels can represent nonlinear boundaries. |
| Neural networks | MLP, CNN, RNN, Transformers | Flexible architectures for tabular, spatial, sequential, or language data. |

Logistic Regression is a linear classifier despite its name: it maps a weighted
sum of inputs to a probability. KNN predicts from nearby labeled examples.
Tree families divide the feature space into regions. Naive Bayes uses a
simplifying conditional-independence assumption, while Bayesian Networks
represent dependency structure explicitly. SVMs maximize a margin between
classes; their kernel and scaling choices matter.

MLP means multilayer perceptron, CNN convolutional neural network, and RNN
recurrent neural network. Transformers use attention to relate elements in a
sequence or other structured input. These architectures are not interchangeable:
input structure, data volume, compute, and task requirements should guide the
choice.

## Evaluation and decisions

1. Split by person, group, or time when random splitting could leak related
   examples across training and evaluation.
2. Inspect class counts and compare with a simple baseline.
3. Use a confusion matrix to see which classes are mistaken for others.
4. For imbalanced classes, consider precision, recall, F1, or ranking metrics
   alongside accuracy.
5. If probabilities drive decisions, check calibration and select thresholds
   using validation data and explicit error costs.

## Points to remember

1. A class prediction and a probability estimate are different outputs.
2. The cost of false positives and false negatives determines useful metrics.
3. Validate thresholds, calibration, and subgroup performance separately.

## Notes

High accuracy can be uninformative when one class dominates. Labels may also
be noisy, incomplete, or reflect human decisions rather than objective truth.

---
title: "Classification: Predicting Categories"
slug: "classification"
summary: "A guide to common classification methods, probability outputs, and task-aware evaluation."
tags:
  - machine learning
  - supervised learning
  - classification
references:
  - label: "Scikit-learn: Supervised learning"
    url: "https://scikit-learn.org/stable/supervised_learning.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
