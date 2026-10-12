
# Bagging and Random Forests

Bagging, short for bootstrap aggregating, trains models on resampled training
sets and combines their predictions. It is especially useful for unstable,
high-variance learners such as decision trees. Averaging diverse errors can
make predictions more stable, but it does not remove bias shared across all
models.

## Trees in a bagging ensemble

Bagged Trees fit trees to bootstrap samples and aggregate predictions.
Random Forests also randomize which features are considered at splits, helping
trees differ from one another. For classification, aggregation often uses a
vote; for regression, it often averages numeric predictions.

1. Create bootstrap samples from training data only.
2. Train a base learner on each sample, adding randomization where appropriate.
3. Combine component outputs and evaluate on untouched data.

The number of trees, feature sampling, tree depth, and class weighting affect
runtime and behavior. Out-of-bag estimates can be useful diagnostics, but a
separate evaluation set remains valuable, especially after tuning.

## Points to remember

1. Bagging reduces variance when component models make diverse errors.
2. Random Forests add feature randomness to bagged trees.
3. Averaging does not repair biased data or leakage in the training process.

## Notes

Large ensembles may be less transparent and more costly to serve than one
small model. Consider latency and interpretation requirements.

---
title: "Bagging and Random Forests"
slug: "bagging"
summary: "How bootstrap aggregation and randomized trees reduce prediction variance."
tags:
  - machine learning
  - ensemble learning
  - bagging
references:
  - label: "Scikit-learn: Ensemble methods"
    url: "https://scikit-learn.org/stable/modules/ensemble.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
