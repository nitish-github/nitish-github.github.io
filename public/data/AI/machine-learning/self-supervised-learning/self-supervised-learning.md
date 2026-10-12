
# Self-supervised learning

Self-supervised learning creates targets from the input data itself. A model
might predict a hidden word, a future token, or whether two altered views came
from the same example. This lets it learn from data without manually supplied
task labels; later fine-tuning or evaluation can adapt it to a particular use.

## Main families

| Family | Example tasks and methods |
| --- | --- |
| Contrastive learning | SimCLR and MoCo bring related views together and separate unrelated examples. |
| Non-contrastive representation learning | BYOL predicts a target-network representation without explicit negative pairs. |
| Masked prediction | BERT and Masked Language Modeling predict hidden text; MAE reconstructs masked image patches. |
| Autoregressive learning | GPT-style models predict the next token in a sequence. |
| Reconstruction | Autoencoders and Variational Autoencoders reconstruct input through a latent representation. |
| Contrastive representation learning | Learns embeddings by comparing positive and negative or otherwise paired views. |

The pretext task (the automatically constructed prediction task) determines
what signals the model sees. Contrastive methods need a meaningful definition
of positive views; augmentations that erase task-relevant information can
teach the wrong invariance. Masked and autoregressive methods instead learn
to predict missing or future content. These objectives can yield useful
representations, but downstream performance must be tested rather than
assumed.

## Points to remember

1. The target is derived from data, not manually annotated for the downstream task.
2. Pretraining teaches the information emphasized by its objective and data.
3. Test transfer on the intended task and check for data overlap or leakage.

## Notes

Self-supervised pretraining can require substantial compute and large
datasets. Inspect data rights, privacy, and subgroup coverage before reuse.

---
title: "Self-Supervised Learning"
slug: "self-supervised-learning"
summary: "How prediction tasks constructed from raw data teach reusable representations."
tags:
  - machine learning
  - self-supervised learning
  - representation learning
references:
  - label: "A Survey on Self-supervised Learning"
    url: "https://arxiv.org/abs/2304.12210"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
