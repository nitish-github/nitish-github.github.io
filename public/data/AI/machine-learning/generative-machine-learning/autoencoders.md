
# Autoencoders and variational autoencoders

An autoencoder has an **encoder** that maps an input to a compact latent
representation and a **decoder** that reconstructs the input. Training usually
minimizes reconstruction error. The bottleneck can encourage compression, but
it does not guarantee that latent dimensions correspond to meaningful factors.

## Variants

| Model | Main idea |
| --- | --- |
| Autoencoder | Learns a deterministic encoding and reconstruction. |
| Variational Autoencoder (VAE) | Learns a distribution over latent variables and regularizes it toward a prior. |
| beta-VAE | Changes the weight of the latent regularization term to encourage different compression or factorization tradeoffs. |

A VAE uses a sampling-based latent representation and an objective balancing
reconstruction with a divergence from a prior distribution. This structure
makes generation possible by sampling from the prior and decoding. A larger
regularization weight in beta-VAE can encourage more separated factors in
some settings, often at the expense of reconstruction fidelity; disentangled
factors are not guaranteed.

## Points to remember

1. Reconstruction quality and generative sample quality are separate checks.
2. A latent space is shaped by the objective and data, not automatically meaningful.
3. Evaluate samples and representations on the intended downstream use.

## Notes

Reconstruction losses can underweight perceptually important details.
Inspect outputs and document the data used to train generative models.

---
title: "Autoencoders and Variational Autoencoders"
slug: "autoencoders"
summary: "How reconstruction models learn compressed representations and probabilistic latent spaces."
tags:
  - machine learning
  - generative models
  - autoencoders
references:
  - label: "Auto-Encoding Variational Bayes"
    url: "https://arxiv.org/abs/1312.6114"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
