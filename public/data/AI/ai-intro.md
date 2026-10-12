
# Machine learning: a field guide

Machine learning (ML) is a part of artificial intelligence in which a computer
uses data and an objective to learn patterns that help it make predictions,
discover structure, or choose actions. A model is the learned rule or
representation; training is the process that adjusts it using data.

The most useful first question is what kind of feedback the learner receives:
known answers, no answers, a small number of answers, or rewards from actions.
Generative modeling and ensembles describe additional goals and ways of
combining models; they can overlap with the learning paradigms below.

## Topic hierarchy

```text
ARTIFICIAL INTELLIGENCE (AI)
+-- MACHINE LEARNING
    +-- 1. SUPERVISED LEARNING (inputs X paired with known targets Y)
    |   +-- A. REGRESSION (predict a continuous value)
    |   |   +-- Linear: Linear, Multiple Linear, Polynomial
    |   |   +-- Regularized: Ridge, Lasso, Elastic Net, Bayesian Regression
    |   |   +-- Trees and ensembles: Decision Tree, Random Forest
    |   |   +-- Boosting: Gradient Boosting, XGBoost, LightGBM, CatBoost
    |   +-- B. CLASSIFICATION (predict a category)
    |       +-- Linear: Logistic Regression, Linear Discriminant Analysis (LDA)
    |       +-- Distance: K-Nearest Neighbors (KNN)
    |       +-- Trees: Decision Tree, Random Forest, Extra Trees,
    |       |           Gradient Boosted Trees
    |       +-- Boosting: AdaBoost, XGBoost, LightGBM, CatBoost
    |       +-- Probabilistic: Naive Bayes, Bayesian Networks
    |       +-- Margin: Support Vector Machine (SVM)
    |       +-- Neural networks: MLP, CNN, RNN, Transformers
    +-- 2. UNSUPERVISED LEARNING (inputs X without known targets Y)
    |   +-- A. CLUSTERING: K-Means, K-Medoids, Hierarchical
    |   |   (Agglomerative, Divisive), DBSCAN, HDBSCAN, Mean Shift,
    |   |   Gaussian Mixture Models (GMM), Spectral Clustering
    |   +-- B. DIMENSIONALITY REDUCTION
    |   |   +-- Feature extraction: PCA, Kernel PCA, ICA, NMF, SVD
    |   |   +-- Manifold learning: t-SNE, UMAP, Isomap
    |   +-- C. ASSOCIATION RULES: Apriori, FP-Growth, Eclat
    |   +-- D. DENSITY ESTIMATION: GMM, Kernel Density Estimation,
    |   |   Parzen Window
    |   +-- E. ANOMALY DETECTION: Isolation Forest, One-Class SVM,
    |       Local Outlier Factor (LOF), Elliptic Envelope, Autoencoders
    +-- 3. SEMI-SUPERVISED LEARNING (few labeled + many unlabeled examples)
    |   +-- Self-Training, Pseudo-Labeling, Label Propagation,
    |   |   Label Spreading, Semi-Supervised SVM, Co-Training
    |   +-- Consistency Regularization, Mean Teacher, FixMatch
    +-- 4. SELF-SUPERVISED LEARNING (targets derived from the data)
    |   +-- Contrastive: SimCLR, MoCo, BYOL
    |   +-- Masked prediction: BERT, MAE, Masked Language Modeling
    |   +-- Autoregressive: GPT, Next Token Prediction
    |   +-- Representations: Autoencoders, Variational Autoencoders,
    |       Contrastive Representation Learning
    +-- 5. REINFORCEMENT LEARNING (an agent learns from interaction)
    |   +-- Value-based: Q-Learning, SARSA, DQN, Double DQN, Dueling DQN
    |   +-- Policy-based: Policy Gradient, REINFORCE, TRPO
    |   +-- Actor-Critic: A2C, A3C, DDPG, TD3, SAC
    |   +-- Modern RL: PPO, RLHF, RLAIF, Preference Optimization
    +-- 6. GENERATIVE MACHINE LEARNING (learn a data distribution)
    |   +-- Autoregressive: GPT, PixelCNN, Transformer Generative Models
    |   +-- Autoencoders: Autoencoder, VAE, beta-VAE
    |   +-- GANs: Vanilla GAN, DCGAN, Conditional GAN, CycleGAN, StyleGAN
    |   +-- Diffusion: DDPM, Stable Diffusion, Latent Diffusion
    |   +-- Flow-based: Normalizing Flows, Neural ODEs
    +-- 7. ENSEMBLE LEARNING (combine multiple models)
        +-- Bagging: Bagged Trees, Random Forest
        +-- Boosting: AdaBoost, Gradient Boosting, XGBoost, LightGBM, CatBoost
        +-- Stacking: Stacked Generalization
        +-- Voting: Hard Voting, Soft Voting
```

