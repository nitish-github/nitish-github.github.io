
# Diffusion models

Diffusion models learn to reverse a gradual process that adds noise to
training examples. A common generation process starts with noise and applies
a learned denoiser repeatedly. Denoising Diffusion Probabilistic Models
(DDPMs) are a foundational formulation of this idea.

## Model families and generation

Latent diffusion first encodes data into a compressed representation and
performs denoising there, reducing the cost of operating directly on large
images. Stable Diffusion is a family of systems built around latent diffusion,
text conditioning, and related components; it is not a synonym for every
diffusion model.

1. A forward noising schedule defines how corruption changes over steps.
2. The model learns a denoising or equivalent prediction objective.
3. Sampling follows a reverse process; fewer steps can reduce time but may
   affect quality.
4. Conditioning, such as a text prompt, guides sampling without guaranteeing
   exact or factual compliance.

## Points to remember

1. Diffusion generation iteratively turns noise into a sample.
2. Latent diffusion trades representation fidelity against computational cost.
3. Prompt control and realistic output do not guarantee truth or provenance.

## Notes

Diffusion models inherit limitations from training data and conditioning.
Check data licenses, privacy, and content-safety needs for each deployment.

---
title: "Diffusion Models"
slug: "diffusion-models"
summary: "How denoising processes underpin DDPMs and latent diffusion systems."
tags:
  - machine learning
  - generative models
  - diffusion
references:
  - label: "Denoising Diffusion Probabilistic Models"
    url: "https://arxiv.org/abs/2006.11239"
  - label: "High-Resolution Image Synthesis with Latent Diffusion Models"
    url: "https://arxiv.org/abs/2112.10752"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
