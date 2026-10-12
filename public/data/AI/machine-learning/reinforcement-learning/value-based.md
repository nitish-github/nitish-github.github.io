
# Value-based reinforcement learning

Reinforcement learning (RL) studies an agent that observes a state, takes an
action, and receives a reward from an environment. A value function estimates
the long-term return expected from a state or state-action pair. Value-based
methods use these estimates to choose actions, often selecting the action with
the highest estimated value.

## Methods

| Method | Key idea |
| --- | --- |
| Q-Learning | Off-policy update toward the best estimated next action value. |
| SARSA | On-policy update using the next action actually selected by the current policy. |
| DQN | Uses a neural network to approximate action values in larger state spaces. |
| Double DQN | Separates action selection and evaluation to reduce overestimation. |
| Dueling DQN | Represents state value and action advantage with separate network streams. |

Q-Learning and SARSA are commonly introduced with tables for small problems.
DQN combines neural value approximation with techniques such as replayed
experience and a target network to improve training stability. Double DQN and
Dueling DQN modify the estimator architecture or target calculation; they do
not remove the difficulty of exploration and unstable feedback.

## Points to remember

1. A learned value is an estimate under a particular environment and policy.
2. SARSA learns on-policy; Q-Learning targets a greedy next action.
3. Test policies across varied conditions and constrain unsafe exploration.

## Notes

Rewards are proxies for goals. Poorly specified rewards can teach unwanted
behavior even when the algorithm is implemented correctly.

---
title: "Value-Based Reinforcement Learning"
slug: "value-based"
summary: "From tabular Q-learning and SARSA to deep Q-network variants."
tags:
  - machine learning
  - reinforcement learning
  - value functions
references:
  - label: "Sutton and Barto: Reinforcement Learning"
    url: "http://incompleteideas.net/book/the-book-2nd.html"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