## Detailed lessons

1. [Regression](machine-learning/supervised-learning/regression.md)
   **Points to remember:**
   - Regression predicts a numeric quantity, but different datasets call for different assumptions about shape, noise, and complexity.
   - This lesson compares linear and polynomial fits, regularization, Bayesian regression, trees, forests, and boosting families.
   - Start with a simple baseline, inspect residual errors, and measure performance on held-out examples.
   - A more flexible model is not automatically better: it can fit quirks in training data without improving predictions on future cases.
   - Think of model choice as matching structure, then verify that preprocessing, splitting, and metrics reflect how future predictions will be used.
2. [Classification](machine-learning/supervised-learning/classification.md)
   **Points to remember:**
   - Classification predicts a label, and its best model depends on data scale, feature shape, class balance, and the cost of mistakes.
   - This lesson maps linear, distance-based, tree, boosting, probabilistic, margin-based, and neural approaches to their common uses.
   - Keep the distinction between a predicted class and a calibrated probability in mind; thresholds and evaluation measures should reflect the actual decision, not just overall accuracy.
   - The lesson also highlights how label quality and decision thresholds affect results when predictions are used to support real decisions.
3. [Clustering](machine-learning/unsupervised-learning/clustering.md)
   **Points to remember:**
   - Clustering proposes groups; it does not reveal objectively true categories by itself.
   - This lesson compares centroid, medoid, hierarchical, density-based, mean-shift, mixture, and spectral methods, including their shape assumptions and noise handling.
   - Scaling and distance choices can change the answer substantially.
   - Treat a cluster result as a hypothesis to validate with domain knowledge, stability checks, and a useful downstream purpose.
   - Consider whether discovered groups remain similar under reasonable changes to data preparation, sample selection, and algorithm settings before presenting them as meaningful segments.
4. [Dimensionality reduction](machine-learning/unsupervised-learning/dimensionality-reduction.md)
   **Points to remember:**
   - Reducing dimensions can compress features, suppress redundancy, or create a visual map, but those are distinct objectives.
   - This lesson separates feature extraction methods such as PCA and SVD from nonlinear manifold methods such as t-SNE and UMAP.
   - A two-dimensional plot can make structure easier to inspect while distorting global distances.
   - Preserve the original data and check whether the reduced representation retains what the task needs.
   - The right projection depends on which information must be kept, so inspect reconstruction or downstream performance instead of trusting a plot alone.
5. [Association rules](machine-learning/unsupervised-learning/association-rules.md)
   **Points to remember:**
   - Association rules summarize items that tend to appear together; they describe co-occurrence, not cause and effect.
   - This lesson explains itemsets and the support, confidence, and lift measures behind Apriori, FP-Growth, and Eclat.
   - Rare items and huge candidate sets can make results misleading or expensive.
   - Set useful thresholds, compare against meaningful baselines, and validate any proposed action separately.
   - A frequent pattern may reflect popularity or shared context, so use experiments or other causal evidence before changing recommendations, inventory, or policy.
   - Account for how frequently popular items occur when prioritizing candidate rules.
6. [Density estimation](machine-learning/unsupervised-learning/density-estimation.md)
   **Points to remember:**
   - Density estimation asks where observations are concentrated, rather than assigning each point a class.
   - This lesson contrasts Gaussian mixture models with kernel density and Parzen-window estimators.
   - The choice of component count or bandwidth controls smoothness and can dominate the result.
   - Density estimates are useful for exploration and probabilistic modeling, but should be checked for boundary effects and behavior in sparse regions.
   - Compare estimates on held-out observations where possible, and remember that apparent low density may indicate limited data rather than a truly unlikely event.
7. [Anomaly detection](machine-learning/unsupervised-learning/anomaly-detection.md)
   **Points to remember:**
   - An anomaly score identifies observations that differ under a model's assumptions; it does not prove that they are errors or threats.
   - This lesson covers Isolation Forest, One-Class SVM, Local Outlier Factor, Elliptic Envelope, and autoencoders.
   - Normal data may contain multiple patterns, and rare legitimate cases can look unusual.
   - Review flagged examples and tune thresholds using the consequences of missed and false alarms.
   - Monitor alert volume and changes in the data, and give reviewers enough context to distinguish data problems from novel but valid cases.
8. [Semi-supervised learning](machine-learning/semi-supervised-learning/semi-supervised-learning.md)
   **Points to remember:**
   - Semi-supervised methods use a limited labeled set together with a larger unlabeled set, but unlabeled data helps only when its structure is relevant to the target task.
   - This lesson introduces pseudo-labeling, self-training, graph propagation, co-training, semi-supervised SVMs, and consistency methods such as Mean Teacher and FixMatch.
   - Monitor confirmation bias: early mistakes can become training targets and reinforce themselves.
   - Keep a trusted labeled validation sample separate from training so apparent gains can be distinguished from self-reinforcing pseudo-label accuracy.
   - Set confidence thresholds carefully and review pseudo-label coverage across every class.
