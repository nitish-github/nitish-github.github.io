
# Anomaly detection: finding unusual observations

Anomaly or outlier detection assigns a score to observations that appear
unusual relative to a reference distribution or neighborhood. An unusual
observation may be a data error, a rare but valid event, or a meaningful
incident. The model cannot determine which interpretation is correct without
context.

## Common methods

| Method | Signal used | Assumption or limitation |
| --- | --- | --- |
| Isolation Forest | How readily random splits isolate a point. | Unusual points tend to be isolated with fewer splits. |
| One-Class SVM | Boundary around examples treated as normal. | Scaling and kernel choices strongly affect the boundary. |
| Local Outlier Factor (LOF) | Local density compared with nearby points. | Scores are neighborhood-relative and parameter-sensitive. |
| Elliptic Envelope | Robust estimate of a central elliptical distribution. | Unsuitable when the normal data shape is strongly non-elliptical. |
| Autoencoders | Reconstruction error after compressing and rebuilding inputs. | A powerful model may reconstruct anomalies well too. |

Novelty detection typically fits on mostly normal data and scores new examples.
Outlier detection searches a dataset that may already include anomalies.
Neither setting removes the need to choose a review threshold. When labels are
scarce, sample flagged and unflagged cases for expert review and monitor the
rate and type of alerts over time.

## Points to remember

1. An anomaly score ranks unusualness under a model, not danger or invalidity.
2. Each method defines normality differently.
3. Validate thresholds against operational costs and investigate drift.

## Notes

False alarms can burden reviewers, while missed anomalies can carry high
costs. Keep a human review or escalation path where consequences warrant it.

---
title: "Anomaly Detection: Finding Unusual Observations"
slug: "anomaly-detection"
summary: "A guide to common outlier-detection methods, their assumptions, and threshold validation."
tags:
  - machine learning
  - unsupervised learning
  - anomaly detection
references:
  - label: "Scikit-learn: Novelty and outlier detection"
    url: "https://scikit-learn.org/stable/modules/outlier_detection.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
