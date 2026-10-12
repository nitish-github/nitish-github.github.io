
# Actor-Critic reinforcement learning

Actor-Critic methods use two learned components. The **actor** selects actions
according to a policy. The **critic** estimates values and provides a learning
signal to improve the actor. This pairing can reduce reliance on full-episode
returns, but introduces coupled estimates that can become unstable.

## Methods

| Method | Description |
| --- | --- |
| A2C | Synchronous Advantage Actor-Critic; uses advantage estimates to update a policy and value function. |
| A3C | Asynchronous Advantage Actor-Critic; workers collect experience in parallel. |
| DDPG | Off-policy deterministic actor-critic for continuous actions. |
| TD3 | Adds twin critics, delayed policy updates, and target smoothing to DDPG-style learning. |
| SAC | Soft Actor-Critic optimizes reward and policy entropy for stochastic exploration. |

An advantage estimates whether an action performed better than a baseline
expectation. A2C and A3C are related algorithms with different collection and
update arrangements. DDPG, TD3, and SAC address continuous-control settings
with replayed experience and learned function approximators. These choices
trade off sample efficiency, exploration, and training complexity.

## Points to remember

1. The actor chooses; the critic evaluates and helps improve those choices.
2. Critic error can mislead the actor, so monitor both learning and behavior.
3. Compare results over multiple runs and safe, representative conditions.

## Notes

Algorithm performance depends strongly on observation design, reward scale,
action bounds, and simulator fidelity. A simulator score is not proof of
real-world safety.

---
title: "Actor-Critic Reinforcement Learning"
slug: "actor-critic"
summary: "How actor and critic components work together in discrete and continuous control."
tags:
  - machine learning
  - reinforcement learning
  - actor critic
references:
  - label: "Sutton and Barto: Reinforcement Learning"
    url: "http://incompleteideas.net/book/the-book-2nd.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
