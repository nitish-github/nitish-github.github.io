
# Generative adversarial networks

A Generative Adversarial Network (GAN) trains two models together. The
**generator** creates samples; the **discriminator** tries to distinguish
generated from real training examples. Their opposing objectives can produce
realistic samples, but the competition can be difficult to stabilize.

## Common variants

| Variant | Description |
| --- | --- |
| Vanilla GAN | Basic generator-discriminator framework. |
| DCGAN | Uses convolutional architectures for image generation. |
| Conditional GAN | Conditions generation on labels or other information. |
| CycleGAN | Learns mappings between image domains using cycle-consistency constraints. |
| StyleGAN | Uses a style-based generator design for high-quality image synthesis. |

GANs can suffer from mode collapse, where the generator produces only a
limited range of outputs. Training losses do not directly measure visual
quality or diversity. Conditional controls may also fail or entangle
attributes. Evaluation should examine fidelity, coverage, memorization risk,
and whether outputs are appropriate for the use case.

## Points to remember

1. GAN training is a game between a sample maker and a learned judge.
2. A realistic sample does not imply broad coverage or trustworthy provenance.
3. Evaluate diversity and stability in addition to sample appearance.

## Notes

Generated images can resemble real people or reproduce training examples.
Consider consent, disclosure, provenance, and misuse risks before deployment.

---
title: "Generative Adversarial Networks"
slug: "gans"
summary: "The generator-discriminator game and common GAN variants."
tags:
  - machine learning
  - generative models
  - GAN
references:
  - label: "Generative Adversarial Nets"
    url: "https://arxiv.org/abs/1406.2661"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
