
# Dimensionality reduction: compacting features

Dimensionality reduction represents data with fewer coordinates. Feature
extraction constructs new features from the original ones; manifold learning
tries to preserve selected neighborhood or geometric relationships. These
methods can support compression, visualization, noise reduction, or modeling,
but those goals are not identical.

## Feature extraction

| Method | Main idea | Caution |
| --- | --- | --- |
| PCA | Finds orthogonal directions explaining the most variance. | High variance is not always task-relevant; scale features. |
| Kernel PCA | Uses a kernel to represent nonlinear structure in a feature space. | Kernel choice and inverse mapping can be difficult. |
| ICA | Seeks statistically independent components. | Independence assumptions may not hold. |
| NMF | Factorizes nonnegative data into nonnegative parts. | Inputs must be nonnegative; factors depend on rank and initialization. |
| SVD | Factorizes a matrix into singular vectors and values. | Truncated SVD is useful for sparse matrices; components need interpretation. |

PCA is often used for compression and exploration. Singular Value
Decomposition (SVD) is a general matrix factorization that also underlies
principal components; truncated variants can operate on sparse data.
Independent Component Analysis (ICA) and Non-negative Matrix Factorization
(NMF) encode different assumptions about the source signals and parts.

## Manifold learning

t-SNE emphasizes local neighborhood structure and is often used for
visualization; distances between far-apart displayed groups may be misleading.
UMAP also builds a neighborhood-based low-dimensional representation and can
be used beyond visualization, but its layout depends on parameters.
Isomap estimates geodesic distances along a neighborhood graph and embeds
those distances. All three can be sensitive to data preparation and settings.

## Points to remember

1. Choose a reduction method for a goal: compression, features, or a plot.
2. Low-dimensional plots can distort distances and apparent cluster sizes.
3. Fit transformations on training data only when evaluating a predictive task.

## Notes

Keep the original features available for interpretation and deployment checks.
Do not use a visually separated embedding as standalone evidence of distinct
real-world populations.

---
title: "Dimensionality Reduction: Compacting Features"
slug: "dimensionality-reduction"
summary: "A comparison of feature extraction and manifold-learning methods for compact representations."
tags:
  - machine learning
  - unsupervised learning
  - dimensionality reduction
references:
  - label: "Scikit-learn: Decomposition and manifold learning"
    url: "https://scikit-learn.org/stable/unsupervised_learning.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
