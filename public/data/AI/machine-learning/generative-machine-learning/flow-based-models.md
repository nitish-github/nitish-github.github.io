
# Flow-based generative models

Normalizing flows transform a simple probability distribution, such as a
Gaussian, through a sequence of invertible functions to represent a more
complex distribution. Because each transformation can be reversed and its
Jacobian determinant tracked, the model can compute an exact likelihood for
the transformed data under its specified density.

## Normalizing flows and Neural ODEs

The change-of-variables formula accounts for how each invertible mapping
expands or contracts volume. Architecture design must make inversion and
determinant calculations practical. Neural ODEs describe continuous-depth
transformations using differential equations; continuous normalizing flows
use this framework to define evolving densities.

| Property | Implication |
| --- | --- |
| Invertibility | Constrains which transformations and architectures can be used. |
| Tractable density | Supports likelihood calculations under the model. |
| Computation | Numerical integration or determinant evaluation can be expensive. |

## Points to remember

1. Flows trade architectural freedom for invertible transformations.
2. Likelihood is useful but does not capture every aspect of sample quality.
3. Compare both probabilistic fit and practical sample behavior.

## Notes

Exact likelihood under a model is not proof that the model matches the real
data distribution in all relevant ways.

---
title: "Flow-Based Generative Models"
slug: "flow-based-models"
summary: "How invertible transformations enable likelihood-based generative modeling."
tags:
  - machine learning
  - generative models
  - normalizing flows
references:
  - label: "Variational Inference with Normalizing Flows"
    url: "https://arxiv.org/abs/1505.05770"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