9. [Self-supervised learning](machine-learning/self-supervised-learning/self-supervised-learning.md)
   **Points to remember:**
   - Self-supervised learning creates a training signal from the input itself, allowing models to learn reusable representations before a task-specific label set is available.
   - This lesson compares contrastive learning, masked prediction, autoregressive prediction, and representation learning through autoencoders.
   - Pretraining quality does not guarantee downstream usefulness.
   - Evaluate on the target task and check data provenance, leakage, and transfer limitations.
   - The chosen pretext task shapes what is learned, so confirm the representation preserves details that the eventual application depends on.
   - Check transfer quality across groups, not only average benchmark scores.
10. [Value-based reinforcement learning](machine-learning/reinforcement-learning/value-based.md)
   **Points to remember:**
   - Value-based reinforcement learning estimates how useful actions or states are, then selects actions using those estimates.
   - This lesson relates Q-Learning and SARSA to deep Q-networks, Double DQN, and Dueling DQN.
   - Exploration, delayed rewards, and changing data make evaluation difficult.
   - Distinguish an estimated value from a guarantee, and test learned policies in safe, representative environments before deployment.
   - Track performance across varied starting conditions and keep exploration away from people or systems that could be harmed by an untested action.
   - Document reset conditions, state observations, and reward definitions for reproducibility.
11. [Policy-based reinforcement learning](machine-learning/reinforcement-learning/policy-based.md)
   **Points to remember:**
   - Policy-based learning directly adjusts a rule for choosing actions, which can suit continuous or stochastic decisions.
   - This lesson explains policy gradients, REINFORCE, and TRPO, with attention to sampled returns and constrained updates.
   - Estimates can be noisy and training can be sensitive to reward design.
   - Use repeated seeds, monitor behavior as well as reward, and avoid interpreting a high training score as proof of safe performance.
   - Report the evaluation conditions and uncertainty so differences between algorithms are not mistaken for reliable gains.
12. [Actor-Critic methods](machine-learning/reinforcement-learning/actor-critic.md)
   **Points to remember:**
   - Actor-Critic methods pair an actor that chooses actions with a critic that estimates their value, combining direct policy learning with feedback about outcomes.
   - This lesson compares A2C and A3C with continuous-control methods DDPG, TD3, and SAC.
   - Each balances bias, variance, exploration, and stability differently.
   - Results depend on environment details and tuning, so report the setup and evaluate across multiple runs.
   - When moving from simulation to use, test model assumptions and failure cases rather than assuming simulated reward transfers directly.
   - Include seeds, environment versions, and uncertainty in comparisons.
13. [Modern reinforcement learning](machine-learning/reinforcement-learning/modern-rl.md)
   **Points to remember:**
   - Modern RL includes practical policy optimization and preference-based training, but the labels cover different settings and objectives.
   - This lesson distinguishes PPO's clipped policy updates from RLHF, RLAIF, and preference optimization methods that use human or AI feedback.
   - Feedback can be incomplete or inconsistent, and optimizing a proxy can produce unintended behavior.
   - Keep evaluation independent of the feedback signal used to train the system.
   - Document how preferences were collected and compare outputs against separate quality, reliability, and safety checks.
   - Preference data and reward models should be checked for systematic blind spots.
14. [Autoregressive models](machine-learning/generative-machine-learning/autoregressive-models.md)
   **Points to remember:**
   - An autoregressive model generates a sequence one element at a time by conditioning on what came before.
   - This lesson connects next-token prediction and GPT-style transformers with image-sequence models such as PixelCNN.
   - Sequential generation is flexible but can be slow and errors can compound.
   - Understand the training objective, context window, and sampling settings before judging the coherence or factuality of outputs.
   - Generation settings affect diversity and repetition, not whether factual claims are supported by evidence.
   - Compare examples across decoding settings and verify outputs against reliable sources.
15. [Autoencoders](machine-learning/generative-machine-learning/autoencoders.md)
   **Points to remember:**
   - An autoencoder learns to compress an input and reconstruct it; a variational autoencoder adds a probabilistic latent space that supports sampling.
   - This lesson contrasts ordinary autoencoders, VAEs, and beta-VAEs, including their loss tradeoffs and uses.
   - A low reconstruction error alone does not prove useful generation or meaningful factors.
   - Check sample quality, latent behavior, and whether the representation serves the downstream purpose.
   - Inspect failure examples as well as average metrics, since a compressed code can discard rare but important features.
   - Test latent variables for stability rather than assigning meaning by inspection alone.
