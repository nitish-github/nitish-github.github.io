
# Stacking: learning to combine models

Stacked generalization, usually called stacking, uses predictions from several
base models as inputs to a meta-model. The meta-model learns when to rely on
which base prediction. Unlike a fixed average, it can learn a more flexible
combination, but only if its training predictions are generated without
exposing their target labels to the base models.

## Leakage-safe training

1. Divide training data into folds.
2. For each fold, fit each base model on the other folds and predict the held-out
   fold.
3. Assemble these out-of-fold predictions as meta-model features.
4. Fit the meta-model on those features and the original training targets.
5. Refit base models on all training data and evaluate the full stack on a
   separate test set.

If a base model predicts examples it has already trained on, its apparent
accuracy can be unrealistically high; the meta-model may then learn a
combination that fails on new data. Stacking also adds compute and makes
interpretation harder. It is useful only when validation demonstrates
complementary model errors and a meaningful improvement.

## Points to remember

1. A meta-model learns from out-of-fold base predictions.
2. In-sample predictions leak target information into the stack.
3. Keep a final test set untouched during all model and ensemble selection.

## Notes

Nested validation may be needed when comparing many stack designs or tuning
their components.

---
title: "Stacking: Learning to Combine Models"
slug: "stacking"
summary: "How stacked generalization trains a meta-model without leaking base-model predictions."
tags:
  - machine learning
  - ensemble learning
  - stacking
references:
  - label: "Wolpert: Stacked generalization"
    url: "https://doi.org/10.1016/S0893-6080(05)80023-1"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
