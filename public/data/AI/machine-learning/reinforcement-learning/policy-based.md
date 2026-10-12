
# Policy-based reinforcement learning

A policy is a rule or distribution for choosing actions from observations.
Policy-based methods adjust that rule directly to increase expected return.
They can naturally represent stochastic choices and continuous actions, unlike
many basic value-based methods that select from a fixed discrete action list.

## Common methods

| Method | Summary |
| --- | --- |
| Policy Gradient | A family of methods that estimates how policy parameters affect expected return. |
| REINFORCE | A Monte Carlo policy-gradient method that uses sampled episode returns. |
| TRPO | Trust Region Policy Optimization limits the size of policy updates to improve stability. |

REINFORCE is conceptually simple but can have high-variance estimates because
an episode's return is noisy. Baselines can reduce variance without changing
the expected gradient when used appropriately. TRPO constrains updates in a
divergence-based trust region; it is more involved and still depends on good
data collection and optimization.

## Points to remember

1. Policy optimization changes action-selection behavior directly.
2. Sampled returns can make gradient estimates noisy.
3. Reward, exploration, and evaluation design remain central to success.

## Notes

Policy-gradient results can vary across random seeds and environment
implementations. Report evaluation settings and uncertainty, not a best run
alone.

---
title: "Policy-Based Reinforcement Learning"
slug: "policy-based"
summary: "Direct policy optimization through policy gradients, REINFORCE, and TRPO."
tags:
  - machine learning
  - reinforcement learning
  - policy gradient
references:
  - label: "Sutton and Barto: Reinforcement Learning"
    url: "http://incompleteideas.net/book/the-book-2nd.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
