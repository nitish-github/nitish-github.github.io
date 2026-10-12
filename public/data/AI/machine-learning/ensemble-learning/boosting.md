
# Boosting and gradient-boosted trees

Boosting builds a sequence of learners, with each stage attempting to improve
the current ensemble. AdaBoost changes the emphasis on examples as it adds
learners. Gradient Boosting fits new learners to a gradient-related signal
from a chosen loss function. Tree-based variants are widely used for
structured data.

## Common implementations

| Method | Distinguishing point |
| --- | --- |
| AdaBoost | Reweights examples or uses equivalent formulations to focus on errors. |
| Gradient Boosting | Adds weak learners stage by stage to reduce a loss. |
| XGBoost | Adds engineering and regularization features to boosted trees. |
| LightGBM | Uses efficiency-oriented tree growth and data handling strategies. |
| CatBoost | Provides techniques designed to handle categorical features and reduce target leakage in encoding. |

The names do not make implementations interchangeable. Feature types,
missing-value handling, sample size, hardware, and tuning all affect outcomes.
Deep trees and long boosting runs can overfit. Validation, early stopping, and
careful treatment of time or group structure help prevent misleading scores.

## Points to remember

1. Boosting builds a model in stages; it is not the same as bagging.
2. XGBoost, LightGBM, and CatBoost have distinct implementation choices.
3. Tune on validation data and compare with simple, leakage-resistant baselines.

## Notes

Feature importance measures are not necessarily causal explanations. Check
the specific method and avoid making high-impact decisions from one score.

---
title: "Boosting and Gradient-Boosted Trees"
slug: "boosting"
summary: "A guide to sequential ensembles including AdaBoost, XGBoost, LightGBM, and CatBoost."
tags:
  - machine learning
  - ensemble learning
  - boosting
references:
  - label: "Scikit-learn: Gradient boosting"
    url: "https://scikit-learn.org/stable/modules/ensemble.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