16. [Generative adversarial networks](machine-learning/generative-machine-learning/gans.md)
   **Points to remember:**
   - A GAN trains a generator against a discriminator, creating a competitive learning process that can produce sharp samples but can also be unstable.
   - This lesson traces vanilla GANs, DCGANs, conditional GANs, CycleGAN, and StyleGAN.
   - Training losses are not reliable quality measures by themselves, and mode collapse can hide missing varieties.
   - Assess diversity, fidelity, and data coverage with suitable tests and human review.
   - Include checks for memorized examples and lookalikes before sharing generated outputs beyond a controlled evaluation.
   - Label synthetic content where viewers could otherwise mistake it for authentic media.
17. [Diffusion models](machine-learning/generative-machine-learning/diffusion-models.md)
   **Points to remember:**
   - Diffusion models learn to reverse a gradual corruption process, commonly generating by repeatedly denoising a noisy sample.
   - This lesson explains DDPMs, latent diffusion, and how systems such as Stable Diffusion use compressed representations.
   - Iterative sampling has a compute cost, and prompt conditioning does not guarantee control or correctness.
   - Keep training data, safety, and image provenance in scope when evaluating generated media.
   - Compare both output quality and sampling cost under the intended settings rather than relying on curated examples.
   - Check for stereotypes and unsafe depictions before releasing outputs.
18. [Flow-based models](machine-learning/generative-machine-learning/flow-based-models.md)
   **Points to remember:**
   - Normalizing flows transform a simple probability distribution through invertible steps, making likelihood calculations tractable under specific conditions.
   - This lesson explains the change-of-variables idea and its relationship to continuous normalizing flows and Neural ODEs.
   - Invertibility and computational constraints limit architecture choices.
   - Compare likelihood with sample usefulness; neither alone establishes that a model captures every important property of real data.
   - Consider how numerical integration and dimensionality affect both runtime and the reliability of reported likelihood estimates.
   - Test sample diversity and robustness to shifts as well as likelihood.
19. [Bagging](machine-learning/ensemble-learning/bagging.md)
   **Points to remember:**
   - Bagging trains models on resampled versions of the data and aggregates their predictions, usually reducing instability in high-variance learners.
   - This lesson covers bootstrap aggregation, bagged trees, and Random Forests.
   - Diversity among component models matters, and averaging cannot remove systematic bias shared by all members.
   - Use held-out evaluation and consider inference cost, interpretability, and data leakage when constructing the ensemble.
   - Check that resampling respects groups or time boundaries so related examples do not appear on both sides of an evaluation split.
20. [Boosting](machine-learning/ensemble-learning/boosting.md)
   **Points to remember:**
   - Boosting builds a sequence of models that focuses progressively on remaining errors, often creating strong predictors from simple learners.
   - This lesson compares AdaBoost and gradient-boosted trees, including XGBoost, LightGBM, and CatBoost.
   - These methods can fit complex patterns but still overfit, especially under careless tuning or leakage.
   - Compare against a baseline, use validation data, and investigate feature handling and explanations for the application.
   - The implementation's defaults and categorical handling can differ, so document choices and validate the selected settings on representative data.
21. [Stacking](machine-learning/ensemble-learning/stacking.md)
   **Points to remember:**
   - Stacking trains a second-level model on the predictions of first-level models, so it can combine complementary strengths rather than merely count votes.
   - This lesson explains stacked generalization and why out-of-fold predictions are essential for training the meta-model without leakage.
   - Extra complexity may not improve a strong baseline.
   - Keep evaluation data isolated and check whether the ensemble gain survives independent testing.
   - Maintain identical fold boundaries and preprocessing rules across base learners so the meta-model sees predictions produced under realistic conditions.
   - Justify the extra validation complexity with repeatable improvements on the target metric.
22. [Voting](machine-learning/ensemble-learning/voting.md)
   **Points to remember:**
   - Voting combines model outputs directly: hard voting counts predicted labels, while soft voting combines class probabilities.
   - This lesson explains when those rules are meaningful and why probability calibration, compatible class labels, and model diversity matter.
   - A majority is not automatically reliable if models share the same errors.
   - Compare the ensemble with each component using metrics that reflect the cost of the final decisions.
   - Select weights and thresholds on validation data, then report the untouched test result only after the design is fixed.

## Notes

These families overlap: for example, a neural network can be supervised,
self-supervised, generative, or part of an ensemble. Names identify common
approaches, not a guarantee of performance. Choose a method from the task,
available feedback, data, and evaluation plan; always test it on examples that
were not used to fit or select the model.

---
title: "Machine Learning: A Field Guide"
slug: "ai-intro"
summary: "A navigable guide to machine-learning paradigms, their model families, and the questions each family can answer."
tags:
  - artificial intelligence
  - machine learning
  - learning paradigms
references:
  - label: "Scikit-learn: Machine learning maps"
    url: "https://scikit-learn.org/stable/machine_learning_map.html"
  - label: "Google: Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
