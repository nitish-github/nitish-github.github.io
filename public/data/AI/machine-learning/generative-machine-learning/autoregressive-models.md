
# Autoregressive generative models

An autoregressive model represents a sequence by predicting each element from
the elements before it. For text, GPT-style systems predict a next token; for
images, PixelCNN predicts pixels or image codes in a chosen order. The model
can generate by repeatedly sampling a next element and adding it to context.

## Core ideas

The chain rule lets a sequence's joint probability be written as a product of
conditional probabilities. Training commonly maximizes the probability of
observed next elements. Transformer generative models use attention to relate
positions in a sequence; the architecture is one way, not the definition, of
autoregressive modeling.

| Choice | Effect |
| --- | --- |
| Context window | Limits which preceding elements the model can use. |
| Sampling temperature | Adjusts how concentrated or varied sampled choices are. |
| Tokenization or ordering | Defines the sequence units and generation order. |

Generation is sequential, so long outputs can cost time and earlier mistakes
can influence later content. A likely next token is not necessarily a true
fact. Sampling controls change style and diversity but do not ensure accuracy.

## Points to remember

1. Autoregressive models generate one step conditioned on previous steps.
2. GPT, PixelCNN, and other transformer generative models share this prediction pattern.
3. Coherent output can still be wrong; independently verify important claims.

## Notes

Training data, memorization, and model access policies affect safe use. Avoid
feeding private information into systems without appropriate authorization.

---
title: "Autoregressive Generative Models"
slug: "autoregressive-models"
summary: "How next-step prediction generates text, images, and other sequences."
tags:
  - machine learning
  - generative models
  - autoregressive
references:
  - label: "Attention Is All You Need"
    url: "https://arxiv.org/abs/1706.03762"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
