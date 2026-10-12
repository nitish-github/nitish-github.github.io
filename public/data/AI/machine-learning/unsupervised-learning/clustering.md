
# Clustering: finding groups in data

Clustering assigns observations to groups using similarities defined by an
algorithm. Unlike classification, it usually has no known target labels against
which to check the answer. The result depends on representation, scaling,
distance, and assumptions about what a group looks like.

## Common methods

| Method | Core idea | Useful when |
| --- | --- | --- |
| K-Means | Assigns points to nearest centroids and updates their means. | Compact, roughly spherical groups are plausible; choose the number of groups. |
| K-Medoids | Represents each group by an observed central example. | Robustness to outliers or an arbitrary distance is useful. |
| Hierarchical | Builds nested groupings; agglomerative merges, divisive splits. | A hierarchy or several possible cut levels are useful. |
| DBSCAN | Connects sufficiently dense neighborhoods and marks sparse points as noise. | Groups are spatially dense and noise matters. |
| HDBSCAN | Extends density-based grouping across varying density levels. | Densities differ and a single DBSCAN radius is unsuitable. |
| Mean Shift | Moves candidate centers toward regions of greater estimated density. | The number of groups is unknown but bandwidth selection is feasible. |
| Gaussian Mixture Model (GMM) | Fits a weighted mixture of Gaussian distributions. | Soft membership and ellipsoidal distributions are reasonable. |
| Spectral Clustering | Clusters a graph embedding derived from pairwise similarities. | Groups have shapes not well captured by simple centroids. |

K-Means minimizes within-cluster squared distance and can be distorted by
outliers or unequal group sizes. A GMM provides probabilistic memberships
under a mixture assumption. Density-based methods can leave points unassigned;
this can be meaningful rather than a failure. Hierarchical methods produce a
tree, but choosing a cut still requires judgment.

## Check a clustering result

1. Scale features when units would otherwise dominate the distance.
2. Compare multiple initializations, parameter settings, and samples.
3. Use internal measures such as silhouette only as diagnostics, not proof.
4. Inspect group summaries and ask whether the differences are useful and
   interpretable for the intended decision.

## Points to remember

1. A clustering algorithm discovers groups according to its assumptions.
2. Scaling, distance, and hyperparameters can change memberships.
3. Validate clusters for stability and usefulness before assigning meaning.

## Notes

Clustering a dataset does not demonstrate that natural or causal categories
exist. Use domain review before treating group labels as facts.

---
title: "Clustering: Finding Groups in Data"
slug: "clustering"
summary: "How common clustering algorithms define groups and what to check before interpreting them."
tags:
  - machine learning
  - unsupervised learning
  - clustering
references:
  - label: "Scikit-learn: Clustering"
    url: "https://scikit-learn.org/stable/modules/clustering.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
