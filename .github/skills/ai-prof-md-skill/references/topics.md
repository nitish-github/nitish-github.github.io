```
MACHINE LEARNING
│
├── 1. SUPERVISED LEARNING
│   │
│   │   Data has:
│   │   Input (X) + Known Target (Y)
│   │
│   ├── A. REGRESSION
│   │   │   Predict a continuous numerical value
│   │   │
│   │   ├── Linear Regression
│   │   ├── Multiple Linear Regression
│   │   ├── Polynomial Regression
│   │   ├── Ridge Regression
│   │   ├── Lasso Regression
│   │   ├── Elastic Net
│   │   ├── Bayesian Regression
│   │   │
│   │   ├── Decision Tree Regression
│   │   ├── Random Forest Regression
│   │   │
│   │   ├── Gradient Boosting Regression
│   │   ├── XGBoost
│   │   ├── LightGBM
│   │   └── CatBoost
│   │
│   └── B. CLASSIFICATION
│       │   Predict a category/class
│       │
│       ├── Linear Models
│       │   ├── Logistic Regression
│       │   └── Linear Discriminant Analysis (LDA)
│       │
│       ├── Distance-Based
│       │   └── K-Nearest Neighbors (KNN)
│       │
│       ├── Tree-Based
│       │   ├── Decision Tree
│       │   ├── Random Forest
│       │   ├── Extra Trees
│       │   └── Gradient Boosted Trees
│       │
│       ├── Boosting
│       │   ├── AdaBoost
│       │   ├── XGBoost
│       │   ├── LightGBM
│       │   └── CatBoost
│       │
│       ├── Probabilistic
│       │   ├── Naive Bayes
│       │   └── Bayesian Networks
│       │
│       ├── Margin-Based
│       │   └── Support Vector Machine (SVM)
│       │
│       └── Neural Networks
│           ├── MLP
│           ├── CNN
│           ├── RNN
│           └── Transformers
│
│
├── 2. UNSUPERVISED LEARNING
│   │
│   │   Data has:
│   │   Input (X), but NO known target (Y)
│   │
│   ├── A. CLUSTERING
│   │   │   Find groups in data
│   │   │
│   │   ├── K-Means
│   │   ├── K-Medoids
│   │   ├── Hierarchical Clustering
│   │   │   ├── Agglomerative
│   │   │   └── Divisive
│   │   ├── DBSCAN
│   │   ├── HDBSCAN
│   │   ├── Mean Shift
│   │   ├── Gaussian Mixture Models (GMM)
│   │   └── Spectral Clustering
│   │
│   ├── B. DIMENSIONALITY REDUCTION
│   │   │   Reduce number of features
│   │   │
│   │   ├── Feature Extraction
│   │   │   ├── PCA
│   │   │   ├── Kernel PCA
│   │   │   ├── ICA
│   │   │   ├── NMF
│   │   │   └── SVD
│   │   │
│   │   └── Manifold Learning
│   │       ├── t-SNE
│   │       ├── UMAP
│   │       └── Isomap
│   │
│   ├── C. ASSOCIATION RULE LEARNING
│   │   │   Find relationships between items
│   │   │
│   │   ├── Apriori
│   │   ├── FP-Growth
│   │   └── Eclat
│   │
│   ├── D. DENSITY ESTIMATION
│   │
│   │   ├── Gaussian Mixture Model
│   │   ├── Kernel Density Estimation
│   │   └── Parzen Window
│   │
│   └── E. ANOMALY / OUTLIER DETECTION
│       │
│       ├── Isolation Forest
│       ├── One-Class SVM
│       ├── Local Outlier Factor (LOF)
│       ├── Elliptic Envelope
│       └── Autoencoders
│
│
├── 3. SEMI-SUPERVISED LEARNING
│   │
│   │   Small amount of labeled data
│   │   + Large amount of unlabeled data
│   │
│   ├── Self-Training
│   ├── Pseudo-Labeling
│   ├── Label Propagation
│   ├── Label Spreading
│   │
│   ├── Semi-Supervised SVM
│   ├── Co-Training
│   │
│   └── Modern Deep Learning
│       ├── Consistency Regularization
│       ├── Mean Teacher
│       └── FixMatch
│
│
├── 4. SELF-SUPERVISED LEARNING
│   │
│   │   Labels are generated from the data itself
│   │
│   ├── Contrastive Learning
│   │   ├── SimCLR
│   │   ├── MoCo
│   │   └── BYOL
│   │
│   ├── Masked Prediction
│   │   ├── BERT
│   │   ├── MAE
│   │   └── Masked Language Modeling
│   │
│   ├── Autoregressive Learning
│   │   ├── GPT
│   │   └── Next Token Prediction
│   │
│   └── Representation Learning
│       ├── Autoencoders
│       ├── Variational Autoencoders
│       └── Contrastive Representation Learning
│
│
├── 5. REINFORCEMENT LEARNING
│   │
│   │   Agent learns by interacting with an environment
│   │
│   ├── VALUE-BASED
│   │   │
│   │   ├── Q-Learning
│   │   ├── SARSA
│   │   ├── DQN
│   │   ├── Double DQN
│   │   └── Dueling DQN
│   │
│   ├── POLICY-BASED
│   │   │
│   │   ├── Policy Gradient
│   │   ├── REINFORCE
│   │   └── TRPO
│   │
│   ├── ACTOR-CRITIC
│   │   │
│   │   ├── A2C
│   │   ├── A3C
│   │   ├── DDPG
│   │   ├── TD3
│   │   └── SAC
│   │
│   └── MODERN RL
│       ├── PPO
│       ├── RLHF
│       ├── RLAIF
│       └── Preference Optimization
│
│
├── 6. GENERATIVE MACHINE LEARNING
│   │
│   │   Learn the distribution of data
│   │   and generate new samples
│   │
│   ├── AUTOREGRESSIVE MODELS
│   │   ├── GPT
│   │   ├── PixelCNN
│   │   └── Transformer Generative Models
│   │
│   ├── AUTOENCODERS
│   │   ├── Autoencoder
│   │   ├── Variational Autoencoder (VAE)
│   │   └── β-VAE
│   │
│   ├── GANs
│   │   ├── Vanilla GAN
│   │   ├── DCGAN
│   │   ├── Conditional GAN
│   │   ├── CycleGAN
│   │   └── StyleGAN
│   │
│   ├── DIFFUSION MODELS
│   │   ├── DDPM
│   │   ├── Stable Diffusion
│   │   └── Latent Diffusion
│   │
│   └── FLOW-BASED MODELS
│       ├── Normalizing Flows
│       └── Neural ODEs
│
│
└── 7. ENSEMBLE LEARNING
    │
    │   Combine multiple models
    │
    ├── BAGGING
    │   ├── Bagged Trees
    │   └── Random Forest
    │
    ├── BOOSTING
    │   ├── AdaBoost
    │   ├── Gradient Boosting
    │   ├── XGBoost
    │   ├── LightGBM
    │   └── CatBoost
    │
    ├── STACKING
    │   └── Stacked Generalization
    │
    └── VOTING
        ├── Hard Voting
        └── Soft Voting
```