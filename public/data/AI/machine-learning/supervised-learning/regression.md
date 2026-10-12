
# Regression: predicting numeric values

Regression learns from examples with input features and a known numeric target.
It can predict quantities such as travel time or demand. A residual is the
difference between a known target and a model's prediction.

## Model families

| Family | Examples | Useful distinction |
| --- | --- | --- |
| Linear | Linear Regression, Multiple Linear Regression | Models an additive relationship; multiple regression uses several inputs. |
| Polynomial | Polynomial Regression | Adds powers or interactions to represent curved relationships. |
| Regularized linear | Ridge, Lasso, Elastic Net | Penalizes coefficient size to reduce instability; penalties differ in how they shrink or remove coefficients. |
| Bayesian | Bayesian Regression | Represents uncertainty over parameters using a prior and observed data. |
| Tree | Decision Tree Regression, Random Forest Regression | Splits feature space into regions; forests average many trees. |
| Boosted trees | Gradient Boosting Regression, XGBoost, LightGBM, CatBoost | Add trees in stages to correct prior errors, with implementation-specific features. |

Linear Regression is a useful starting point. Polynomial features do not make a
model inherently nonlinear in its coefficients, but allow a curved relationship
with the inputs. Ridge tends to shrink coefficients, Lasso can set some to
zero, and Elastic Net combines both penalties. Regularization strength should
be selected using training-only validation, not the final test set.

Decision trees can model thresholds and interactions without requiring a
straight-line relationship. A single tree can vary greatly with small data
changes; a Random Forest averages trees trained with sampling and feature
randomization. Gradient-boosting implementations build trees sequentially and
include different speed, regularization, and categorical-feature options.

## A practical workflow

1. Define the target, prediction horizon, and an appropriate baseline.
2. Split data to reflect how predictions will be used; use time-based splits
   when future observations must be predicted from the past.
3. Fit preprocessing and feature selection only on training folds.
4. Compare metrics such as mean absolute error or root mean squared error.
   Each weights errors differently, so choose based on the real cost.
5. Inspect residuals by range and subgroup; a good average can hide systematic
   over- or under-prediction.

## Points to remember

1. Regression predicts a number; the model's assumptions shape its errors.
2. Regularization and validation help control overfitting.
3. Compare on held-out data and examine residual patterns, not one score alone.

## Notes

An estimated relationship is not necessarily causal. Bayesian uncertainty,
prediction intervals, and metric values each have assumptions; communicate
those assumptions with predictions.

---
title: "Regression: Predicting Numeric Values"
slug: "regression"
summary: "A practical comparison of regression model families for predicting continuous outcomes."
tags:
  - machine learning
  - supervised learning
  - regression
references:
  - label: "Scikit-learn: Supervised learning"
    url: "https://scikit-learn.org/stable/supervised_learning.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
