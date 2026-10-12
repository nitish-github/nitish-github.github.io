
# Semi-supervised learning

Semi-supervised learning combines a small set of examples with known targets
and a larger set without targets. It can reduce labeling needs when the
unlabeled examples reflect the same structure and population as the task.
More unlabeled data is not automatically useful: incorrect assumptions about
that structure can hurt performance.

## Common approaches

| Approach | How it uses unlabeled examples |
| --- | --- |
| Self-Training | Repeatedly adds confident model predictions as temporary labels. |
| Pseudo-Labeling | Trains on selected predicted labels alongside true labels. |
| Label Propagation | Spreads labels across a similarity graph. |
| Label Spreading | Graph-based propagation with a regularized update. |
| Semi-Supervised SVM | Uses unlabeled points to shape a large-margin decision boundary. |
| Co-Training | Trains learners on different feature views to label data for each other. |
| Consistency Regularization | Encourages similar predictions for perturbed versions of an input. |
| Mean Teacher | Uses a moving-average teacher model to provide consistency targets. |
| FixMatch | Uses confident pseudo-labels on weakly augmented data to supervise strongly augmented data. |

Self-training and pseudo-labeling are related names for iterative use of
predicted targets; implementation details differ. Confidence filtering can
reduce noisy labels but also select only easy examples. Graph approaches rely
on nearby examples sharing labels. Co-training requires useful, sufficiently
distinct feature views. Consistency methods assume small input changes should
not change the correct answer.

## Guard against feedback loops

1. Reserve a validation set with human-verified labels.
2. Compare with a supervised baseline trained on the same labeled examples.
3. Track pseudo-label confidence and class balance; confident errors can
   reinforce themselves.
4. Check that unlabeled examples do not leak evaluation data or differ
   materially from deployment data.

## Points to remember

1. Unlabeled examples help only under suitable data and task assumptions.
2. Predicted labels can amplify early model errors.
3. Evaluate with independent, verified labels and a fair baseline.

## Notes

Labeling protocols and data consent still matter. Semi-supervised learning
does not make a dataset representative or remove the need for data governance.

---
title: "Semi-Supervised Learning"
slug: "semi-supervised-learning"
summary: "How learning algorithms use a small labeled set together with a larger unlabeled set."
tags:
  - machine learning
  - semi-supervised learning
  - labels
references:
  - label: "Scikit-learn: Semi-supervised learning"
    url: "https://scikit-learn.org/stable/modules/semi_supervised.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
