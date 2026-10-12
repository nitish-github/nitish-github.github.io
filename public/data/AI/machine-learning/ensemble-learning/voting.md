
# Voting ensembles

Voting combines outputs from multiple classifiers using a fixed aggregation
rule. It is straightforward when models make complementary errors and share
the same label definitions. A vote cannot compensate for models that are all
wrong in the same cases.

## Hard and soft voting

| Type | Combination | Important condition |
| --- | --- | --- |
| Hard voting | Counts predicted class labels and selects the most common. | Model labels must use the same class mapping. |
| Soft voting | Averages or weights predicted class probabilities, then selects a class. | Probabilities should be meaningful and reasonably calibrated. |

Soft voting can use weights selected on validation data. If one model's
probabilities are overconfident, its contribution can dominate even when its
class predictions are not more reliable. Hard voting avoids comparing
probability scales but discards confidence information. Compare each ensemble
with its individual models and check the error types that matter.

## Points to remember

1. Hard voting combines labels; soft voting combines probability estimates.
2. Soft voting relies on comparable, useful probabilities.
3. Diversity matters more than simply increasing the number of models.

## Notes

Choose and tune voting weights on training or validation data, never on the
final test outcomes.

---
title: "Voting Ensembles"
slug: "voting"
summary: "How hard and soft voting combine classification models and when each is appropriate."
tags:
  - machine learning
  - ensemble learning
  - voting
references:
  - label: "Scikit-learn: Voting classifiers"
    url: "https://scikit-learn.org/stable/modules/ensemble.html#voting-classifier"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
