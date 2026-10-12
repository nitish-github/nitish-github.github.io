
# Modern reinforcement learning and preference feedback

Modern RL includes policy-optimization algorithms and training pipelines that
use preferences as feedback. These are related ideas but not one method:
Proximal Policy Optimization (PPO) is a policy-gradient algorithm, while
RLHF and RLAIF describe ways of obtaining feedback used to shape model
behavior.

## Terms and methods

| Term | Meaning |
| --- | --- |
| PPO | Uses a clipped objective to discourage overly large policy changes during an update. |
| RLHF | Reinforcement Learning from Human Feedback; human preferences or judgments help define a reward signal. |
| RLAIF | Reinforcement Learning from AI Feedback; an AI system supplies some of the feedback. |
| Preference Optimization | A family of approaches that trains from comparisons or preferences; some methods avoid a separate online RL stage. |

An RLHF pipeline may collect preference comparisons, fit a reward model, then
optimize a policy against it. RLAIF substitutes or supplements AI-generated
judgments. Preference optimization includes methods that use pairwise
comparisons directly. Feedback can be inconsistent, biased, or poorly aligned
with actual user needs. A model may exploit flaws in a reward proxy, so an
independent evaluation is essential.

## Points to remember

1. PPO is an optimization algorithm; RLHF and RLAIF describe feedback setups.
2. Preference labels are measurements with limits, not ground truth.
3. Evaluate independently for capability, reliability, and harmful failure modes.

## Notes

Human and AI feedback processes need appropriate consent, reviewer protections,
and clear documentation of what the preference signal represents.

---
title: "Modern Reinforcement Learning and Preference Feedback"
slug: "modern-rl"
summary: "A distinction between PPO and methods that align models with human or AI preferences."
tags:
  - machine learning
  - reinforcement learning
  - preference learning
references:
  - label: "Proximal Policy Optimization Algorithms"
    url: "https://arxiv.org/abs/1707.06347"
  - label: "Training language models to follow instructions with human feedback"
    url: "https://arxiv.org/abs/2203.02155"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
