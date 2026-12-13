# 06 — Topic atlas: every topic on the Map of AI (late 2026)

Research date: 2026-11-30. Builds on [01](01-landscape-and-research-areas.md) (field taxonomies, what's hot), [02](02-roles-and-evolution.md) (jobs, history) and [03](03-map-structure-draft.md) (coverage requirements). Machine-readable twin: [data/topics.draft.json](data/topics.draft.json); both files are generated from the same data, so they match exactly.

**Size:** 14 regions, 160 topics (each a map icon), 1049 sub-terms, 483 connections. 77 topics are flagged *hot* (for the Hot layer).

## How to read this

- **Region** = a rounded-rectangle tile on the map. **Topic** = one illustrated icon. **Sub-terms** = smaller words listed on the topic's card (not their own icon), so practitioner vocabulary always has a home; see the term index at the end.
- **Connections** read as a sentence: *Transformer* **powers** *Large Language Models*. Most topics have at least one link into another region, so related things can sit near the shared edge (clustering rule in 03).
- **Stage** maps each region onto the user's pipeline: foundations → research (creating the model) → shaping → engineering → agentic → applied, with perception, reasoning, embodied, safety and infrastructure alongside.
- `yearBorn` is the approximate year the idea became recognisable (first key paper or system), useful for the timeline; treat it as ±a few years for broad fields.

## Regions

| # | Region | Stage | Topics | What it holds |
|---|---|---|---|---|
| 1 | **Machine Learning Foundations** (`foundations`) | foundations | 14 | The maths and core ideas every learning machine is built on: data, loss, gradients, generalisation and classic algorithms. |
| 2 | **Classical & Symbolic AI** (`classical`) | foundations | 9 | AI before deep learning: search, logic, rules, planning and solvers. Still used inside modern systems. |
| 3 | **Model Architectures** (`architectures`) | research | 10 | The shapes of neural networks (CNNs, RNNs, Transformers, MoE, SSMs) and the ideas inside them like attention and embeddings. |
| 4 | **Data, Pretraining & Scale** (`pretraining`) | research | 8 | Creating a model: gathering data, turning it into tokens, training a huge base model and the laws of scale. |
| 5 | **Post-training & Evaluation** (`shaping`) | shaping | 13 | Turning a raw base model into a helpful assistant (fine-tuning, RLHF, DPO, prompting) and measuring how good it is. |
| 6 | **AI Engineering & Production** (`engineering`) | engineering | 14 | Running models for real users: inference, serving, APIs, cost, RAG, context engineering, monitoring and guardrails. |
| 7 | **Agents** (`agents`) | agentic | 13 | Models that act: calling tools inside a harness, remembering, planning, coordinating with other agents and using computers. |
| 8 | **Perception & Language Understanding** (`perception`) | perception | 12 | How AI sees, hears and reads: vision, speech, documents, classic NLP and multimodal models. |
| 9 | **Generative Media & World Models** (`generation`) | perception | 8 | How AI makes images, video, 3D, music and whole interactive worlds. |
| 10 | **Reasoning & Reinforcement Learning** (`reasoning`) | reasoning | 8 | Learning by trial and reward, searching ahead, playing games and thinking longer before answering. |
| 11 | **Robotics & Embodied AI** (`robotics`) | embodied | 9 | AI with a body: arms, legs, cars and humanoids that sense and act in the physical world. |
| 12 | **Safety, Security & Society** (`safety`) | safety | 13 | Making AI do what we intend, understanding its insides, defending it from attack, and the rules and ethics around it. |
| 13 | **Infrastructure & Compute** (`infrastructure`) | infrastructure | 12 | The machinery: chips, data centres, power, networking, distributed training, frameworks and the open-weight ecosystem. |
| 14 | **Applied AI** (`applied`) | applied | 17 | Where AI meets the world: science, health, code, education, finance, law, creative work and business. |

**Suggested neighbours (for tile placement):** Foundations ↔ Classical ↔ Reasoning; Foundations ↔ Architectures ↔ Pretraining ↔ Shaping ↔ Engineering ↔ Agents ↔ Applied (the model-to-product pipeline); Perception ↔ Generation ↔ Robotics (world models, VLAs); Infrastructure under Pretraining and Engineering; Safety bordering Shaping, Agents and Applied.

## Machine Learning Foundations

*Stage: foundations.* The maths and core ideas every learning machine is built on: data, loss, gradients, generalisation and classic algorithms.

### Linear Algebra  `linear-algebra`
The maths of lists and grids of numbers; every neural network is mostly matrix multiplication. *(since ~1850)*  
**Sub-terms:** vector, matrix, tensor, dot product, matrix multiplication, dimensions  
**Connections:** is the language of → Neural Networks; is computed fast on → GPUs; describes → Embeddings  
**Icon idea:** a grid of number tiles being multiplied by an arrow of tiles  
**Sources:** [1]

### Probability & Statistics  `probability-statistics`
The maths of uncertainty and data; models output probabilities and learn from samples. *(since ~1700)*  
**Sub-terms:** probability distribution, Bayes' theorem, mean and variance, sampling, likelihood, uncertainty  
**Connections:** underpins → Probabilistic & Bayesian Models; explains → Sampling & Decoding; keeps honest → Evals  
**Linked from:** Sampling & Decoding  
**Icon idea:** a pair of dice beside a bell curve  
**Sources:** [2]

### Information Theory  `information-theory`
Measuring information in bits; gives AI its most common training loss, cross-entropy. *(since ~1948)*  
**Sub-terms:** entropy, cross-entropy, KL divergence, bits, compression, perplexity  
**Connections:** supplies the loss for → Pretraining; defines targets for → Optimisation & Gradient Descent; measures → Tokens & Tokenisation  
**Icon idea:** a stream of 0s and 1s flowing through a funnel  
**Sources:** [3]

### Optimisation & Gradient Descent  `optimisation`
How models learn: repeatedly nudging their numbers downhill to make the error smaller. *(since ~1847 · **hot**)*  
**Sub-terms:** loss function, gradient, gradient descent, SGD, Adam, Muon, learning rate, hyperparameters, batch size, weight decay  
**Connections:** uses gradients from → Backpropagation; trains → Neural Networks; is scaled up by → Distributed Training  
**Linked from:** Backpropagation, Evolutionary Computation, Information Theory  
**Icon idea:** a ball rolling down a hilly valley towards the lowest point  
**Sources:** [4] [5]

### Learning Theory & Generalisation  `learning-theory`
Why a model that learned from examples also works on new ones, and when it fails. *(since ~1984)*  
**Sub-terms:** generalisation, overfitting, underfitting, bias-variance trade-off, regularisation, PAC learning, double descent, grokking, memorisation  
**Connections:** explains → Supervised Learning; is extended by → Scaling Laws; warns about → Benchmarks & Leaderboards  
**Icon idea:** a curve threading neatly through dots versus a wiggly curve hitting every dot  
**Sources:** [6] [7]

### Supervised Learning  `supervised-learning`
Learning from labelled examples: show many photos tagged 'cat' and the model learns cats. *(since ~1950)*  
**Sub-terms:** labels, classification, regression, training set, test set, validation set, cross-validation, accuracy  
**Connections:** depends on → Data Labelling & Human Data; is done by → Classic ML Algorithms; powered → Computer Vision  
**Linked from:** Data Labelling & Human Data, Imitation Learning, Learning Theory & Generalisation  
**Icon idea:** a conveyor belt of photos each with a name tag  
**Sources:** [8]

### Unsupervised Learning  `unsupervised-learning`
Finding structure in data with no labels, such as grouping similar customers. *(since ~1950)*  
**Sub-terms:** clustering, k-means, dimensionality reduction, PCA, t-SNE, anomaly detection  
**Connections:** includes → Classic ML Algorithms; visualises → Embeddings; helps → Recommender Systems  
**Icon idea:** scattered dots sorting themselves into coloured clusters  
**Sources:** [9]

### Self-supervised Learning  `self-supervised-learning`
Learning by hiding part of the data and predicting it; how today's big models learn from raw text and images. *(since ~2018 · **hot**)*  
**Sub-terms:** next-token prediction, masked modelling, contrastive learning, pretext task, representation learning  
**Connections:** is the recipe of → Pretraining; trains → Multimodal Models; trains → Vision Transformers & Vision Foundation Models  
**Linked from:** Vision Transformers & Vision Foundation Models  
**Icon idea:** a sentence with one word covered by a sticky note and a question mark  
**Sources:** [10] [11]

### Neural Networks  `neural-network`
Layers of simple number-crunching units, loosely inspired by brain cells, that learn by adjusting weights. *(since ~1943)*  
**Sub-terms:** artificial neuron, perceptron, weights, parameters, bias, layers, activation function, ReLU, MLP, deep learning, dropout, normalisation  
**Connections:** is trained by → Backpropagation; is the parent of → Transformer; runs on → GPUs  
**Linked from:** Deep Reinforcement Learning, History & Philosophy of AI, Linear Algebra, Optimisation & Gradient Descent  
**Icon idea:** three columns of circles joined by many lines  
**Sources:** [12]

### Backpropagation  `backpropagation`
The method that works out how much each weight caused the error, so all can be fixed at once. *(since ~1986)*  
**Sub-terms:** chain rule, gradients, forward pass, backward pass, vanishing gradients, automatic differentiation  
**Connections:** is automated by → Deep Learning Frameworks; feeds → Optimisation & Gradient Descent  
**Linked from:** Deep Learning Frameworks, Neural Networks, Optimisation & Gradient Descent  
**Icon idea:** arrows flowing forward through a network, red arrows flowing back  
**Sources:** [13]

### Classic ML Algorithms  `classic-ml`
Pre-deep-learning workhorses like decision trees and SVMs; still best for many table-of-numbers problems. *(since ~1960)*  
**Sub-terms:** linear regression, logistic regression, decision tree, random forest, gradient boosting, XGBoost, support vector machine, kernel methods, k-nearest neighbours, naive Bayes, time-series forecasting, feature engineering  
**Connections:** powers → AI in Finance; powers → Recommender Systems; is deployed with → MLOps & LLMOps  
**Linked from:** AI in Finance, MLOps & LLMOps, Recommender Systems, Supervised Learning, Unsupervised Learning  
**Icon idea:** a branching decision tree beside a line splitting two groups of dots  
**Sources:** [14]

### Probabilistic & Bayesian Models  `probabilistic-models`
Models that reason with explicit probabilities and update beliefs as new evidence arrives. *(since ~1985)*  
**Sub-terms:** Bayesian networks, graphical models, hidden Markov models, MCMC, variational inference, Gaussian processes, uncertainty quantification  
**Connections:** once powered → Speech & Audio Recognition; inspired → Diffusion Models; shapes → Autoencoders & VAEs  
**Linked from:** Causal Inference, Probability & Statistics, Speech & Audio Recognition  
**Icon idea:** a small web of circles with probability bars attached  
**Sources:** [15]

### Transfer, Few-shot & Continual Learning  `transfer-learning`
Reusing what a model learned on one task for another, and learning new things without forgetting old ones. *(since ~1995)*  
**Sub-terms:** transfer learning, pretrain-then-fine-tune, meta-learning, few-shot learning, continual learning, catastrophic forgetting, domain adaptation  
**Connections:** is applied by → Fine-tuning; makes possible → Pretraining  
**Linked from:** Fine-tuning  
**Icon idea:** a backpack of skills carried from one door to another  
**Sources:** [16]

### Causal Inference  `causality`
Telling cause from correlation, so a model knows what would happen if we changed something. *(since ~2000)*  
**Sub-terms:** cause vs correlation, causal graphs, interventions, counterfactuals, confounders  
**Connections:** extends → Probabilistic & Bayesian Models; informs → Clinical & Health AI; helps diagnose → Fairness & Bias  
**Icon idea:** two dominoes, one tipping the other, with an arrow between them  
**Sources:** [17]

## Classical & Symbolic AI

*Stage: foundations.* AI before deep learning: search, logic, rules, planning and solvers. Still used inside modern systems.

### History & Philosophy of AI  `ai-history-philosophy`
Where AI came from and what 'intelligence' means: Turing, Dartmouth, AI winters and the big debates. *(since ~1950)*  
**Sub-terms:** Turing test, Dartmouth workshop (1956), AI winters, symbolic vs connectionist, Chinese room, machine consciousness, model welfare, bitter lesson  
**Connections:** frames → AGI, Superintelligence & Catastrophic Risk; tells the story of → Expert Systems; recounts the rise of → Neural Networks  
**Linked from:** AGI, Superintelligence & Catastrophic Risk, Expert Systems, Game-playing AI  
**Icon idea:** a 1950s teletype terminal with a question on its paper roll  
**Sources:** [18] [19]

### Search & Pathfinding  `search-algorithms`
Finding a route through a huge space of options, like a sat-nav or a chess program looking ahead. *(since ~1968)*  
**Sub-terms:** breadth-first search, depth-first search, A* search, heuristics, minimax, alpha-beta pruning, state space  
**Connections:** evolved into → Monte Carlo Tree Search; powered → Game-playing AI; is used by → Planning & Scheduling  
**Linked from:** Monte Carlo Tree Search, Navigation & Mapping (SLAM), Planning & Scheduling  
**Icon idea:** a maze with one glowing shortest path  
**Sources:** [20]

### Logic & Knowledge Representation  `logic-knowledge`
Writing facts and rules in a precise language so a computer can reason with them. *(since ~1959)*  
**Sub-terms:** propositional logic, first-order logic, ontologies, knowledge graphs, semantic web, common-sense reasoning, Prolog, neurosymbolic AI  
**Connections:** is the core of → Expert Systems; feeds knowledge graphs to → Retrieval-Augmented Generation (RAG); is checked by → Theorem Proving & Formal Verification  
**Linked from:** Theorem Proving & Formal Verification  
**Icon idea:** a notebook of IF / THEN statements joined into a tree  
**Sources:** [21]

### Expert Systems  `expert-systems`
1970s-80s programs that captured a human expert's rules to give advice, such as diagnosing infections. *(since ~1972)*  
**Sub-terms:** if-then rules, inference engine, knowledge base, MYCIN, knowledge engineering  
**Connections:** ended in a winter recorded by → History & Philosophy of AI; pioneered → Clinical & Health AI  
**Linked from:** History & Philosophy of AI, Logic & Knowledge Representation  
**Icon idea:** a beige 1980s computer showing a rule list and a doctor's stethoscope  
**Sources:** [22]

### Planning & Scheduling  `automated-planning`
Working out a sequence of actions to reach a goal, like loading a factory or a Mars rover's day. *(since ~1971)*  
**Sub-terms:** STRIPS, PDDL, scheduling, plan search, hierarchical planning  
**Connections:** is the ancestor of → Planning & Task Decomposition; directs → Robotics Basics; relies on → Search & Pathfinding  
**Linked from:** Constraint Satisfaction & Optimisation Solvers, Planning & Task Decomposition, Robotics Basics, Search & Pathfinding  
**Icon idea:** a to-do checklist with arrows ordering the steps towards a flag  
**Sources:** [23]

### Constraint Satisfaction & Optimisation Solvers  `constraint-solving`
Programs that find answers satisfying many rules at once, from timetables to chip layouts. *(since ~1960)*  
**Sub-terms:** SAT solvers, constraint satisfaction, integer programming, combinatorial optimisation, operations research  
**Connections:** supports → Theorem Proving & Formal Verification; solves → Planning & Scheduling; helps design chips for → Chips & Semiconductor Supply Chain  
**Icon idea:** a sudoku grid being filled in automatically  
**Sources:** [24]

### Theorem Proving & Formal Verification  `theorem-proving`
Computers that check, or find, mathematical proofs step by step with no room for error. *(since ~1956 · **hot**)*  
**Sub-terms:** proof assistant, Lean, Coq / Rocq, Isabelle, formal verification, automated theorem prover  
**Connections:** checks the proofs of → AI for Maths; provides rewards for → RL with Verifiable Rewards (RLVR); builds on → Logic & Knowledge Representation  
**Linked from:** AI for Maths, Constraint Satisfaction & Optimisation Solvers, Logic & Knowledge Representation  
**Icon idea:** a proof written on a chalkboard with green ticks beside every line  
**Sources:** [25] [26]

### Evolutionary Computation  `evolutionary-computation`
Solving problems by breeding and mutating candidate solutions, the way natural selection works. *(since ~1975)*  
**Sub-terms:** genetic algorithms, mutation and crossover, fitness function, swarm intelligence, artificial life, neuroevolution  
**Connections:** drives search in → AI for Maths; is an alternative to → Optimisation & Gradient Descent  
**Linked from:** AI for Maths  
**Icon idea:** a family tree of little shapes, the fittest highlighted  
**Sources:** [27]

### Game Theory & Mechanism Design  `game-theory`
The maths of strategic decisions between several players, used for auctions, negotiation and multi-agent AI. *(since ~1944)*  
**Sub-terms:** Nash equilibrium, zero-sum games, mechanism design, auctions, cooperative games  
**Connections:** models → Multi-agent Systems; underpins poker bots in → Game-playing AI; describes the contest in → GANs (Generative Adversarial Networks)  
**Linked from:** GANs (Generative Adversarial Networks), Multi-agent Systems  
**Icon idea:** a 2x2 grid of payoffs between two chess pawns facing each other  
**Sources:** [28]

## Model Architectures

*Stage: research.* The shapes of neural networks (CNNs, RNNs, Transformers, MoE, SSMs) and the ideas inside them like attention and embeddings.

### Convolutional Neural Networks (CNNs)  `cnn`
Networks that slide small pattern detectors across an image; the engine of the 2012 vision revolution. *(since ~1989)*  
**Sub-terms:** convolution, filters / kernels, pooling, feature maps, LeNet, AlexNet, ResNet, residual connections, U-Net  
**Connections:** powers → Computer Vision; was unlocked by → GPUs; provides the U-Net for → Diffusion Models  
**Linked from:** Computer Vision  
**Icon idea:** a small square magnifier sliding across a photo grid  
**Sources:** [29] [30]

### RNNs & LSTMs  `rnn-lstm`
Networks that read a sequence one step at a time, carrying a memory forward; the pre-Transformer language engine. *(since ~1997)*  
**Sub-terms:** recurrence, hidden state, LSTM, GRU, sequence-to-sequence, vanishing gradients  
**Connections:** was replaced by → Transformer; powered → Machine Translation; returns as → State-Space Models & Linear Attention  
**Linked from:** Machine Translation, State-Space Models & Linear Attention  
**Icon idea:** a chain of boxes passing a glowing note from one to the next  
**Sources:** [31]

### Attention  `attention`
A way for each word to look at every other word and decide which ones matter most to it. *(since ~2014)*  
**Sub-terms:** self-attention, query / key / value, attention heads, multi-head attention, cross-attention, attention weights, FlashAttention, grouped-query attention, sparse attention  
**Connections:** is the heart of → Transformer; creates the need for → KV Cache & Prompt Caching; is studied by → Interpretability  
**Linked from:** GPU Kernels & Compilers, Interpretability, KV Cache & Prompt Caching  
**Icon idea:** word tiles with curved lines of different thickness joining them  
**Sources:** [32] [33]

### Transformer  `transformer`
The 2017 architecture behind nearly every modern AI model: stacked attention plus simple feed-forward layers. *(since ~2017 · **hot**)*  
**Sub-terms:** encoder, decoder, decoder-only (GPT-style), encoder-only (BERT-style), positional encoding, RoPE, layer norm, feed-forward layer, residual stream  
**Connections:** powers → Large Language Models (LLMs); is trained on → GPUs; was adapted into → Vision Transformers & Vision Foundation Models  
**Linked from:** Attention, Embeddings, Large Language Models (LLMs), Machine Translation, Mixture of Experts (MoE), Neural Networks, Protein Structure & Design, RNNs & LSTMs, Speech & Audio Recognition, State-Space Models & Linear Attention, Vision Transformers & Vision Foundation Models  
**Icon idea:** a tall stack of identical blocks with word tiles entering the bottom  
**Sources:** [33]

### Mixture of Experts (MoE)  `mixture-of-experts`
A model split into many specialist sub-networks, with a router sending each token to only a few. *(since ~1991 · **hot**)*  
**Sub-terms:** experts, router / gating network, sparse activation, total vs active parameters, load balancing  
**Connections:** extends → Transformer; cuts the cost of → Inference; is common in → Open-weight Models  
**Icon idea:** a receptionist directing tokens to one of several specialist desks  
**Sources:** [34] [35]

### State-Space Models & Linear Attention  `state-space-models`
Sequence models that keep a compact running memory, so cost grows slowly with very long inputs. *(since ~2021 · **hot**)*  
**Sub-terms:** Mamba, S4, linear attention, RWKV, hybrid models, recurrent state  
**Connections:** challenges → Transformer; stretches → Context Window; modernises → RNNs & LSTMs  
**Linked from:** RNNs & LSTMs  
**Icon idea:** a long ribbon of text feeding a small fixed-size memory box  
**Sources:** [36]

### Autoencoders & VAEs  `autoencoder`
Networks that squeeze data into a small code and rebuild it, learning a compact 'latent space'. *(since ~2013)*  
**Sub-terms:** encoder / decoder, latent space, bottleneck, variational autoencoder (VAE), VQ-VAE, reconstruction loss  
**Connections:** supplies the latent space for → Diffusion Models; shares tools with → Interpretability; was an early form of → Generative AI  
**Linked from:** Diffusion Models, Interpretability, Probabilistic & Bayesian Models  
**Icon idea:** an hourglass shape: a picture goes in wide, squeezes thin, comes out wide  
**Sources:** [37]

### Graph Neural Networks  `gnn`
Networks that work on connected data, such as molecules, social networks or road maps. *(since ~2009)*  
**Sub-terms:** nodes and edges, message passing, geometric deep learning, equivariance, graph transformers  
**Connections:** powers → Materials Discovery; powers → Weather & Climate; models molecules for → Drug Discovery  
**Linked from:** AI for Science, Drug Discovery, Materials Discovery, Weather & Climate  
**Icon idea:** a molecule of balls and sticks with signals passing along the bonds  
**Sources:** [38]

### Embeddings  `embeddings`
Turning words, images or anything into lists of numbers, so similar things sit close together. *(since ~2013)*  
**Sub-terms:** vector, embedding model, word2vec, semantic similarity, cosine similarity, latent space, dimensions  
**Connections:** is stored in → Vector Databases; powers search in → Retrieval-Augmented Generation (RAG); is the first layer of → Transformer  
**Linked from:** Linear Algebra, Natural Language Processing, Recommender Systems, Unsupervised Learning, Vector Databases  
**Icon idea:** words placed as dots on a map, 'king' and 'queen' near each other  
**Sources:** [39]

### Diffusion Language Models  `diffusion-language-models`
Language models that write a whole passage at once from noise and refine it, instead of word by word. *(since ~2022 · **hot**)*  
**Sub-terms:** parallel decoding, masked diffusion, iterative refinement, non-autoregressive generation  
**Connections:** adapts → Diffusion Models; is an alternative to → Large Language Models (LLMs); promises faster → Inference  
**Icon idea:** a blurry paragraph sharpening into readable text in several steps  
**Sources:** [40]

## Data, Pretraining & Scale

*Stage: research.* Creating a model: gathering data, turning it into tokens, training a huge base model and the laws of scale.

### Training Data  `training-data`
The trillions of words, images and code that models learn from, mostly gathered from the web. *(since ~2008 · **hot**)*  
**Sub-terms:** web crawl, Common Crawl, data curation, deduplication, quality filtering, data mixture, data contamination, data licensing  
**Connections:** fuels → Pretraining; raises questions of → Copyright & Data Rights; contains risks to → Privacy & Data Protection  
**Linked from:** Copyright & Data Rights, Fairness & Bias, Pretraining, Privacy & Data Protection, Synthetic Data  
**Icon idea:** a huge stack of books, web pages and photos poured into a hopper  
**Sources:** [41] [42]

### Data Labelling & Human Data  `data-labelling`
People tagging, ranking and writing examples so models can learn what 'good' looks like. *(since ~2009)*  
**Sub-terms:** annotation, crowdsourcing, ImageNet, expert annotators, preference data, demonstrations, labelling platforms  
**Connections:** feeds → Supervised Learning; supplies rankings to → RLHF (Reinforcement Learning from Human Feedback); builds → Benchmarks & Leaderboards  
**Linked from:** Benchmarks & Leaderboards, RLHF (Reinforcement Learning from Human Feedback), Supervised Learning  
**Icon idea:** a person at a desk ticking boxes beside a stack of photos  
**Sources:** [43] [44]

### Tokens & Tokenisation  `tokens`
Models read text as tokens, word pieces about four characters long; everything is counted and priced in them. *(since ~2016)*  
**Sub-terms:** token, tokenizer, byte-pair encoding (BPE), vocabulary, subwords, token count, special tokens  
**Connections:** is read by → Large Language Models (LLMs); sets the price of → Model APIs; fills → Context Window  
**Linked from:** Context Window, Information Theory, Model APIs  
**Icon idea:** a sentence chopped into coloured word-piece tiles  
**Sources:** [45] [46]

### Pretraining  `pretraining`
The first, most expensive stage: a model reads huge amounts of data predicting the next token, becoming a base model. *(since ~2018 · **hot**)*  
**Sub-terms:** next-token prediction, base model, training run, loss curve, checkpoints, epochs, mid-training, continued pretraining, knowledge cutoff  
**Connections:** consumes → Training Data; runs on → Distributed Training; is followed by → Post-training  
**Linked from:** Data Centres, Distributed Training, Information Theory, Scaling Laws, Self-supervised Learning, TPUs & Custom AI Chips, Training Data, Transfer, Few-shot & Continual Learning  
**Icon idea:** a giant progress bar over a library being read by a robot  
**Sources:** [47] [48]

### Large Language Models (LLMs)  `large-language-model`
Huge Transformer models trained on text that can write, answer, translate and code. *(since ~2018 · **hot**)*  
**Sub-terms:** GPT, Claude, Gemini, Llama, base model vs chat model, parameters, emergent abilities, in-context learning, small language models  
**Connections:** powers → Chat Assistants; is the brain of → AI Agents; is built on → Transformer  
**Linked from:** AI Agents, AI Search & Answer Engines, Chat Assistants, Clinical & Health AI, Code Generation & Software Engineering, Diffusion Language Models, Generative AI, Multimodal Models, Natural Language Processing, Prompting & Prompt Engineering, Tokens & Tokenisation, Transformer  
**Icon idea:** a tall stack of books with a speech bubble on top  
**Sources:** [48] [49]

### Frontier Models & Labs  `frontier-models`
The most capable models at any moment and the handful of labs racing to build them. *(since ~2023 · **hot**)*  
**Sub-terms:** frontier lab, model family, model release, system card, capability frontier, closed vs open models  
**Connections:** is governed by → Frontier Safety & Dangerous-capability Evals; demands → Data Centres; is ranked by → Benchmarks & Leaderboards  
**Linked from:** AI Governance & Regulation, Benchmarks & Leaderboards, Frontier Safety & Dangerous-capability Evals, Open-weight Models  
**Icon idea:** a podium with three trophies of different heights  
**Sources:** [50] [51]

### Scaling Laws  `scaling-laws`
The finding that models get predictably better as you add compute, data and parameters. *(since ~2020)*  
**Sub-terms:** compute-optimal training, Chinchilla, FLOPs, parameters vs tokens, power laws, bitter lesson, training compute  
**Connections:** guides → Pretraining; drove building of → Data Centres; is extended by → Test-time Compute  
**Linked from:** Learning Theory & Generalisation, Test-time Compute  
**Icon idea:** a straight line climbing a log-scale chart with stacks of GPUs beneath it  
**Sources:** [52] [53]

### Synthetic Data  `synthetic-data`
Training data written or generated by AI models themselves, now a major ingredient. *(since ~2022 · **hot**)*  
**Sub-terms:** model-generated data, self-instruct, data from stronger models, verified synthetic data, model collapse  
**Connections:** supplements → Training Data; is how → Knowledge Distillation; is filtered by → RL with Verifiable Rewards (RLVR)  
**Linked from:** Knowledge Distillation  
**Icon idea:** a robot printing pages that go back into a book stack  
**Sources:** [54]

## Post-training & Evaluation

*Stage: shaping.* Turning a raw base model into a helpful assistant (fine-tuning, RLHF, DPO, prompting) and measuring how good it is.

### Post-training  `post-training`
Everything done after pretraining to turn a raw text-predictor into a helpful, safe assistant. *(since ~2022 · **hot**)*  
**Sub-terms:** instruction tuning, chat template, assistant persona, character training, post-training pipeline  
**Connections:** includes → Fine-tuning; includes → RLHF (Reinforcement Learning from Human Feedback); produces → Chat Assistants  
**Linked from:** Chat Assistants, Pretraining  
**Icon idea:** a rough stone block being carved into a friendly robot figure  
**Sources:** [55] [56]

### Fine-tuning  `fine-tuning`
Extra training on a smaller, focused dataset to specialise a model or teach it a style. *(since ~2018)*  
**Sub-terms:** supervised fine-tuning (SFT), instruction tuning, domain adaptation, full fine-tuning, catastrophic forgetting, fine-tuning API  
**Connections:** is made cheap by → LoRA & Efficient Fine-tuning; applies → Transfer, Few-shot & Continual Learning; is offered through → Model APIs  
**Linked from:** LoRA & Efficient Fine-tuning, Model Hubs & Open-source Tooling, Post-training, Preference Optimisation (DPO), Transfer, Few-shot & Continual Learning  
**Icon idea:** a tuning fork beside a dial being turned a notch  
**Sources:** [57] [58]

### LoRA & Efficient Fine-tuning  `peft-lora`
Fine-tuning by training a tiny add-on instead of the whole model; cheap enough for a single GPU. *(since ~2021)*  
**Sub-terms:** LoRA, QLoRA, adapters, PEFT, low-rank matrices, prefix tuning  
**Connections:** speeds up → Fine-tuning; combines with → Quantisation & Compression; customises → Open-weight Models  
**Linked from:** Fine-tuning, Open-weight Models  
**Icon idea:** a small clip-on module attached to a big machine  
**Sources:** [59] [60] [61]

### RLHF (Reinforcement Learning from Human Feedback)  `rlhf`
People rank model answers; a reward model learns their taste; the model is trained to please it. *(since ~2017)*  
**Sub-terms:** reward model, human preferences, pairwise comparisons, PPO, InstructGPT, KL penalty  
**Connections:** applies → Reinforcement Learning; needs → Data Labelling & Human Data; is a tool of → AI Alignment  
**Linked from:** AI Alignment, Data Labelling & Human Data, Post-training, Preference Optimisation (DPO), RLAIF & Constitutional AI, Reinforcement Learning, Reward Models & Verifiers  
**Icon idea:** a thumbs up and thumbs down beside two answer cards  
**Sources:** [62] [55]

### RLAIF & Constitutional AI  `constitutional-ai`
Using AI feedback guided by written principles, rather than only human rankings, to shape behaviour. *(since ~2022)*  
**Sub-terms:** RLAIF, constitution, AI feedback, model spec, self-critique, character  
**Connections:** scales → RLHF (Reinforcement Learning from Human Feedback); serves → AI Alignment; informs → Guardrails & Content Moderation  
**Linked from:** Guardrails & Content Moderation  
**Icon idea:** a scroll of rules beside a robot marking another robot's homework  
**Sources:** [63] [64]

### Preference Optimisation (DPO)  `dpo`
A simpler alternative to RLHF that learns directly from pairs of better and worse answers. *(since ~2023)*  
**Sub-terms:** DPO, preference pairs, chosen vs rejected, KTO, ORPO, SimPO  
**Connections:** simplifies → RLHF (Reinforcement Learning from Human Feedback); is widely used for → Open-weight Models; is a kind of → Fine-tuning  
**Icon idea:** two answer cards with a green arrow pointing to the better one  
**Sources:** [65]

### RL with Verifiable Rewards (RLVR)  `rlvr`
Training on problems whose answers a program can check, like maths and code, rewarding correct results. *(since ~2024 · **hot**)*  
**Sub-terms:** verifiable rewards, GRPO, unit-test rewards, answer checking, RL environments, outcome rewards  
**Connections:** creates → Reasoning Models; applies → Reinforcement Learning; runs inside → Sandboxes & Agent Environments  
**Linked from:** Code Generation & Software Engineering, Reasoning Models, Reward Models & Verifiers, Sandboxes & Agent Environments, Synthetic Data, Theorem Proving & Formal Verification  
**Icon idea:** a maths answer sheet with an automatic green tick stamp  
**Sources:** [56] [66] [67]

### Prompting & Prompt Engineering  `prompting`
Steering a model with carefully written instructions and examples, no training needed. *(since ~2020)*  
**Sub-terms:** prompt, system prompt, zero-shot, few-shot, in-context learning, role prompting, prompt templates, chain-of-thought prompting  
**Connections:** grew into → Context Engineering; steers → Large Language Models (LLMs); introduced → Chain of Thought  
**Linked from:** Chain of Thought, Context Engineering  
**Icon idea:** a note card with instructions slid under a robot's door  
**Sources:** [48] [68]

### Sampling & Decoding  `sampling-decoding`
How a model picks each next token from its probabilities; temperature sets how adventurous it is. *(since ~2019)*  
**Sub-terms:** temperature, top-p (nucleus), top-k, greedy decoding, beam search, logits, softmax, structured / constrained decoding  
**Connections:** happens during → Inference; affects → Hallucination; applies → Probability & Statistics  
**Linked from:** Probability & Statistics  
**Icon idea:** a spinning wheel of next-word options with a thermometer dial  
**Sources:** [69]

### Knowledge Distillation  `distillation`
Training a small 'student' model to copy a big 'teacher', keeping most skill at a fraction of the cost. *(since ~2015)*  
**Sub-terms:** teacher model, student model, soft labels, small language models, model compression  
**Connections:** enables → Local & On-device AI; cuts the cost of → Inference; uses → Synthetic Data  
**Linked from:** Synthetic Data  
**Icon idea:** a big robot teaching a small robot at a blackboard  
**Sources:** [70]

### Evals  `evals`
Tests that measure whether a model or AI app is good enough for a job; the AI engineer's unit tests. *(since ~2018 · **hot**)*  
**Sub-terms:** eval suite, golden dataset, LLM-as-a-judge, human evaluation, A/B testing, regression tests, agent evals, pass@k  
**Connections:** includes → Benchmarks & Leaderboards; feeds → LLM Observability & Monitoring; is the backbone of → Frontier Safety & Dangerous-capability Evals  
**Linked from:** Benchmarks & Leaderboards, Frontier Safety & Dangerous-capability Evals, Hallucination, LLM Observability & Monitoring, Probability & Statistics  
**Icon idea:** a clipboard checklist with a ruler and a magnifying glass  
**Sources:** [71] [72]

### Benchmarks & Leaderboards  `benchmarks`
Shared standard tests used to compare models; many now fill up within months. *(since ~1998 · **hot**)*  
**Sub-terms:** MMLU, GPQA, SWE-bench, Humanity's Last Exam, ARC-AGI, LMArena, benchmark saturation, contamination  
**Connections:** is a public form of → Evals; ranks → Frontier Models & Labs; is written by → Data Labelling & Human Data  
**Linked from:** Coding Agents, Data Labelling & Human Data, Evals, Frontier Models & Labs, Learning Theory & Generalisation  
**Icon idea:** a podium with a scoreboard and model names  
**Sources:** [73] [74] [75]

### Hallucination  `hallucination`
When a model confidently states something false or made up, like a fake citation. *(since ~2018)*  
**Sub-terms:** confabulation, factuality, grounding, calibration, citations, knowledge cutoff, sycophancy  
**Connections:** is reduced by → Retrieval-Augmented Generation (RAG); is measured by → Evals; is a symptom tracked by → AI Alignment  
**Linked from:** AI in Law, Retrieval-Augmented Generation (RAG), Sampling & Decoding  
**Icon idea:** a robot speaking a bubble containing a book that doesn't exist  
**Sources:** [76]

## AI Engineering & Production

*Stage: engineering.* Running models for real users: inference, serving, APIs, cost, RAG, context engineering, monitoring and guardrails.

### Inference  `inference`
Running a trained model to get an answer; every chat message is an inference job. *(since ~2012 · **hot**)*  
**Sub-terms:** forward pass, prefill, decode, tokens per second, time to first token (TTFT), latency, throughput, cost per token, inference compute  
**Connections:** runs on → GPUs; is managed by → Model Serving & Inference Engines; spends more on → Test-time Compute  
**Linked from:** Diffusion Language Models, GPU Kernels & Compilers, GPUs, Knowledge Distillation, Mixture of Experts (MoE), Model Serving & Inference Engines, Quantisation & Compression, Sampling & Decoding, TPUs & Custom AI Chips, Test-time Compute  
**Icon idea:** a question card going into a machine and an answer card coming out  
**Sources:** [77]

### Model Serving & Inference Engines  `model-serving`
Software that runs models for many users at once, packing requests together to keep GPUs busy. *(since ~2019 · **hot**)*  
**Sub-terms:** vLLM, SGLang, TensorRT-LLM, continuous batching, chunked prefill, speculative decoding, disaggregated prefill/decode, autoscaling, load balancing  
**Connections:** manages → KV Cache & Prompt Caching; optimises → Inference; runs in → Cloud Deployment; keeps busy → GPUs  
**Linked from:** Cloud Deployment, Inference, KV Cache & Prompt Caching, Networking & Interconnect  
**Icon idea:** a restaurant pass with many order tickets clipped to one rail  
**Sources:** [78] [79]

### KV Cache & Prompt Caching  `kv-cache`
Saved attention notes from earlier tokens so the model doesn't recompute them, making long chats affordable. *(since ~2019)*  
**Sub-terms:** key-value cache, PagedAttention, prefix caching, prompt caching, cache hit, KV cache memory  
**Connections:** stores results of → Attention; is managed by → Model Serving & Inference Engines; limits → Context Window  
**Linked from:** Attention, Context Window, Model Serving & Inference Engines  
**Icon idea:** a filing cabinet of index cards beside a GPU  
**Sources:** [80] [81]

### Quantisation & Compression  `quantization`
Storing a model's numbers with fewer bits so it runs faster and fits on smaller hardware. *(since ~2016)*  
**Sub-terms:** int8, int4, FP8, FP4, GGUF, GPTQ, AWQ, pruning, sparsity  
**Connections:** enables → Local & On-device AI; speeds up → Inference; exploits → GPUs  
**Linked from:** LoRA & Efficient Fine-tuning, Local & On-device AI  
**Icon idea:** a large photo shrinking into a pixelated thumbnail that still looks the same  
**Sources:** [82] [83]

### Model APIs  `llm-api`
Paying per token to call a model over the internet; how most AI apps are built. *(since ~2020 · **hot**)*  
**Sub-terms:** API key, messages / chat completions API, streaming, rate limits, price per million tokens, batch API, structured outputs, model routing, AI gateway  
**Connections:** powers → Chat Assistants; is priced in → Tokens & Tokenisation; exposes → Tool Use & Function Calling  
**Linked from:** Fine-tuning, Tokens & Tokenisation, Tool Use & Function Calling  
**Icon idea:** a plug socket with a cloud behind it and a coin meter  
**Sources:** [84] [85]

### Cloud Deployment  `cloud-deployment`
Hosting models on rented cloud machines and AI platforms, scaling up when users arrive. *(since ~2017)*  
**Sub-terms:** AWS Bedrock, Google Vertex AI, Azure AI Foundry, serverless GPUs, containers, Kubernetes, self-hosting, dedicated endpoints  
**Connections:** rents capacity from → Data Centres; hosts → Model Serving & Inference Engines; is automated by → MLOps & LLMOps  
**Linked from:** MLOps & LLMOps, Model Serving & Inference Engines  
**Icon idea:** a cloud with server racks inside and arrows to phones and laptops  
**Sources:** [86] [87]

### Context Window  `context-window`
How many tokens a model can see at once, its working memory, from thousands to millions. *(since ~2018)*  
**Sub-terms:** context length, long context, lost in the middle, needle in a haystack, context rot, 1M-token context  
**Connections:** is managed by → Context Engineering; is limited by → KV Cache & Prompt Caching; is measured in → Tokens & Tokenisation  
**Linked from:** Agent Memory, KV Cache & Prompt Caching, State-Space Models & Linear Attention, Tokens & Tokenisation  
**Icon idea:** a window frame showing only part of a long scroll of text  
**Sources:** [88]

### Context Engineering  `context-engineering`
Deciding exactly what goes into the model's context (instructions, documents, tool results, memory) for each step. *(since ~2025 · **hot**)*  
**Sub-terms:** context curation, just-in-time retrieval, compaction, context rot, prompt assembly, few-shot examples  
**Connections:** grew out of → Prompting & Prompt Engineering; is done by → Agent Harness & Scaffolding; uses → Retrieval-Augmented Generation (RAG)  
**Linked from:** Agent Harness & Scaffolding, Agent Skills, Context Window, Prompting & Prompt Engineering  
**Icon idea:** a tray being packed with selected documents, tools and notes before it slides into a robot  
**Sources:** [89]

### Retrieval-Augmented Generation (RAG)  `rag`
Looking up relevant documents first and handing them to the model, so answers are grounded and current. *(since ~2020 · **hot**)*  
**Sub-terms:** retriever, chunking, reranking, hybrid search, BM25, grounding, citations, GraphRAG, agentic search  
**Connections:** searches → Vector Databases; reduces → Hallucination; powers → AI Search & Answer Engines  
**Linked from:** AI Search & Answer Engines, AI in Law, Agent Frameworks & Workflows, Business & Enterprise AI, Context Engineering, Embeddings, Hallucination, Logic & Knowledge Representation, OCR & Document Understanding, Research Agents & Automated AI R&D, Vector Databases  
**Icon idea:** a librarian robot fetching a book and opening it beside the chat  
**Sources:** [90]

### Vector Databases  `vector-database`
Databases that store embeddings and quickly find the most similar ones to a query. *(since ~2019)*  
**Sub-terms:** vector index, approximate nearest neighbour (ANN), HNSW, similarity search, pgvector, metadata filtering  
**Connections:** stores → Embeddings; serves → Retrieval-Augmented Generation (RAG); backs → Agent Memory  
**Linked from:** Agent Memory, Embeddings, Retrieval-Augmented Generation (RAG)  
**Icon idea:** a cabinet of drawers labelled with dots on a coordinate grid  
**Sources:** [91]

### LLM Observability & Monitoring  `observability`
Logging and tracing what an AI app actually does in production to catch errors, drift and cost spikes. *(since ~2023 · **hot**)*  
**Sub-terms:** traces, spans, logging, drift, feedback signals, cost dashboards, online evals  
**Connections:** feeds → Evals; is part of → MLOps & LLMOps; debugs → AI Agents  
**Linked from:** Agent Frameworks & Workflows, Evals, MLOps & LLMOps  
**Icon idea:** a dashboard of gauges and line charts watching a robot at work  
**Sources:** [92]

### Guardrails & Content Moderation  `guardrails`
Checks around a model that block harmful inputs and outputs or keep it on-topic. *(since ~2019)*  
**Sub-terms:** input filters, output filters, safety classifiers, content moderation, PII redaction, topic restrictions, refusals  
**Connections:** defends against → AI Security: Jailbreaks & Prompt Injection; complements → RLAIF & Constitutional AI; protects → Chat Assistants  
**Linked from:** AI Security: Jailbreaks & Prompt Injection, RLAIF & Constitutional AI  
**Icon idea:** a road with crash barriers on both sides and a robot driving between them  
**Sources:** [93] [94]

### MLOps & LLMOps  `mlops`
The practices and tooling for training, versioning, deploying and updating models reliably. *(since ~2015)*  
**Sub-terms:** experiment tracking, model registry, CI/CD for models, feature store, model versioning, rollback, data pipelines  
**Connections:** automates → Cloud Deployment; deploys → Classic ML Algorithms; includes → LLM Observability & Monitoring  
**Linked from:** Classic ML Algorithms, Cloud Deployment, LLM Observability & Monitoring  
**Icon idea:** a looping conveyor belt: data, train, test, deploy, monitor  
**Sources:** [95]

### Chat Assistants  `chat-assistants`
Chat apps like ChatGPT, Claude and Gemini: how most people meet AI. *(since ~2022 · **hot**)*  
**Sub-terms:** chatbot, ChatGPT, Claude, Gemini, conversation history, personalisation, AI companions, voice mode  
**Connections:** is powered by → Large Language Models (LLMs); is shaped by → Post-training; is studied by → Human-AI Interaction  
**Linked from:** AI in Education, Guardrails & Content Moderation, Human-AI Interaction, Large Language Models (LLMs), Model APIs, Post-training, Voice AI & Speech Synthesis  
**Icon idea:** a phone screen with alternating chat bubbles  
**Sources:** [96]

## Agents

*Stage: agentic.* Models that act: calling tools inside a harness, remembering, planning, coordinating with other agents and using computers.

### AI Agents  `ai-agent`
A model that works in a loop toward a goal: think, take an action, look at the result, repeat. *(since ~2022 · **hot**)*  
**Sub-terms:** agent loop, agentic AI, autonomy, ReAct, observe-think-act, long-horizon tasks, human in the loop  
**Connections:** acts through → Tool Use & Function Calling; runs inside → Agent Harness & Scaffolding; is driven by → Large Language Models (LLMs)  
**Linked from:** AI Control & Monitoring, Agent Memory, Business & Enterprise AI, LLM Observability & Monitoring, Large Language Models (LLMs), Multi-agent Systems, Tool Use & Function Calling  
**Icon idea:** a robot with a toolbelt walking a looping arrow path  
**Sources:** [97] [98]

### Tool Use & Function Calling  `tool-use`
Letting a model call outside functions such as search, calculators or APIs by writing a structured request. *(since ~2023 · **hot**)*  
**Sub-terms:** function calling, tool schema, tool call, tool result, JSON arguments, web search tool, code execution tool  
**Connections:** is standardised by → Model Context Protocol (MCP); is offered by → Model APIs; empowers → AI Agents  
**Linked from:** AI Agents, Model APIs, Model Context Protocol (MCP)  
**Icon idea:** a robot hand picking a wrench from a pegboard of tools  
**Sources:** [99] [100]

### Agent Harness & Scaffolding  `agent-harness`
The software wrapped around a model (loop, tools, prompts, permissions, memory) that turns it into an agent. *(since ~2023 · **hot**)*  
**Sub-terms:** harness, scaffolding, agent loop code, system prompt, tool definitions, permissions, compaction, Agent SDK, harness engineering  
**Connections:** performs → Context Engineering; is the body of → Coding Agents; runs in → Sandboxes & Agent Environments  
**Linked from:** AI Agents, Agent Frameworks & Workflows, Agent Skills, Coding Agents, Context Engineering  
**Icon idea:** a horse harness drawn as cables and gears strapped around a glowing chip  
**Sources:** [101] [50]

### Model Context Protocol (MCP)  `mcp`
An open standard plug that lets any AI app connect to tools and data sources the same way. *(since ~2024 · **hot**)*  
**Sub-terms:** MCP server, MCP client, connectors, resources, prompts, Agentic AI Foundation  
**Connections:** standardises → Tool Use & Function Calling; widens the attack surface for → AI Security: Jailbreaks & Prompt Injection; complements → Agent Skills  
**Linked from:** AI Security: Jailbreaks & Prompt Injection, Agent Skills, Tool Use & Function Calling  
**Icon idea:** a universal plug adapter with many different cables coming out  
**Sources:** [102] [103]

### Agent Memory  `agent-memory`
Ways for agents to remember across steps and sessions: notes files, databases and summaries. *(since ~2023 · **hot**)*  
**Sub-terms:** short-term memory, long-term memory, scratchpad, notes file, episodic memory, memory tool, user memory  
**Connections:** works around → Context Window; may use → Vector Databases; persists → AI Agents  
**Linked from:** Vector Databases  
**Icon idea:** a notebook and a filing box clipped to a robot's back  
**Sources:** [104]

### Planning & Task Decomposition  `agent-planning`
Breaking a big goal into steps, checking progress and adjusting the plan along the way. *(since ~2023)*  
**Sub-terms:** task decomposition, plan-and-execute, reflection, self-critique, to-do lists, replanning  
**Connections:** descends from → Planning & Scheduling; relies on → Reasoning Models; assigns work in → Multi-agent Systems  
**Linked from:** Planning & Scheduling  
**Icon idea:** a whiteboard with a big goal split into sticky-note steps  
**Sources:** [105]

### Multi-agent Systems  `multi-agent`
Several agents working together, such as an orchestrator handing tasks to specialist subagents. *(since ~1980 · **hot**)*  
**Sub-terms:** orchestrator-worker, subagents, Agent2Agent (A2A) protocol, agent communication, debate, swarms  
**Connections:** is analysed by → Game Theory & Mechanism Design; coordinates → AI Agents; powers → Research Agents & Automated AI R&D  
**Linked from:** Game Theory & Mechanism Design, Planning & Task Decomposition  
**Icon idea:** several small robots around a table passing cards to each other  
**Sources:** [106] [107]

### Computer & Browser Use  `computer-use`
Agents that operate a computer like a person: looking at the screen, clicking and typing. *(since ~2024 · **hot**)*  
**Sub-terms:** GUI agents, browser agents, screenshots, mouse and keyboard actions, OSWorld, web navigation  
**Connections:** depends on → Multimodal Models; is exposed to prompt injection studied in → AI Security: Jailbreaks & Prompt Injection; is contained by → Sandboxes & Agent Environments  
**Linked from:** AI Security: Jailbreaks & Prompt Injection, Multimodal Models  
**Icon idea:** a robot hand on a mouse in front of a monitor with a cursor  
**Sources:** [108] [109]

### Coding Agents  `coding-agents`
Agents that read a codebase, edit files, run tests and open pull requests on their own. *(since ~2024 · **hot**)*  
**Sub-terms:** Claude Code, Codex, Cursor, SWE-agent, vibe coding, pull requests, terminal agents, background agents  
**Connections:** automates → Code Generation & Software Engineering; runs in → Agent Harness & Scaffolding; is measured by SWE-bench in → Benchmarks & Leaderboards  
**Linked from:** AI for Cybersecurity, Agent Harness & Scaffolding, Code Generation & Software Engineering, Sandboxes & Agent Environments  
**Icon idea:** a robot typing in a terminal window with a green 'tests passed' badge  
**Sources:** [110] [75]

### Sandboxes & Agent Environments  `sandboxes`
Safe, isolated computers where agents can run code and act without harming real systems; also used as RL training worlds. *(since ~2016 · **hot**)*  
**Sub-terms:** container, virtual machine, permissions, network isolation, RL environments, gym  
**Connections:** enforces → AI Security: Jailbreaks & Prompt Injection; hosts training for → RL with Verifiable Rewards (RLVR); contains → Coding Agents  
**Linked from:** AI Control & Monitoring, Agent Harness & Scaffolding, Computer & Browser Use, RL with Verifiable Rewards (RLVR)  
**Icon idea:** a robot playing inside a walled sandbox with a lid  
**Sources:** [111]

### Agent Skills  `agent-skills`
Folders of instructions and scripts an agent loads only when needed, teaching it a specific workflow. *(since ~2025 · **hot**)*  
**Sub-terms:** SKILL.md, procedural knowledge, progressive disclosure, skill library  
**Connections:** plugs into → Agent Harness & Scaffolding; saves space for → Context Engineering; complements → Model Context Protocol (MCP)  
**Linked from:** Model Context Protocol (MCP)  
**Icon idea:** a ring binder of how-to cards clipped onto a robot's belt  
**Sources:** [112] [113]

### Agent Frameworks & Workflows  `agent-frameworks`
Libraries and patterns for wiring models, tools and steps together, from fixed workflows to free agents. *(since ~2022)*  
**Sub-terms:** LangChain, LangGraph, LlamaIndex, OpenAI Agents SDK, Claude Agent SDK, prompt chaining, routing, workflow vs agent  
**Connections:** provides → Agent Harness & Scaffolding; packages → Retrieval-Augmented Generation (RAG); integrates with → LLM Observability & Monitoring  
**Icon idea:** a flowchart of boxes and arrows built from Lego bricks  
**Sources:** [98]

### Research Agents & Automated AI R&D  `deep-research`
Agents that browse, read and experiment for hours to produce reports, and increasingly do AI research itself. *(since ~2024 · **hot**)*  
**Sub-terms:** deep research, web research agents, AI scientist, autoresearch, automated AI R&D, recursive self-improvement  
**Connections:** accelerates → AI for Science; is a key risk for → Frontier Safety & Dangerous-capability Evals; extends → Retrieval-Augmented Generation (RAG)  
**Linked from:** AGI, Superintelligence & Catastrophic Risk, AI for Science, Multi-agent Systems  
**Icon idea:** a robot at a desk surrounded by open papers and a growing report  
**Sources:** [114]

## Perception & Language Understanding

*Stage: perception.* How AI sees, hears and reads: vision, speech, documents, classic NLP and multimodal models.

### Computer Vision  `computer-vision`
Teaching computers to understand images and video: what is in them and where. *(since ~1966)*  
**Sub-terms:** pixels, image classification, feature extraction, image recognition, data augmentation  
**Connections:** is powered by → Convolutional Neural Networks (CNNs); gives eyes to → Robotics Basics; powers → Medical Imaging & Diagnosis  
**Linked from:** Convolutional Neural Networks (CNNs), Detection & Segmentation, Medical Imaging & Diagnosis, Robotics Basics, Supervised Learning  
**Icon idea:** a camera lens with a labelled box around a cat  
**Sources:** [115] [43]

### Detection & Segmentation  `object-detection`
Finding and outlining every object in a picture, down to the exact pixels. *(since ~2001)*  
**Sub-terms:** bounding boxes, object detection, YOLO, semantic segmentation, instance segmentation, Segment Anything (SAM), tracking  
**Connections:** is part of → Computer Vision; is essential to → Autonomous Vehicles & Drones; uses → Vision Transformers & Vision Foundation Models  
**Linked from:** Autonomous Vehicles & Drones  
**Icon idea:** a street scene with coloured boxes around a car, a person and a dog  
**Sources:** [116] [117]

### Vision Transformers & Vision Foundation Models  `vision-transformer`
Transformers that read images as a grid of patches; the backbone of modern vision. *(since ~2020)*  
**Sub-terms:** ViT, image patches, DINO, vision encoder, vision foundation model  
**Connections:** adapts → Transformer; provides eyes for → Multimodal Models; is trained by → Self-supervised Learning  
**Linked from:** Detection & Segmentation, Self-supervised Learning, Transformer  
**Icon idea:** a photo cut into square tiles lined up like word tiles  
**Sources:** [118]

### OCR & Document Understanding  `ocr-documents`
Reading text, tables and forms from scans, photos and PDFs. *(since ~1974)*  
**Sub-terms:** OCR, document parsing, layout analysis, handwriting recognition, table extraction, PDF parsing  
**Connections:** feeds documents to → Retrieval-Augmented Generation (RAG); powers → Business & Enterprise AI; is now done by → Multimodal Models  
**Icon idea:** a scanned page with text lifting off it into neat lines  
**Sources:** [119]

### Video Understanding  `video-understanding`
Making sense of what happens over time in video: actions, events and stories. *(since ~2014)*  
**Sub-terms:** action recognition, temporal modelling, video question answering, video captioning  
**Connections:** is a basis for → World Models; is extended by → Multimodal Models; informs → Robotics Basics  
**Icon idea:** a film strip with a speech bubble describing the action  
**Sources:** [120]

### 3D Vision & Reconstruction  `3d-vision`
Recovering 3D shape and depth from photos, building digital copies of real places. *(since ~1980 · **hot**)*  
**Sub-terms:** depth estimation, point clouds, NeRF, Gaussian splatting, multi-view reconstruction, structure from motion  
**Connections:** enables → 3D & Scene Generation; shares methods with → Navigation & Mapping (SLAM); maps for → Autonomous Vehicles & Drones  
**Linked from:** 3D & Scene Generation, Navigation & Mapping (SLAM)  
**Icon idea:** a small house appearing as a cloud of coloured dots from several camera angles  
**Sources:** [121] [122] [123]

### Speech & Audio Recognition  `speech-recognition`
Turning spoken audio into text and understanding sounds. *(since ~1952)*  
**Sub-terms:** automatic speech recognition (ASR), Whisper, transcription, speaker diarisation, audio classification, wake words  
**Connections:** is the ears of → Voice AI & Speech Synthesis; is powered by → Transformer; was once powered by → Probabilistic & Bayesian Models  
**Linked from:** Probabilistic & Bayesian Models, Voice AI & Speech Synthesis  
**Icon idea:** a sound wave turning into a line of typed words  
**Sources:** [124]

### Voice AI & Speech Synthesis  `voice-ai`
Machines that talk: text-to-speech, cloned voices and real-time spoken conversation. *(since ~2016 · **hot**)*  
**Sub-terms:** text-to-speech (TTS), voice cloning, speech-to-speech, real-time voice, voice agents, prosody  
**Connections:** pairs with → Speech & Audio Recognition; enables → Deepfakes & Content Provenance; gives a voice to → Chat Assistants  
**Linked from:** Deepfakes & Content Provenance, Music & Audio Generation, Speech & Audio Recognition  
**Icon idea:** a speaker cone with a smiling sound wave coming out  
**Sources:** [125]

### Multimodal Models  `multimodal-models`
Models that take in and produce several kinds of data, such as text, images, audio and video, together. *(since ~2021 · **hot**)*  
**Sub-terms:** vision-language model (VLM), CLIP, image input, omni models, any-to-any, contrastive image-text learning  
**Connections:** is extended into → Robot Foundation Models (VLAs); powers → Computer & Browser Use; extends → Large Language Models (LLMs)  
**Linked from:** Computer & Browser Use, OCR & Document Understanding, Robot Foundation Models (VLAs), Robot Manipulation, Self-supervised Learning, Video Understanding, Vision Transformers & Vision Foundation Models  
**Icon idea:** an eye, an ear and a speech bubble connected to one brain  
**Sources:** [126]

### Natural Language Processing  `nlp`
The field of getting computers to work with human language: tagging, parsing, sentiment and more. *(since ~1950)*  
**Sub-terms:** tokenisation, part-of-speech tagging, parsing, named entity recognition, sentiment analysis, text classification, summarisation, question answering  
**Connections:** was transformed by → Large Language Models (LLMs); includes → Machine Translation; uses → Embeddings  
**Linked from:** Machine Translation  
**Icon idea:** a sentence with labelled arrows under each word  
**Sources:** [127]

### Machine Translation  `machine-translation`
Translating between languages automatically; the task that gave birth to the Transformer. *(since ~1954)*  
**Sub-terms:** neural machine translation, sequence-to-sequence, multilingual models, low-resource languages, speech translation  
**Connections:** inspired → Transformer; was powered by → RNNs & LSTMs; is a task of → Natural Language Processing  
**Linked from:** Natural Language Processing, RNNs & LSTMs  
**Icon idea:** two speech bubbles in different alphabets joined by a two-way arrow  
**Sources:** [32] [33]

### Face & Biometric Recognition  `face-recognition`
Identifying people from faces, voices or fingerprints, useful and highly controversial. *(since ~1991)*  
**Sub-terms:** face detection, face verification, biometrics, surveillance, emotion recognition  
**Connections:** threatens → Privacy & Data Protection; has shown bias studied in → Fairness & Bias; is restricted by → AI Governance & Regulation  
**Linked from:** Privacy & Data Protection  
**Icon idea:** a face with a dotted mesh over it and an ID badge  
**Sources:** [128]

## Generative Media & World Models

*Stage: perception.* How AI makes images, video, 3D, music and whole interactive worlds.

### Generative AI  `generative-ai`
AI that creates new content (text, images, audio, video, code) rather than only classifying it. *(since ~2014 · **hot**)*  
**Sub-terms:** generative model, prompt-to-content, sampling, creative AI  
**Connections:** includes → Large Language Models (LLMs); includes → Diffusion Models; transforms → Creative Work & Media  
**Linked from:** Autoencoders & VAEs, Creative Work & Media  
**Icon idea:** a magic paintbrush drawing a picture from a typed sentence  
**Sources:** [129]

### GANs (Generative Adversarial Networks)  `gan`
Two networks in a contest: a forger makes fakes and a detective spots them, until fakes look real. *(since ~2014)*  
**Sub-terms:** generator, discriminator, adversarial training, StyleGAN, mode collapse  
**Connections:** first enabled → Deepfakes & Content Provenance; was largely replaced by → Diffusion Models; is framed by → Game Theory & Mechanism Design  
**Linked from:** Game Theory & Mechanism Design  
**Icon idea:** a forger painting while a detective inspects with a magnifying glass  
**Sources:** [130]

### Diffusion Models  `diffusion-models`
Models that learn to turn random noise into a picture by removing a little noise at a time. *(since ~2015 · **hot**)*  
**Sub-terms:** noise schedule, denoising, latent diffusion, U-Net, diffusion transformer (DiT), classifier-free guidance, sampling steps, flow matching  
**Connections:** powers → Image Generation & Editing; powers → Video Generation; works in the latent space of → Autoencoders & VAEs  
**Linked from:** Autoencoders & VAEs, Convolutional Neural Networks (CNNs), Diffusion Language Models, GANs (Generative Adversarial Networks), Generative AI, Image Generation & Editing, Probabilistic & Bayesian Models, Protein Structure & Design, Video Generation, Weather & Climate  
**Icon idea:** a TV-static square gradually turning into a clear picture of a cat  
**Sources:** [131] [132] [133]

### Image Generation & Editing  `text-to-image`
Creating and editing pictures from a text description. *(since ~2021 · **hot**)*  
**Sub-terms:** text-to-image, Stable Diffusion, Midjourney, DALL-E, Imagen, inpainting, image editing, ControlNet, native image generation  
**Connections:** is powered by → Diffusion Models; serves → Creative Work & Media; is disputed under → Copyright & Data Rights  
**Linked from:** Creative Work & Media, Diffusion Models  
**Icon idea:** a typed sentence on a card turning into a framed painting  
**Sources:** [132]

### Video Generation  `video-generation`
Creating realistic video clips, with sound, from text or images. *(since ~2022 · **hot**)*  
**Sub-terms:** text-to-video, image-to-video, Sora, Veo, temporal consistency, AI avatars, lip-sync  
**Connections:** is powered by → Diffusion Models; grew into → World Models; fuels → Deepfakes & Content Provenance  
**Linked from:** Deepfakes & Content Provenance, Diffusion Models, World Models  
**Icon idea:** a film clapperboard with a text prompt written on it  
**Sources:** [134]

### 3D & Scene Generation  `3d-generation`
Generating 3D objects and scenes from text or photos for games, film and design. *(since ~2022 · **hot**)*  
**Sub-terms:** text-to-3D, mesh generation, 3D Gaussian splat generation, scene generation, texturing  
**Connections:** builds on → 3D Vision & Reconstruction; serves → Creative Work & Media; supplies worlds to → Simulation & Sim-to-Real  
**Linked from:** 3D Vision & Reconstruction  
**Icon idea:** a wireframe teapot materialising from a text card  
**Sources:** [123]

### Music & Audio Generation  `music-audio-generation`
Creating songs, sound effects and soundtracks from a text prompt. *(since ~2016)*  
**Sub-terms:** text-to-music, sound effects, audio tokens, stem separation, music models  
**Connections:** transforms → Creative Work & Media; is disputed under → Copyright & Data Rights; shares methods with → Voice AI & Speech Synthesis  
**Icon idea:** a music score with notes flowing out of a text card  
**Sources:** [135]

### World Models  `world-models`
Models that learn how the world behaves well enough to simulate it, generating interactive worlds you can explore. *(since ~2018 · **hot**)*  
**Sub-terms:** interactive environments, video-as-simulator, Genie 3, JEPA, model-based prediction, physical understanding  
**Connections:** trains → Robotics Basics; imagines in for → Reinforcement Learning; extends → Video Generation  
**Linked from:** Humanoid Robots, Simulation & Sim-to-Real, Video Generation, Video Understanding  
**Icon idea:** a small globe inside a snow globe with a game controller beside it  
**Sources:** [136] [137] [138]

## Reasoning & Reinforcement Learning

*Stage: reasoning.* Learning by trial and reward, searching ahead, playing games and thinking longer before answering.

### Reinforcement Learning  `reinforcement-learning`
Learning by trial and error: try actions, collect rewards, do more of what worked. *(since ~1989 · **hot**)*  
**Sub-terms:** agent, environment, reward, policy, value function, exploration vs exploitation, Markov decision process, Q-learning, policy gradient, PPO, multi-armed bandits  
**Connections:** powers → Game-playing AI; is applied in → RLHF (Reinforcement Learning from Human Feedback); trains → Robotics Basics  
**Linked from:** Deep Reinforcement Learning, Game-playing AI, Legged Locomotion, RL with Verifiable Rewards (RLVR), RLHF (Reinforcement Learning from Human Feedback), Robotics Basics, World Models  
**Icon idea:** a dog doing a trick and getting a treat  
**Sources:** [139]

### Deep Reinforcement Learning  `deep-rl`
Reinforcement learning with neural networks, which learned to play Atari games from pixels. *(since ~2013)*  
**Sub-terms:** DQN, Atari, actor-critic, model-based RL, offline RL, self-play  
**Connections:** scales up → Reinforcement Learning; achieved → Game-playing AI; uses → Neural Networks  
**Icon idea:** an old arcade joystick wired to a neural network  
**Sources:** [140]

### Reasoning Models  `reasoning-models`
Models trained to think step by step at length before answering, much stronger at maths, science and code. *(since ~2024 · **hot**)*  
**Sub-terms:** o1 / o3, DeepSeek-R1, extended thinking, thinking tokens, reasoning traces, reasoning effort  
**Connections:** is trained by → RL with Verifiable Rewards (RLVR); uses → Test-time Compute; drives progress in → AI for Maths  
**Linked from:** AI for Maths, Chain of Thought, Monte Carlo Tree Search, Planning & Task Decomposition, RL with Verifiable Rewards (RLVR)  
**Icon idea:** a robot with a thought bubble full of numbered steps  
**Sources:** [141] [66]

### Chain of Thought  `chain-of-thought`
Writing out intermediate steps before the final answer, which makes models solve harder problems. *(since ~2022)*  
**Sub-terms:** step-by-step reasoning, scratchpad, CoT faithfulness, CoT monitoring  
**Connections:** is trained into → Reasoning Models; is read by → AI Control & Monitoring; began as → Prompting & Prompt Engineering  
**Linked from:** AI Control & Monitoring, Prompting & Prompt Engineering  
**Icon idea:** a staircase of small notes leading to an answer box  
**Sources:** [142]

### Test-time Compute  `test-time-compute`
Making answers better by letting the model spend more computation while answering, not just during training. *(since ~2024 · **hot**)*  
**Sub-terms:** thinking budget, best-of-N, self-consistency, majority voting, parallel thinking, inference-time scaling  
**Connections:** increases the cost of → Inference; adds a new axis to → Scaling Laws; borrows from → Monte Carlo Tree Search  
**Linked from:** Inference, Reasoning Models, Scaling Laws  
**Icon idea:** a stopwatch beside a dial turned up to 'think longer'  
**Sources:** [143]

### Monte Carlo Tree Search  `mcts`
Looking ahead by playing out many random future moves and favouring the most promising branches. *(since ~2006)*  
**Sub-terms:** tree search, rollouts, UCT, value network, policy network  
**Connections:** powered AlphaGo in → Game-playing AI; descends from → Search & Pathfinding; inspires search in → Reasoning Models  
**Linked from:** Game-playing AI, Search & Pathfinding, Test-time Compute  
**Icon idea:** a branching tree with some branches glowing brighter  
**Sources:** [144]

### Game-playing AI  `game-playing`
AI that mastered chess, Go, poker and video games, often by playing against itself. *(since ~1997)*  
**Sub-terms:** Deep Blue, AlphaGo, AlphaZero, MuZero, AlphaStar, Pluribus (poker), self-play  
**Connections:** showcased → Reinforcement Learning; uses → Monte Carlo Tree Search; marks turning points in → History & Philosophy of AI  
**Linked from:** Deep Reinforcement Learning, Game Theory & Mechanism Design, Monte Carlo Tree Search, Reinforcement Learning, Search & Pathfinding  
**Icon idea:** a Go board with a robot hand placing a stone  
**Sources:** [145] [146]

### Reward Models & Verifiers  `reward-models`
Models or programs that score answers, providing the signal that RL training chases. *(since ~2017 · **hot**)*  
**Sub-terms:** reward model, verifier, process reward model, outcome reward, reward hacking, LLM judge  
**Connections:** is central to → RLHF (Reinforcement Learning from Human Feedback); provides checks for → RL with Verifiable Rewards (RLVR); can be gamed, a problem for → AI Alignment  
**Icon idea:** a judge's scorecard held up beside a robot's answer  
**Sources:** [147]

## Robotics & Embodied AI

*Stage: embodied.* AI with a body: arms, legs, cars and humanoids that sense and act in the physical world.

### Robotics Basics  `robotics`
Machines with sensors, motors and control software that act in the physical world. *(since ~1961)*  
**Sub-terms:** sensors, actuators, kinematics, control loops, PID control, end effector, human-robot interaction, cobots  
**Connections:** sees through → Computer Vision; learns with → Reinforcement Learning; is directed by → Planning & Scheduling  
**Linked from:** Computer Vision, Planning & Scheduling, Reinforcement Learning, Robot Manipulation, Video Understanding, World Models  
**Icon idea:** an industrial robot arm on a base with a camera on top  
**Sources:** [148] [149]

### Robot Manipulation  `manipulation`
Robots grasping and handling objects: folding laundry, picking parts, using tools. *(since ~1961 · **hot**)*  
**Sub-terms:** grasping, dexterous hands, pick-and-place, tactile sensing, bimanual manipulation  
**Connections:** is learned by → Imitation Learning; is driven by → Robot Foundation Models (VLAs); is a core skill of → Robotics Basics; is guided by → Multimodal Models  
**Linked from:** Humanoid Robots, Imitation Learning  
**Icon idea:** a robot hand gently folding a T-shirt  
**Sources:** [150]

### Legged Locomotion  `locomotion`
Robots walking, running and balancing on legs over rough ground. *(since ~1980)*  
**Sub-terms:** walking, quadrupeds, balance, legged robots, whole-body control  
**Connections:** is trained by → Simulation & Sim-to-Real; enables → Humanoid Robots; is learned with → Reinforcement Learning  
**Linked from:** Humanoid Robots, Simulation & Sim-to-Real  
**Icon idea:** a four-legged robot dog trotting over rocks  
**Sources:** [151]

### Humanoid Robots  `humanoid-robots`
Human-shaped robots designed to work in spaces built for people. *(since ~1973 · **hot**)*  
**Sub-terms:** humanoid, general-purpose robot, teleoperation, whole-body control, robot fleets  
**Connections:** is controlled by → Robot Foundation Models (VLAs); needs → Legged Locomotion; needs → Robot Manipulation; is trained in → World Models; could reshape labour in → AI & Society: Work, Economy & Ethics  
**Linked from:** Legged Locomotion, Robot Foundation Models (VLAs)  
**Icon idea:** a humanoid robot carrying a box in a warehouse  
**Sources:** [152]

### Autonomous Vehicles & Drones  `self-driving`
Cars, trucks and drones that drive or fly themselves. *(since ~1986 · **hot**)*  
**Sub-terms:** self-driving car, robotaxi, lidar, radar, perception-planning-control, end-to-end driving, drones, levels of autonomy  
**Connections:** depends on → Detection & Segmentation; uses → Navigation & Mapping (SLAM); is regulated by → AI Governance & Regulation  
**Linked from:** 3D Vision & Reconstruction, Detection & Segmentation, Navigation & Mapping (SLAM)  
**Icon idea:** a car with radar rings around it on a road  
**Sources:** [153]

### Navigation & Mapping (SLAM)  `slam-navigation`
How a robot builds a map of a new place while keeping track of where it is. *(since ~1986)*  
**Sub-terms:** SLAM, localisation, mapping, path planning, odometry  
**Connections:** shares methods with → 3D Vision & Reconstruction; plans paths with → Search & Pathfinding; is used by → Autonomous Vehicles & Drones  
**Linked from:** 3D Vision & Reconstruction, Autonomous Vehicles & Drones  
**Icon idea:** a robot vacuum drawing a floor plan as it moves  
**Sources:** [154]

### Imitation Learning  `imitation-learning`
Robots learning by copying demonstrations, from people teleoperating them or from videos. *(since ~1989 · **hot**)*  
**Sub-terms:** demonstrations, behaviour cloning, teleoperation, learning from video, diffusion policy  
**Connections:** trains → Robot Foundation Models (VLAs); teaches → Robot Manipulation; is a kind of → Supervised Learning  
**Linked from:** Robot Foundation Models (VLAs), Robot Manipulation  
**Icon idea:** a person moving a controller while a robot copies the motion  
**Sources:** [155]

### Simulation & Sim-to-Real  `sim-to-real`
Training robots in fast virtual worlds, then transferring the skills to real machines. *(since ~2017)*  
**Sub-terms:** physics simulator, MuJoCo, Isaac Sim, domain randomisation, digital twin, reality gap  
**Connections:** is boosted by → World Models; trains → Legged Locomotion; runs on → GPUs  
**Linked from:** 3D & Scene Generation, Legged Locomotion  
**Icon idea:** a robot stepping out of a computer screen into a real room  
**Sources:** [156] [157]

### Robot Foundation Models (VLAs)  `vla-models`
Big models that turn camera images and spoken instructions directly into robot actions. *(since ~2023 · **hot**)*  
**Sub-terms:** vision-language-action (VLA), RT-2, pi-zero, Gemini Robotics, embodied reasoning, cross-embodiment  
**Connections:** extends → Multimodal Models; controls → Humanoid Robots; is trained by → Imitation Learning  
**Linked from:** Humanoid Robots, Imitation Learning, Multimodal Models, Robot Manipulation  
**Icon idea:** a robot arm with a speech bubble 'pick up the apple' and an eye icon  
**Sources:** [158] [159]

## Safety, Security & Society

*Stage: safety.* Making AI do what we intend, understanding its insides, defending it from attack, and the rules and ethics around it.

### AI Alignment  `ai-alignment`
Making AI systems pursue the goals their designers and users actually intend, even as they get more capable. *(since ~2016 · **hot**)*  
**Sub-terms:** outer alignment, inner alignment, specification gaming, reward hacking, goal misgeneralisation, scalable oversight, sycophancy, deceptive alignment  
**Connections:** uses → RLHF (Reinforcement Learning from Human Feedback); is checked by → Interpretability; addresses → AGI, Superintelligence & Catastrophic Risk  
**Linked from:** AGI, Superintelligence & Catastrophic Risk, Hallucination, Human-AI Interaction, Interpretability, RLAIF & Constitutional AI, RLHF (Reinforcement Learning from Human Feedback), Reward Models & Verifiers  
**Icon idea:** a compass needle lining up with a target flag  
**Sources:** [160] [161]

### Interpretability  `interpretability`
Looking inside a model to understand how it works, finding the features and circuits behind its answers. *(since ~2016 · **hot**)*  
**Sub-terms:** mechanistic interpretability, features, circuits, sparse autoencoders, superposition, probes, attribution graphs, explainable AI (XAI), SHAP, saliency maps  
**Connections:** verifies → AI Alignment; studies → Attention; borrows sparse autoencoders from → Autoencoders & VAEs  
**Linked from:** AI Alignment, Attention, Autoencoders & VAEs  
**Icon idea:** a magnifying glass over a glowing network revealing labelled parts  
**Sources:** [162] [163]

### AI Control & Monitoring  `ai-control`
Keeping AI safe even if it might be misaligned: watching its reasoning and limiting what it can do. *(since ~2023 · **hot**)*  
**Sub-terms:** CoT monitoring, untrusted models, trusted monitoring, sabotage evaluations, audit logs, oversight  
**Connections:** monitors → Chain of Thought; relies on → Sandboxes & Agent Environments; constrains → AI Agents  
**Linked from:** Chain of Thought  
**Icon idea:** a control room with a supervisor watching a robot on a screen  
**Sources:** [164] [111]

### Frontier Safety & Dangerous-capability Evals  `frontier-safety`
Testing the most powerful models for risks like bioweapons help, cyberattacks or escaping control before release. *(since ~2023 · **hot**)*  
**Sub-terms:** dangerous-capability evaluations, responsible scaling policy, frontier safety framework, red teaming, bio / cyber / autonomy evals, AI safety institutes, system cards  
**Connections:** is built on → Evals; tests → Frontier Models & Labs; informs → AI Governance & Regulation  
**Linked from:** AI for Cybersecurity, Evals, Frontier Models & Labs, Research Agents & Automated AI R&D  
**Icon idea:** a lab test bench with a robot behind glass and warning labels  
**Sources:** [165] [111]

### AI Security: Jailbreaks & Prompt Injection  `ai-security`
Attacks on AI systems: tricking models into breaking rules, hiding commands in data, or poisoning training. *(since ~2013 · **hot**)*  
**Sub-terms:** jailbreak, prompt injection, data poisoning, adversarial examples, backdoors, model theft, red teaming  
**Connections:** is countered by → Guardrails & Content Moderation; threatens → Computer & Browser Use; targets → Model Context Protocol (MCP)  
**Linked from:** AI for Cybersecurity, Computer & Browser Use, Guardrails & Content Moderation, Model Context Protocol (MCP), Sandboxes & Agent Environments  
**Icon idea:** a padlock on a robot with a sneaky note slipped into its document stack  
**Sources:** [166] [167] [168]

### Fairness & Bias  `fairness-bias`
Making sure AI doesn't treat people unfairly because of patterns in its training data. *(since ~2016)*  
**Sub-terms:** algorithmic bias, disparate impact, fairness metrics, debiasing, representation harms, audits  
**Connections:** inherits bias from → Training Data; matters in credit decisions in → AI in Finance; is required by → AI Governance & Regulation  
**Linked from:** AI in Finance, Causal Inference, Face & Biometric Recognition, Medical Imaging & Diagnosis  
**Icon idea:** a balance scale with different figures on each pan  
**Sources:** [169] [170]

### Privacy & Data Protection  `privacy`
Protecting personal information used to train or fed into AI systems. *(since ~2006)*  
**Sub-terms:** differential privacy, federated learning, training-data extraction, machine unlearning, GDPR, PII, on-device processing  
**Connections:** is a risk in → Training Data; is helped by → Local & On-device AI; is threatened by → Face & Biometric Recognition  
**Linked from:** Clinical & Health AI, Face & Biometric Recognition, Local & On-device AI, Training Data  
**Icon idea:** a closed envelope with a shield and a keyhole  
**Sources:** [171] [172]

### AI Governance & Regulation  `ai-governance`
Laws, standards and institutions that set rules for building and using AI. *(since ~2019 · **hot**)*  
**Sub-terms:** EU AI Act, GPAI Code of Practice, high-risk AI systems, compute thresholds, NIST AI RMF, ISO/IEC 42001, export controls, model cards  
**Connections:** regulates → Frontier Models & Labs; controls via export rules → Chips & Semiconductor Supply Chain; decides → Copyright & Data Rights  
**Linked from:** AI & Society: Work, Economy & Ethics, AI in Finance, AI in Law, Autonomous Vehicles & Drones, Chips & Semiconductor Supply Chain, Copyright & Data Rights, Deepfakes & Content Provenance, Face & Biometric Recognition, Fairness & Bias, Frontier Safety & Dangerous-capability Evals  
**Icon idea:** a government building with a gavel and a robot holding a rulebook  
**Sources:** [128] [173] [50]

### Copyright & Data Rights  `copyright`
Who owns the data AI learns from and the content it makes; the subject of many lawsuits. *(since ~2023)*  
**Sub-terms:** fair use, training-data licensing, opt-outs, robots.txt, lawsuits, attribution  
**Connections:** governs use of → Training Data; affects → Creative Work & Media; is shaped by → AI Governance & Regulation  
**Linked from:** AI Governance & Regulation, AI Search & Answer Engines, Creative Work & Media, Image Generation & Editing, Music & Audio Generation, Training Data  
**Icon idea:** a copyright symbol stamped on a book being fed into a robot  
**Sources:** [174]

### Deepfakes & Content Provenance  `deepfakes`
Realistic fake images, voices and videos, and the tools for labelling and detecting AI content. *(since ~2017)*  
**Sub-terms:** deepfake, misinformation, watermarking, SynthID, C2PA, content credentials, detection  
**Connections:** is produced by → Video Generation; is regulated by → AI Governance & Regulation; is produced by → Voice AI & Speech Synthesis  
**Linked from:** GANs (Generative Adversarial Networks), Video Generation, Voice AI & Speech Synthesis  
**Icon idea:** two identical faces, one with a small watermark tag  
**Sources:** [175] [176]

### AI & Society: Work, Economy & Ethics  `societal-impact`
How AI changes jobs, the economy, power and daily life, and the ethical questions that raises. *(since ~2016 · **hot**)*  
**Sub-terms:** jobs and automation, productivity, AI adoption, environmental footprint, concentration of power, AI ethics, accountability  
**Connections:** has costs measured in → Energy & Power for AI; is driven by → Business & Enterprise AI; is debated in → AI Governance & Regulation  
**Linked from:** AI in Education, Business & Enterprise AI, Energy & Power for AI, Humanoid Robots, Recommender Systems  
**Icon idea:** a town square of people with a robot among them and a balance scale  
**Sources:** [75]

### Human-AI Interaction  `human-ai-interaction`
How people use, trust and rely on AI, and designing systems that keep humans in control. *(since ~1990)*  
**Sub-terms:** trust and overreliance, explanations, human in the loop, AI companions, UX for AI, multi-turn reliability  
**Connections:** studies → Chat Assistants; informs → AI Alignment; shapes → AI in Education  
**Linked from:** AI in Education, Chat Assistants  
**Icon idea:** a person and a robot shaking hands across a desk  
**Sources:** [177] [178]

### AGI, Superintelligence & Catastrophic Risk  `agi-risk`
Debates over AI matching or surpassing humans across the board, when that might happen and how to keep it safe. *(since ~2000 · **hot**)*  
**Sub-terms:** AGI, superintelligence, timelines, loss of control, existential risk, intelligence explosion  
**Connections:** motivates → AI Alignment; is linked to recursive improvement in → Research Agents & Automated AI R&D; continues → History & Philosophy of AI  
**Linked from:** AI Alignment, History & Philosophy of AI  
**Icon idea:** a fork in a road under a big question mark in the sky  
**Sources:** [179] [50]

## Infrastructure & Compute

*Stage: infrastructure.* The machinery: chips, data centres, power, networking, distributed training, frameworks and the open-weight ecosystem.

### GPUs  `gpu`
Graphics chips repurposed to do thousands of calculations at once; the engine of modern AI. *(since ~2007 · **hot**)*  
**Sub-terms:** NVIDIA H100 / B200 / GB300, tensor cores, CUDA, HBM memory, FLOPS, bf16 / FP8, GPU memory  
**Connections:** is connected for → Distributed Training; fills → Data Centres; runs → Inference  
**Linked from:** Chips & Semiconductor Supply Chain, Convolutional Neural Networks (CNNs), GPU Kernels & Compilers, Inference, Linear Algebra, Model Serving & Inference Engines, Networking & Interconnect, Neural Networks, Quantisation & Compression, Simulation & Sim-to-Real, TPUs & Custom AI Chips, Transformer  
**Icon idea:** a graphics card with a fan and gold connector pins  
**Sources:** [180] [181]

### TPUs & Custom AI Chips  `ai-accelerators`
Chips designed only for AI maths, such as Google's TPUs, Amazon's Trainium and inference chips. *(since ~2016 · **hot**)*  
**Sub-terms:** TPU, Trainium / Inferentia, ASIC, NPU, wafer-scale chips, inference chips  
**Connections:** competes with → GPUs; fills → Data Centres; is programmed via → Deep Learning Frameworks; serves cheaply → Inference; trains models in → Pretraining  
**Linked from:** Chips & Semiconductor Supply Chain  
**Icon idea:** a square chip covered in a grid of tiny matrix-multiply tiles  
**Sources:** [182]

### Chips & Semiconductor Supply Chain  `chip-supply-chain`
How AI chips are made: a few companies, ultra-precise machines and scarce memory, all geopolitically sensitive. *(since ~1959 · **hot**)*  
**Sub-terms:** TSMC, EUV lithography, ASML, HBM supply, advanced packaging, export controls  
**Connections:** manufactures → GPUs; is controlled by → AI Governance & Regulation; manufactures → TPUs & Custom AI Chips  
**Linked from:** AI Governance & Regulation, Constraint Satisfaction & Optimisation Solvers  
**Icon idea:** a silicon wafer covered in tiny chips beside a lithography machine  
**Sources:** [50]

### Data Centres  `data-centres`
Giant buildings full of GPU racks, cooling and power where models are trained and served. *(since ~2006 · **hot**)*  
**Sub-terms:** server racks, liquid cooling, gigawatt campuses, AI factory, hyperscalers, neoclouds, GPU rental, colocation  
**Connections:** consumes → Energy & Power for AI; is wired by → Networking & Interconnect; hosts → Pretraining  
**Linked from:** Cloud Deployment, Energy & Power for AI, Frontier Models & Labs, GPUs, Networking & Interconnect, Scaling Laws, TPUs & Custom AI Chips  
**Icon idea:** a long building of server racks with cooling pipes on the roof  
**Sources:** [50] [51]

### Energy & Power for AI  `energy`
Electricity to run AI data centres, now a major constraint and a climate concern. *(since ~2023 · **hot**)*  
**Sub-terms:** power demand, grid connections, nuclear and gas deals, power usage effectiveness (PUE), water use  
**Connections:** powers → Data Centres; adds environmental cost to → AI & Society: Work, Economy & Ethics; is weighed against → Weather & Climate  
**Linked from:** AI & Society: Work, Economy & Ethics, Data Centres, Materials Discovery  
**Icon idea:** a power station with cables running to a server building  
**Sources:** [183]

### Networking & Interconnect  `networking`
Super-fast links between chips and racks so thousands of GPUs can act like one giant computer. *(since ~2014)*  
**Sub-terms:** NVLink, InfiniBand, Ethernet for AI, scale-up vs scale-out, bandwidth, optical interconnect  
**Connections:** enables → Distributed Training; connects → GPUs; wires → Data Centres; links multi-GPU → Model Serving & Inference Engines  
**Linked from:** Data Centres, Distributed Training  
**Icon idea:** bundles of glowing cables between server racks  
**Sources:** [184]

### Distributed Training  `distributed-training`
Splitting one training run across thousands of chips, so huge models finish in weeks instead of centuries. *(since ~2012)*  
**Sub-terms:** data parallelism, tensor parallelism, pipeline parallelism, FSDP / ZeRO, sharding, mixed precision, fault tolerance, checkpointing  
**Connections:** makes possible → Pretraining; depends on → Networking & Interconnect; is built into → Deep Learning Frameworks  
**Linked from:** GPUs, Networking & Interconnect, Optimisation & Gradient Descent, Pretraining  
**Icon idea:** one big puzzle being assembled by many GPUs at once  
**Sources:** [185] [186]

### Deep Learning Frameworks  `frameworks`
Software libraries such as PyTorch and JAX that let researchers build and train models in a few lines of code. *(since ~2015)*  
**Sub-terms:** PyTorch, JAX, TensorFlow, Keras, autograd, eager vs compiled  
**Connections:** automates → Backpropagation; compiles to → GPU Kernels & Compilers; publishes to → Model Hubs & Open-source Tooling  
**Linked from:** Backpropagation, Distributed Training, Model Hubs & Open-source Tooling, TPUs & Custom AI Chips  
**Icon idea:** a toolbox with a flame (PyTorch-like) and gears  
**Sources:** [187] [188]

### GPU Kernels & Compilers  `gpu-kernels`
Low-level code that squeezes maximum speed from chips for operations like attention. *(since ~2007)*  
**Sub-terms:** CUDA kernels, Triton, FlashAttention, XLA, torch.compile, kernel fusion  
**Connections:** speeds up → Attention; programs → GPUs; accelerates → Inference  
**Linked from:** Deep Learning Frameworks  
**Icon idea:** a tiny engine block being tuned with a wrench on a chip  
**Sources:** [189] [190]

### Model Hubs & Open-source Tooling  `model-hubs`
Online libraries like Hugging Face where millions of models and datasets are shared and downloaded. *(since ~2016)*  
**Sub-terms:** Hugging Face Hub, Transformers library, datasets, model cards, safetensors, Spaces  
**Connections:** distributes → Open-weight Models; builds on → Deep Learning Frameworks; supports → Fine-tuning  
**Linked from:** Deep Learning Frameworks  
**Icon idea:** a library shelf of labelled model boxes with a smiley-face sign  
**Sources:** [191] [192]

### Open-weight Models  `open-weight-models`
Models whose weights anyone can download, run and modify, such as Llama, Qwen, DeepSeek and Mistral. *(since ~2023 · **hot**)*  
**Sub-terms:** open weights vs open source, Llama, Qwen, DeepSeek, Mistral, Gemma, gpt-oss, model licences  
**Connections:** runs as → Local & On-device AI; is customised with → LoRA & Efficient Fine-tuning; closely trails → Frontier Models & Labs  
**Linked from:** LoRA & Efficient Fine-tuning, Local & On-device AI, Mixture of Experts (MoE), Model Hubs & Open-source Tooling, Preference Optimisation (DPO)  
**Icon idea:** an open box of weights (dumbbell discs) with a download arrow  
**Sources:** [114] [75]

### Local & On-device AI  `local-ai`
Running models on your own laptop or phone, privately and offline. *(since ~2023 · **hot**)*  
**Sub-terms:** on-device AI, edge AI, llama.cpp, Ollama, MLX, NPU, small language models  
**Connections:** depends on → Quantisation & Compression; protects → Privacy & Data Protection; runs → Open-weight Models  
**Linked from:** Knowledge Distillation, Open-weight Models, Privacy & Data Protection, Quantisation & Compression  
**Icon idea:** a laptop and phone each with a small robot inside the screen  
**Sources:** [193] [194]

## Applied AI

*Stage: applied.* Where AI meets the world: science, health, code, education, finance, law, creative work and business.

### Protein Structure & Design  `protein-structure`
Predicting the 3D shape of proteins from their sequence, and designing new ones; won the 2024 Chemistry Nobel. *(since ~2020 · **hot**)*  
**Sub-terms:** AlphaFold, protein folding, protein design, RFdiffusion, structure prediction, Nobel Prize 2024  
**Connections:** accelerates → Drug Discovery; is powered by → Transformer; designs with → Diffusion Models  
**Linked from:** AI for Science, Drug Discovery  
**Icon idea:** a curly ribbon protein structure in rainbow colours  
**Sources:** [195] [196]

### Drug Discovery  `drug-discovery`
Using AI to find and design new medicines faster, with AI-designed drugs now in late clinical trials. *(since ~2018 · **hot**)*  
**Sub-terms:** virtual screening, molecule generation, target discovery, clinical trials, ADMET prediction  
**Connections:** feeds → Clinical & Health AI; uses → Graph Neural Networks; builds on → Protein Structure & Design  
**Linked from:** Clinical & Health AI, Graph Neural Networks, Protein Structure & Design  
**Icon idea:** a pill capsule beside a molecule model and a test tube  
**Sources:** [50]

### Materials Discovery  `materials-discovery`
Using AI to propose and test new materials for batteries, solar cells and chips. *(since ~2020)*  
**Sub-terms:** crystal structure prediction, GNoME, self-driving labs, catalysts, materials simulation  
**Connections:** uses → Graph Neural Networks; is a branch of → AI for Science; could improve → Energy & Power for AI  
**Linked from:** Graph Neural Networks  
**Icon idea:** a glowing crystal lattice in a lab flask  
**Sources:** [197]

### AI for Maths  `ai-for-maths`
AI that solves olympiad problems, proves theorems and helps discover new mathematics. *(since ~2023 · **hot**)*  
**Sub-terms:** AlphaProof, AlphaGeometry, IMO gold medal, Lean proofs, FunSearch, AlphaEvolve, open problems  
**Connections:** uses → Theorem Proving & Formal Verification; is driven by → Reasoning Models; uses → Evolutionary Computation  
**Linked from:** Evolutionary Computation, Reasoning Models, Theorem Proving & Formal Verification  
**Icon idea:** a chalkboard of equations with a robot hand holding chalk  
**Sources:** [198] [50]

### Weather & Climate  `weather-climate`
AI weather models that forecast faster and often more accurately than traditional supercomputer simulations. *(since ~2022)*  
**Sub-terms:** GraphCast, GenCast, weather forecasting, climate modelling, nowcasting, extreme events  
**Connections:** is powered by → Graph Neural Networks; is a branch of → AI for Science; uses → Diffusion Models  
**Linked from:** Energy & Power for AI, Graph Neural Networks  
**Icon idea:** a globe with swirling cloud bands and a thermometer  
**Sources:** [199]

### AI for Science  `ai-for-science`
AI as a lab partner across physics, chemistry, biology and astronomy: simulating, analysing and proposing experiments. *(since ~2016 · **hot**)*  
**Sub-terms:** scientific machine learning, physics-informed networks, fusion plasma control, particle physics, astronomy, self-driving labs  
**Connections:** is accelerated by → Research Agents & Automated AI R&D; includes → Protein Structure & Design; uses → Graph Neural Networks  
**Linked from:** Materials Discovery, Research Agents & Automated AI R&D, Weather & Climate  
**Icon idea:** a microscope, telescope and atom symbol arranged around a robot  
**Sources:** [200]

### Medical Imaging & Diagnosis  `medical-imaging`
AI reading X-rays, scans and slides to spot disease, used in hundreds of approved medical devices. *(since ~2016)*  
**Sub-terms:** radiology AI, pathology, retinal scans, FDA-cleared devices, screening  
**Connections:** applies → Computer Vision; is part of → Clinical & Health AI; must check for → Fairness & Bias  
**Linked from:** Computer Vision  
**Icon idea:** an X-ray of a chest with a highlighted box  
**Sources:** [201]

### Clinical & Health AI  `clinical-ai`
AI helping doctors and patients: note-taking scribes, triage, medical Q&A and genomics. *(since ~1972 · **hot**)*  
**Sub-terms:** ambient AI scribes, clinical decision support, medical chatbots, triage, genomics, electronic health records  
**Connections:** is powered by → Large Language Models (LLMs); is constrained by → Privacy & Data Protection; links to → Drug Discovery  
**Linked from:** Causal Inference, Drug Discovery, Expert Systems, Medical Imaging & Diagnosis  
**Icon idea:** a stethoscope wrapped around a tablet showing a chat  
**Sources:** [75]

### Code Generation & Software Engineering  `code-generation`
AI writing, explaining, reviewing and fixing code; one of the biggest real uses of AI. *(since ~2021 · **hot**)*  
**Sub-terms:** code completion, GitHub Copilot, code review, vibe coding, SWE-bench, test generation, code models  
**Connections:** is automated by → Coding Agents; is trained with → RL with Verifiable Rewards (RLVR); is powered by → Large Language Models (LLMs)  
**Linked from:** Coding Agents  
**Icon idea:** a code editor window with lines appearing next to a cursor  
**Sources:** [202] [75]

### AI in Education  `education`
AI tutors, study helpers and grading tools, and the debate about cheating and learning. *(since ~1960)*  
**Sub-terms:** AI tutors, personalised learning, homework help, academic integrity, AI literacy  
**Connections:** is delivered by → Chat Assistants; raises questions of → Human-AI Interaction; is part of → AI & Society: Work, Economy & Ethics  
**Linked from:** Human-AI Interaction  
**Icon idea:** a graduation cap on a laptop with a chat bubble  
**Sources:** [75]

### AI in Finance  `finance`
Fraud detection, credit scoring, trading and risk models; finance was an early heavy user of ML. *(since ~1980)*  
**Sub-terms:** fraud detection, credit scoring, algorithmic trading, risk modelling, anti-money laundering  
**Connections:** is powered by → Classic ML Algorithms; must address → Fairness & Bias; is regulated by → AI Governance & Regulation  
**Linked from:** Classic ML Algorithms, Fairness & Bias  
**Icon idea:** a coin stack beside a line chart and a shield  
**Sources:** [203]

### AI in Law  `legal`
AI for contract review, legal research and drafting, and the hazards of invented case citations. *(since ~1980)*  
**Sub-terms:** contract review, legal research, e-discovery, legal drafting, fake citations  
**Connections:** is powered by → Retrieval-Augmented Generation (RAG); is endangered by → Hallucination; overlaps → AI Governance & Regulation  
**Icon idea:** a gavel resting on a stack of documents with a magnifying glass  
**Sources:** [75]

### Creative Work & Media  `creative-work`
AI in art, writing, film, music, design and games, as a tool and as a disruption. *(since ~2018 · **hot**)*  
**Sub-terms:** AI art, AI-assisted writing, film and VFX, game development, design tools, creator economy  
**Connections:** uses → Image Generation & Editing; is shaped by → Copyright & Data Rights; is transformed by → Generative AI  
**Linked from:** 3D & Scene Generation, Copyright & Data Rights, Generative AI, Image Generation & Editing, Music & Audio Generation  
**Icon idea:** a painter's palette with a robot brush and a film reel  
**Sources:** [200]

### Recommender Systems  `recommender-systems`
The AI behind feeds, shopping suggestions and ads, quietly the most widely used AI of all. *(since ~1992)*  
**Sub-terms:** collaborative filtering, ranking, personalisation, feeds, ad targeting, two-tower models  
**Connections:** uses → Embeddings; is powered by → Classic ML Algorithms; shapes → AI & Society: Work, Economy & Ethics  
**Linked from:** Classic ML Algorithms, Unsupervised Learning  
**Icon idea:** a phone feed with thumbs-up icons and a 'you might like' arrow  
**Sources:** [204]

### Business & Enterprise AI  `enterprise-ai`
AI inside companies: customer support bots, document processing, analytics and office copilots. *(since ~2016 · **hot**)*  
**Sub-terms:** customer support bots, office copilots, workflow automation, forward-deployed engineers, AI adoption, ROI  
**Connections:** is powered by → Retrieval-Augmented Generation (RAG); is increasingly done by → AI Agents; changes work in → AI & Society: Work, Economy & Ethics  
**Linked from:** AI & Society: Work, Economy & Ethics, OCR & Document Understanding  
**Icon idea:** an office desk with a robot assistant answering a headset call  
**Sources:** [50] [75]

### AI for Cybersecurity  `ai-cybersecurity`
AI finding software vulnerabilities and detecting attacks, and attackers using AI too. *(since ~2016 · **hot**)*  
**Sub-terms:** vulnerability discovery, threat detection, malware analysis, automated patching, AI-enabled attacks  
**Connections:** is distinct from but linked to → AI Security: Jailbreaks & Prompt Injection; is done by → Coding Agents; is evaluated by → Frontier Safety & Dangerous-capability Evals  
**Icon idea:** a shield with a bug under a magnifying glass  
**Sources:** [111]

### AI Search & Answer Engines  `ai-search`
Search that answers questions directly with cited summaries instead of a list of links. *(since ~2022 · **hot**)*  
**Sub-terms:** answer engines, AI Overviews, Perplexity, search grounding, citations  
**Connections:** is powered by → Retrieval-Augmented Generation (RAG); is powered by → Large Language Models (LLMs); raises questions of → Copyright & Data Rights  
**Linked from:** Retrieval-Augmented Generation (RAG)  
**Icon idea:** a search bar with an answer card and citation tags underneath  
**Sources:** [90]

## Coverage check against the user's 11 requirements

| Requirement | Where it lives |
|---|---|
| 1. Core research / creating models | Foundations (maths, learning theory, optimisation), Architectures (CNN, RNN/LSTM, Transformer, MoE, SSMs, autoencoders, GNNs, diffusion LMs), Pretraining (data, tokens, pretraining, scaling laws, synthetic data) |
| 2. Shaping behaviour | Post-training region: post-training, fine-tuning, LoRA, RLHF, RLAIF/Constitutional AI, DPO, RLVR, prompting, sampling (temperature), distillation, evals, benchmarks, hallucination; alignment in Safety |
| 3. AI engineering / production | Engineering region: inference, serving (batching, speculative decoding), KV cache, quantisation, model APIs (latency/cost/pricing), cloud deployment, context window, context engineering, RAG, vector DBs, observability, guardrails, MLOps, chat assistants |
| 4. Agentic layer | Agents region: agents, tool use / function calling, harness, MCP, memory, planning, multi-agent (A2A), computer use, coding agents, sandboxes, agent skills, frameworks, research agents |
| 5. Perception & generation | Perception (vision, detection, ViT, OCR, video, 3D, speech, voice, multimodal, NLP, translation, faces) and Generation (GANs, diffusion, image, video, 3D, music, world models) |
| 6. Reasoning & RL | Reasoning region: RL, deep RL, reasoning models, chain of thought, test-time compute, MCTS, game playing, reward models (RLVR sits in Shaping) |
| 7. Robotics & embodied | Robotics region: basics, manipulation, locomotion, humanoids, autonomous vehicles, SLAM, imitation learning, sim-to-real, VLAs |
| 8. Safety, security, fairness, privacy, governance | Safety region: alignment, interpretability, control, frontier safety evals, security, fairness, privacy, governance, copyright, deepfakes, society, human-AI interaction, AGI risk |
| 9. Infrastructure | Infrastructure region: GPUs, TPUs/accelerators, chip supply chain, data centres, energy, networking, distributed training, frameworks, kernels, model hubs, open-weight models, local AI |
| 10. Applied AI | Applied region: proteins, drugs, materials, maths, weather, science, medical imaging, clinical AI, code, education, finance, law, creative work, recommenders, enterprise, cybersecurity, AI search |
| 11. Classical / symbolic & history | Classical region: history & philosophy, search, logic & KR, expert systems, planning, solvers, theorem proving, evolutionary computation, game theory; classic ML (SVMs, trees) in Foundations |

## Term index: where every sub-term lives

Alphabetical list of sub-terms and the topic card they appear on. Use it to check that a word has a home before adding a new icon.

- **1M-token context**: Context Window
- **3D & Scene Generation**: (own icon)
- **3D Gaussian splat generation**: 3D & Scene Generation
- **3D Vision & Reconstruction**: (own icon)
- **A* search**: Search & Pathfinding
- **A/B testing**: Evals
- **academic integrity**: AI in Education
- **accountability**: AI & Society: Work, Economy & Ethics
- **accuracy**: Supervised Learning
- **action recognition**: Video Understanding
- **activation function**: Neural Networks
- **actor-critic**: Deep Reinforcement Learning
- **actuators**: Robotics Basics
- **ad targeting**: Recommender Systems
- **Adam**: Optimisation & Gradient Descent
- **adapters**: LoRA & Efficient Fine-tuning
- **ADMET prediction**: Drug Discovery
- **advanced packaging**: Chips & Semiconductor Supply Chain
- **adversarial examples**: AI Security: Jailbreaks & Prompt Injection
- **adversarial training**: GANs (Generative Adversarial Networks)
- **agent**: Reinforcement Learning
- **agent communication**: Multi-agent Systems
- **agent evals**: Evals
- **Agent Frameworks & Workflows**: (own icon)
- **Agent Harness & Scaffolding**: (own icon)
- **agent loop**: AI Agents
- **agent loop code**: Agent Harness & Scaffolding
- **Agent Memory**: (own icon)
- **Agent SDK**: Agent Harness & Scaffolding
- **Agent Skills**: (own icon)
- **Agent2Agent (A2A) protocol**: Multi-agent Systems
- **agentic AI**: AI Agents
- **Agentic AI Foundation**: Model Context Protocol (MCP)
- **agentic search**: Retrieval-Augmented Generation (RAG)
- **AGI**: AGI, Superintelligence & Catastrophic Risk
- **AGI, Superintelligence & Catastrophic Risk**: (own icon)
- **AI & Society: Work, Economy & Ethics**: (own icon)
- **AI adoption**: AI & Society: Work, Economy & Ethics, Business & Enterprise AI
- **AI Agents**: (own icon)
- **AI Alignment**: (own icon)
- **AI art**: Creative Work & Media
- **AI avatars**: Video Generation
- **AI companions**: Chat Assistants, Human-AI Interaction
- **AI Control & Monitoring**: (own icon)
- **AI ethics**: AI & Society: Work, Economy & Ethics
- **AI factory**: Data Centres
- **AI feedback**: RLAIF & Constitutional AI
- **AI for Cybersecurity**: (own icon)
- **AI for Maths**: (own icon)
- **AI for Science**: (own icon)
- **AI gateway**: Model APIs
- **AI Governance & Regulation**: (own icon)
- **AI in Education**: (own icon)
- **AI in Finance**: (own icon)
- **AI in Law**: (own icon)
- **AI literacy**: AI in Education
- **AI Overviews**: AI Search & Answer Engines
- **AI safety institutes**: Frontier Safety & Dangerous-capability Evals
- **AI scientist**: Research Agents & Automated AI R&D
- **AI Search & Answer Engines**: (own icon)
- **AI Security: Jailbreaks & Prompt Injection**: (own icon)
- **AI tutors**: AI in Education
- **AI winters**: History & Philosophy of AI
- **AI-assisted writing**: Creative Work & Media
- **AI-enabled attacks**: AI for Cybersecurity
- **AlexNet**: Convolutional Neural Networks (CNNs)
- **algorithmic bias**: Fairness & Bias
- **algorithmic trading**: AI in Finance
- **alpha-beta pruning**: Search & Pathfinding
- **AlphaEvolve**: AI for Maths
- **AlphaFold**: Protein Structure & Design
- **AlphaGeometry**: AI for Maths
- **AlphaGo**: Game-playing AI
- **AlphaProof**: AI for Maths
- **AlphaStar**: Game-playing AI
- **AlphaZero**: Game-playing AI
- **ambient AI scribes**: Clinical & Health AI
- **annotation**: Data Labelling & Human Data
- **anomaly detection**: Unsupervised Learning
- **answer checking**: RL with Verifiable Rewards (RLVR)
- **answer engines**: AI Search & Answer Engines
- **anti-money laundering**: AI in Finance
- **any-to-any**: Multimodal Models
- **API key**: Model APIs
- **approximate nearest neighbour (ANN)**: Vector Databases
- **ARC-AGI**: Benchmarks & Leaderboards
- **artificial life**: Evolutionary Computation
- **artificial neuron**: Neural Networks
- **ASIC**: TPUs & Custom AI Chips
- **ASML**: Chips & Semiconductor Supply Chain
- **assistant persona**: Post-training
- **astronomy**: AI for Science
- **Atari**: Deep Reinforcement Learning
- **Attention**: (own icon)
- **attention heads**: Attention
- **attention weights**: Attention
- **attribution**: Copyright & Data Rights
- **attribution graphs**: Interpretability
- **auctions**: Game Theory & Mechanism Design
- **audio classification**: Speech & Audio Recognition
- **audio tokens**: Music & Audio Generation
- **audit logs**: AI Control & Monitoring
- **audits**: Fairness & Bias
- **Autoencoders & VAEs**: (own icon)
- **autograd**: Deep Learning Frameworks
- **automated AI R&D**: Research Agents & Automated AI R&D
- **automated patching**: AI for Cybersecurity
- **automated theorem prover**: Theorem Proving & Formal Verification
- **automatic differentiation**: Backpropagation
- **automatic speech recognition (ASR)**: Speech & Audio Recognition
- **Autonomous Vehicles & Drones**: (own icon)
- **autonomy**: AI Agents
- **autoresearch**: Research Agents & Automated AI R&D
- **autoscaling**: Model Serving & Inference Engines
- **AWQ**: Quantisation & Compression
- **AWS Bedrock**: Cloud Deployment
- **Azure AI Foundry**: Cloud Deployment
- **backdoors**: AI Security: Jailbreaks & Prompt Injection
- **background agents**: Coding Agents
- **Backpropagation**: (own icon)
- **backward pass**: Backpropagation
- **balance**: Legged Locomotion
- **bandwidth**: Networking & Interconnect
- **base model**: Pretraining
- **base model vs chat model**: Large Language Models (LLMs)
- **batch API**: Model APIs
- **batch size**: Optimisation & Gradient Descent
- **Bayes' theorem**: Probability & Statistics
- **Bayesian networks**: Probabilistic & Bayesian Models
- **beam search**: Sampling & Decoding
- **behaviour cloning**: Imitation Learning
- **benchmark saturation**: Benchmarks & Leaderboards
- **Benchmarks & Leaderboards**: (own icon)
- **best-of-N**: Test-time Compute
- **bf16 / FP8**: GPUs
- **bias**: Neural Networks
- **bias-variance trade-off**: Learning Theory & Generalisation
- **bimanual manipulation**: Robot Manipulation
- **bio / cyber / autonomy evals**: Frontier Safety & Dangerous-capability Evals
- **biometrics**: Face & Biometric Recognition
- **bits**: Information Theory
- **bitter lesson**: History & Philosophy of AI, Scaling Laws
- **BM25**: Retrieval-Augmented Generation (RAG)
- **bottleneck**: Autoencoders & VAEs
- **bounding boxes**: Detection & Segmentation
- **breadth-first search**: Search & Pathfinding
- **browser agents**: Computer & Browser Use
- **Business & Enterprise AI**: (own icon)
- **byte-pair encoding (BPE)**: Tokens & Tokenisation
- **C2PA**: Deepfakes & Content Provenance
- **cache hit**: KV Cache & Prompt Caching
- **calibration**: Hallucination
- **capability frontier**: Frontier Models & Labs
- **catalysts**: Materials Discovery
- **catastrophic forgetting**: Fine-tuning, Transfer, Few-shot & Continual Learning
- **causal graphs**: Causal Inference
- **Causal Inference**: (own icon)
- **cause vs correlation**: Causal Inference
- **Chain of Thought**: (own icon)
- **chain rule**: Backpropagation
- **chain-of-thought prompting**: Prompting & Prompt Engineering
- **character**: RLAIF & Constitutional AI
- **character training**: Post-training
- **Chat Assistants**: (own icon)
- **chat template**: Post-training
- **chatbot**: Chat Assistants
- **ChatGPT**: Chat Assistants
- **checkpointing**: Distributed Training
- **checkpoints**: Pretraining
- **Chinchilla**: Scaling Laws
- **Chinese room**: History & Philosophy of AI
- **Chips & Semiconductor Supply Chain**: (own icon)
- **chosen vs rejected**: Preference Optimisation (DPO)
- **chunked prefill**: Model Serving & Inference Engines
- **chunking**: Retrieval-Augmented Generation (RAG)
- **CI/CD for models**: MLOps & LLMOps
- **circuits**: Interpretability
- **citations**: AI Search & Answer Engines, Hallucination, Retrieval-Augmented Generation (RAG)
- **Classic ML Algorithms**: (own icon)
- **classification**: Supervised Learning
- **classifier-free guidance**: Diffusion Models
- **Claude**: Chat Assistants, Large Language Models (LLMs)
- **Claude Agent SDK**: Agent Frameworks & Workflows
- **Claude Code**: Coding Agents
- **climate modelling**: Weather & Climate
- **Clinical & Health AI**: (own icon)
- **clinical decision support**: Clinical & Health AI
- **clinical trials**: Drug Discovery
- **CLIP**: Multimodal Models
- **closed vs open models**: Frontier Models & Labs
- **Cloud Deployment**: (own icon)
- **clustering**: Unsupervised Learning
- **cobots**: Robotics Basics
- **code completion**: Code Generation & Software Engineering
- **code execution tool**: Tool Use & Function Calling
- **Code Generation & Software Engineering**: (own icon)
- **code models**: Code Generation & Software Engineering
- **code review**: Code Generation & Software Engineering
- **Codex**: Coding Agents
- **Coding Agents**: (own icon)
- **collaborative filtering**: Recommender Systems
- **colocation**: Data Centres
- **combinatorial optimisation**: Constraint Satisfaction & Optimisation Solvers
- **Common Crawl**: Training Data
- **common-sense reasoning**: Logic & Knowledge Representation
- **compaction**: Agent Harness & Scaffolding, Context Engineering
- **compression**: Information Theory
- **compute thresholds**: AI Governance & Regulation
- **compute-optimal training**: Scaling Laws
- **Computer & Browser Use**: (own icon)
- **Computer Vision**: (own icon)
- **concentration of power**: AI & Society: Work, Economy & Ethics
- **confabulation**: Hallucination
- **confounders**: Causal Inference
- **connectors**: Model Context Protocol (MCP)
- **constitution**: RLAIF & Constitutional AI
- **constraint satisfaction**: Constraint Satisfaction & Optimisation Solvers
- **Constraint Satisfaction & Optimisation Solvers**: (own icon)
- **container**: Sandboxes & Agent Environments
- **containers**: Cloud Deployment
- **contamination**: Benchmarks & Leaderboards
- **content credentials**: Deepfakes & Content Provenance
- **content moderation**: Guardrails & Content Moderation
- **context curation**: Context Engineering
- **Context Engineering**: (own icon)
- **context length**: Context Window
- **context rot**: Context Engineering, Context Window
- **Context Window**: (own icon)
- **continual learning**: Transfer, Few-shot & Continual Learning
- **continued pretraining**: Pretraining
- **continuous batching**: Model Serving & Inference Engines
- **contract review**: AI in Law
- **contrastive image-text learning**: Multimodal Models
- **contrastive learning**: Self-supervised Learning
- **control loops**: Robotics Basics
- **ControlNet**: Image Generation & Editing
- **conversation history**: Chat Assistants
- **convolution**: Convolutional Neural Networks (CNNs)
- **Convolutional Neural Networks (CNNs)**: (own icon)
- **cooperative games**: Game Theory & Mechanism Design
- **Copyright & Data Rights**: (own icon)
- **Coq / Rocq**: Theorem Proving & Formal Verification
- **cosine similarity**: Embeddings
- **cost dashboards**: LLM Observability & Monitoring
- **cost per token**: Inference
- **CoT faithfulness**: Chain of Thought
- **CoT monitoring**: AI Control & Monitoring, Chain of Thought
- **counterfactuals**: Causal Inference
- **creative AI**: Generative AI
- **Creative Work & Media**: (own icon)
- **creator economy**: Creative Work & Media
- **credit scoring**: AI in Finance
- **cross-attention**: Attention
- **cross-embodiment**: Robot Foundation Models (VLAs)
- **cross-entropy**: Information Theory
- **cross-validation**: Supervised Learning
- **crowdsourcing**: Data Labelling & Human Data
- **crystal structure prediction**: Materials Discovery
- **CUDA**: GPUs
- **CUDA kernels**: GPU Kernels & Compilers
- **Cursor**: Coding Agents
- **customer support bots**: Business & Enterprise AI
- **DALL-E**: Image Generation & Editing
- **dangerous-capability evaluations**: Frontier Safety & Dangerous-capability Evals
- **Dartmouth workshop (1956)**: History & Philosophy of AI
- **data augmentation**: Computer Vision
- **Data Centres**: (own icon)
- **data contamination**: Training Data
- **data curation**: Training Data
- **data from stronger models**: Synthetic Data
- **Data Labelling & Human Data**: (own icon)
- **data licensing**: Training Data
- **data mixture**: Training Data
- **data parallelism**: Distributed Training
- **data pipelines**: MLOps & LLMOps
- **data poisoning**: AI Security: Jailbreaks & Prompt Injection
- **datasets**: Model Hubs & Open-source Tooling
- **debate**: Multi-agent Systems
- **debiasing**: Fairness & Bias
- **deceptive alignment**: AI Alignment
- **decision tree**: Classic ML Algorithms
- **decode**: Inference
- **decoder**: Transformer
- **decoder-only (GPT-style)**: Transformer
- **dedicated endpoints**: Cloud Deployment
- **deduplication**: Training Data
- **Deep Blue**: Game-playing AI
- **deep learning**: Neural Networks
- **Deep Learning Frameworks**: (own icon)
- **Deep Reinforcement Learning**: (own icon)
- **deep research**: Research Agents & Automated AI R&D
- **deepfake**: Deepfakes & Content Provenance
- **Deepfakes & Content Provenance**: (own icon)
- **DeepSeek**: Open-weight Models
- **DeepSeek-R1**: Reasoning Models
- **demonstrations**: Data Labelling & Human Data, Imitation Learning
- **denoising**: Diffusion Models
- **depth estimation**: 3D Vision & Reconstruction
- **depth-first search**: Search & Pathfinding
- **design tools**: Creative Work & Media
- **detection**: Deepfakes & Content Provenance
- **Detection & Segmentation**: (own icon)
- **dexterous hands**: Robot Manipulation
- **differential privacy**: Privacy & Data Protection
- **Diffusion Language Models**: (own icon)
- **Diffusion Models**: (own icon)
- **diffusion policy**: Imitation Learning
- **diffusion transformer (DiT)**: Diffusion Models
- **digital twin**: Simulation & Sim-to-Real
- **dimensionality reduction**: Unsupervised Learning
- **dimensions**: Embeddings, Linear Algebra
- **DINO**: Vision Transformers & Vision Foundation Models
- **disaggregated prefill/decode**: Model Serving & Inference Engines
- **discriminator**: GANs (Generative Adversarial Networks)
- **disparate impact**: Fairness & Bias
- **Distributed Training**: (own icon)
- **document parsing**: OCR & Document Understanding
- **domain adaptation**: Fine-tuning, Transfer, Few-shot & Continual Learning
- **domain randomisation**: Simulation & Sim-to-Real
- **dot product**: Linear Algebra
- **double descent**: Learning Theory & Generalisation
- **DPO**: Preference Optimisation (DPO)
- **DQN**: Deep Reinforcement Learning
- **drift**: LLM Observability & Monitoring
- **drones**: Autonomous Vehicles & Drones
- **dropout**: Neural Networks
- **Drug Discovery**: (own icon)
- **e-discovery**: AI in Law
- **eager vs compiled**: Deep Learning Frameworks
- **edge AI**: Local & On-device AI
- **electronic health records**: Clinical & Health AI
- **embedding model**: Embeddings
- **Embeddings**: (own icon)
- **embodied reasoning**: Robot Foundation Models (VLAs)
- **emergent abilities**: Large Language Models (LLMs)
- **emotion recognition**: Face & Biometric Recognition
- **encoder**: Transformer
- **encoder / decoder**: Autoencoders & VAEs
- **encoder-only (BERT-style)**: Transformer
- **end effector**: Robotics Basics
- **end-to-end driving**: Autonomous Vehicles & Drones
- **Energy & Power for AI**: (own icon)
- **entropy**: Information Theory
- **environment**: Reinforcement Learning
- **environmental footprint**: AI & Society: Work, Economy & Ethics
- **episodic memory**: Agent Memory
- **epochs**: Pretraining
- **equivariance**: Graph Neural Networks
- **Ethernet for AI**: Networking & Interconnect
- **EU AI Act**: AI Governance & Regulation
- **EUV lithography**: Chips & Semiconductor Supply Chain
- **eval suite**: Evals
- **Evals**: (own icon)
- **Evolutionary Computation**: (own icon)
- **existential risk**: AGI, Superintelligence & Catastrophic Risk
- **experiment tracking**: MLOps & LLMOps
- **expert annotators**: Data Labelling & Human Data
- **Expert Systems**: (own icon)
- **experts**: Mixture of Experts (MoE)
- **explainable AI (XAI)**: Interpretability
- **explanations**: Human-AI Interaction
- **exploration vs exploitation**: Reinforcement Learning
- **export controls**: AI Governance & Regulation, Chips & Semiconductor Supply Chain
- **extended thinking**: Reasoning Models
- **extreme events**: Weather & Climate
- **Face & Biometric Recognition**: (own icon)
- **face detection**: Face & Biometric Recognition
- **face verification**: Face & Biometric Recognition
- **factuality**: Hallucination
- **fair use**: Copyright & Data Rights
- **Fairness & Bias**: (own icon)
- **fairness metrics**: Fairness & Bias
- **fake citations**: AI in Law
- **fault tolerance**: Distributed Training
- **FDA-cleared devices**: Medical Imaging & Diagnosis
- **feature engineering**: Classic ML Algorithms
- **feature extraction**: Computer Vision
- **feature maps**: Convolutional Neural Networks (CNNs)
- **feature store**: MLOps & LLMOps
- **features**: Interpretability
- **federated learning**: Privacy & Data Protection
- **feed-forward layer**: Transformer
- **feedback signals**: LLM Observability & Monitoring
- **feeds**: Recommender Systems
- **few-shot**: Prompting & Prompt Engineering
- **few-shot examples**: Context Engineering
- **few-shot learning**: Transfer, Few-shot & Continual Learning
- **film and VFX**: Creative Work & Media
- **filters / kernels**: Convolutional Neural Networks (CNNs)
- **Fine-tuning**: (own icon)
- **fine-tuning API**: Fine-tuning
- **first-order logic**: Logic & Knowledge Representation
- **fitness function**: Evolutionary Computation
- **FlashAttention**: Attention, GPU Kernels & Compilers
- **FLOPs**: Scaling Laws
- **FLOPS**: GPUs
- **flow matching**: Diffusion Models
- **formal verification**: Theorem Proving & Formal Verification
- **forward pass**: Backpropagation, Inference
- **forward-deployed engineers**: Business & Enterprise AI
- **FP4**: Quantisation & Compression
- **FP8**: Quantisation & Compression
- **fraud detection**: AI in Finance
- **frontier lab**: Frontier Models & Labs
- **Frontier Models & Labs**: (own icon)
- **Frontier Safety & Dangerous-capability Evals**: (own icon)
- **frontier safety framework**: Frontier Safety & Dangerous-capability Evals
- **FSDP / ZeRO**: Distributed Training
- **full fine-tuning**: Fine-tuning
- **function calling**: Tool Use & Function Calling
- **FunSearch**: AI for Maths
- **fusion plasma control**: AI for Science
- **game development**: Creative Work & Media
- **Game Theory & Mechanism Design**: (own icon)
- **Game-playing AI**: (own icon)
- **GANs (Generative Adversarial Networks)**: (own icon)
- **Gaussian processes**: Probabilistic & Bayesian Models
- **Gaussian splatting**: 3D Vision & Reconstruction
- **GDPR**: Privacy & Data Protection
- **Gemini**: Chat Assistants, Large Language Models (LLMs)
- **Gemini Robotics**: Robot Foundation Models (VLAs)
- **Gemma**: Open-weight Models
- **GenCast**: Weather & Climate
- **general-purpose robot**: Humanoid Robots
- **generalisation**: Learning Theory & Generalisation
- **Generative AI**: (own icon)
- **generative model**: Generative AI
- **generator**: GANs (Generative Adversarial Networks)
- **genetic algorithms**: Evolutionary Computation
- **Genie 3**: World Models
- **genomics**: Clinical & Health AI
- **geometric deep learning**: Graph Neural Networks
- **GGUF**: Quantisation & Compression
- **gigawatt campuses**: Data Centres
- **GitHub Copilot**: Code Generation & Software Engineering
- **GNoME**: Materials Discovery
- **goal misgeneralisation**: AI Alignment
- **golden dataset**: Evals
- **Google Vertex AI**: Cloud Deployment
- **GPAI Code of Practice**: AI Governance & Regulation
- **GPQA**: Benchmarks & Leaderboards
- **GPT**: Large Language Models (LLMs)
- **gpt-oss**: Open-weight Models
- **GPTQ**: Quantisation & Compression
- **GPU Kernels & Compilers**: (own icon)
- **GPU memory**: GPUs
- **GPU rental**: Data Centres
- **GPUs**: (own icon)
- **gradient**: Optimisation & Gradient Descent
- **gradient boosting**: Classic ML Algorithms
- **gradient descent**: Optimisation & Gradient Descent
- **gradients**: Backpropagation
- **Graph Neural Networks**: (own icon)
- **graph transformers**: Graph Neural Networks
- **GraphCast**: Weather & Climate
- **graphical models**: Probabilistic & Bayesian Models
- **GraphRAG**: Retrieval-Augmented Generation (RAG)
- **grasping**: Robot Manipulation
- **greedy decoding**: Sampling & Decoding
- **grid connections**: Energy & Power for AI
- **grokking**: Learning Theory & Generalisation
- **grounding**: Hallucination, Retrieval-Augmented Generation (RAG)
- **grouped-query attention**: Attention
- **GRPO**: RL with Verifiable Rewards (RLVR)
- **GRU**: RNNs & LSTMs
- **Guardrails & Content Moderation**: (own icon)
- **GUI agents**: Computer & Browser Use
- **gym**: Sandboxes & Agent Environments
- **Hallucination**: (own icon)
- **handwriting recognition**: OCR & Document Understanding
- **harness**: Agent Harness & Scaffolding
- **harness engineering**: Agent Harness & Scaffolding
- **HBM memory**: GPUs
- **HBM supply**: Chips & Semiconductor Supply Chain
- **heuristics**: Search & Pathfinding
- **hidden Markov models**: Probabilistic & Bayesian Models
- **hidden state**: RNNs & LSTMs
- **hierarchical planning**: Planning & Scheduling
- **high-risk AI systems**: AI Governance & Regulation
- **History & Philosophy of AI**: (own icon)
- **HNSW**: Vector Databases
- **homework help**: AI in Education
- **Hugging Face Hub**: Model Hubs & Open-source Tooling
- **human evaluation**: Evals
- **human in the loop**: AI Agents, Human-AI Interaction
- **human preferences**: RLHF (Reinforcement Learning from Human Feedback)
- **Human-AI Interaction**: (own icon)
- **human-robot interaction**: Robotics Basics
- **Humanity's Last Exam**: Benchmarks & Leaderboards
- **humanoid**: Humanoid Robots
- **Humanoid Robots**: (own icon)
- **hybrid models**: State-Space Models & Linear Attention
- **hybrid search**: Retrieval-Augmented Generation (RAG)
- **hyperparameters**: Optimisation & Gradient Descent
- **hyperscalers**: Data Centres
- **if-then rules**: Expert Systems
- **image classification**: Computer Vision
- **image editing**: Image Generation & Editing
- **Image Generation & Editing**: (own icon)
- **image input**: Multimodal Models
- **image patches**: Vision Transformers & Vision Foundation Models
- **image recognition**: Computer Vision
- **image-to-video**: Video Generation
- **Imagen**: Image Generation & Editing
- **ImageNet**: Data Labelling & Human Data
- **Imitation Learning**: (own icon)
- **IMO gold medal**: AI for Maths
- **in-context learning**: Large Language Models (LLMs), Prompting & Prompt Engineering
- **Inference**: (own icon)
- **inference chips**: TPUs & Custom AI Chips
- **inference compute**: Inference
- **inference engine**: Expert Systems
- **inference-time scaling**: Test-time Compute
- **InfiniBand**: Networking & Interconnect
- **Information Theory**: (own icon)
- **inner alignment**: AI Alignment
- **inpainting**: Image Generation & Editing
- **input filters**: Guardrails & Content Moderation
- **instance segmentation**: Detection & Segmentation
- **InstructGPT**: RLHF (Reinforcement Learning from Human Feedback)
- **instruction tuning**: Fine-tuning, Post-training
- **int4**: Quantisation & Compression
- **int8**: Quantisation & Compression
- **integer programming**: Constraint Satisfaction & Optimisation Solvers
- **intelligence explosion**: AGI, Superintelligence & Catastrophic Risk
- **interactive environments**: World Models
- **Interpretability**: (own icon)
- **interventions**: Causal Inference
- **Isaac Sim**: Simulation & Sim-to-Real
- **Isabelle**: Theorem Proving & Formal Verification
- **ISO/IEC 42001**: AI Governance & Regulation
- **iterative refinement**: Diffusion Language Models
- **jailbreak**: AI Security: Jailbreaks & Prompt Injection
- **JAX**: Deep Learning Frameworks
- **JEPA**: World Models
- **jobs and automation**: AI & Society: Work, Economy & Ethics
- **JSON arguments**: Tool Use & Function Calling
- **just-in-time retrieval**: Context Engineering
- **k-means**: Unsupervised Learning
- **k-nearest neighbours**: Classic ML Algorithms
- **Keras**: Deep Learning Frameworks
- **kernel fusion**: GPU Kernels & Compilers
- **kernel methods**: Classic ML Algorithms
- **key-value cache**: KV Cache & Prompt Caching
- **kinematics**: Robotics Basics
- **KL divergence**: Information Theory
- **KL penalty**: RLHF (Reinforcement Learning from Human Feedback)
- **knowledge base**: Expert Systems
- **knowledge cutoff**: Hallucination, Pretraining
- **Knowledge Distillation**: (own icon)
- **knowledge engineering**: Expert Systems
- **knowledge graphs**: Logic & Knowledge Representation
- **KTO**: Preference Optimisation (DPO)
- **Kubernetes**: Cloud Deployment
- **KV Cache & Prompt Caching**: (own icon)
- **KV cache memory**: KV Cache & Prompt Caching
- **labelling platforms**: Data Labelling & Human Data
- **labels**: Supervised Learning
- **LangChain**: Agent Frameworks & Workflows
- **LangGraph**: Agent Frameworks & Workflows
- **Large Language Models (LLMs)**: (own icon)
- **latency**: Inference
- **latent diffusion**: Diffusion Models
- **latent space**: Autoencoders & VAEs, Embeddings
- **lawsuits**: Copyright & Data Rights
- **layer norm**: Transformer
- **layers**: Neural Networks
- **layout analysis**: OCR & Document Understanding
- **Lean**: Theorem Proving & Formal Verification
- **Lean proofs**: AI for Maths
- **learning from video**: Imitation Learning
- **learning rate**: Optimisation & Gradient Descent
- **Learning Theory & Generalisation**: (own icon)
- **legal drafting**: AI in Law
- **legal research**: AI in Law
- **Legged Locomotion**: (own icon)
- **legged robots**: Legged Locomotion
- **LeNet**: Convolutional Neural Networks (CNNs)
- **levels of autonomy**: Autonomous Vehicles & Drones
- **lidar**: Autonomous Vehicles & Drones
- **likelihood**: Probability & Statistics
- **Linear Algebra**: (own icon)
- **linear attention**: State-Space Models & Linear Attention
- **linear regression**: Classic ML Algorithms
- **lip-sync**: Video Generation
- **liquid cooling**: Data Centres
- **Llama**: Large Language Models (LLMs), Open-weight Models
- **llama.cpp**: Local & On-device AI
- **LlamaIndex**: Agent Frameworks & Workflows
- **LLM judge**: Reward Models & Verifiers
- **LLM Observability & Monitoring**: (own icon)
- **LLM-as-a-judge**: Evals
- **LMArena**: Benchmarks & Leaderboards
- **load balancing**: Mixture of Experts (MoE), Model Serving & Inference Engines
- **Local & On-device AI**: (own icon)
- **localisation**: Navigation & Mapping (SLAM)
- **logging**: LLM Observability & Monitoring
- **Logic & Knowledge Representation**: (own icon)
- **logistic regression**: Classic ML Algorithms
- **logits**: Sampling & Decoding
- **long context**: Context Window
- **long-horizon tasks**: AI Agents
- **long-term memory**: Agent Memory
- **LoRA**: LoRA & Efficient Fine-tuning
- **LoRA & Efficient Fine-tuning**: (own icon)
- **loss curve**: Pretraining
- **loss function**: Optimisation & Gradient Descent
- **loss of control**: AGI, Superintelligence & Catastrophic Risk
- **lost in the middle**: Context Window
- **low-rank matrices**: LoRA & Efficient Fine-tuning
- **low-resource languages**: Machine Translation
- **LSTM**: RNNs & LSTMs
- **machine consciousness**: History & Philosophy of AI
- **Machine Translation**: (own icon)
- **machine unlearning**: Privacy & Data Protection
- **majority voting**: Test-time Compute
- **malware analysis**: AI for Cybersecurity
- **Mamba**: State-Space Models & Linear Attention
- **mapping**: Navigation & Mapping (SLAM)
- **Markov decision process**: Reinforcement Learning
- **masked diffusion**: Diffusion Language Models
- **masked modelling**: Self-supervised Learning
- **Materials Discovery**: (own icon)
- **materials simulation**: Materials Discovery
- **matrix**: Linear Algebra
- **matrix multiplication**: Linear Algebra
- **MCMC**: Probabilistic & Bayesian Models
- **MCP client**: Model Context Protocol (MCP)
- **MCP server**: Model Context Protocol (MCP)
- **mean and variance**: Probability & Statistics
- **mechanism design**: Game Theory & Mechanism Design
- **mechanistic interpretability**: Interpretability
- **medical chatbots**: Clinical & Health AI
- **Medical Imaging & Diagnosis**: (own icon)
- **memorisation**: Learning Theory & Generalisation
- **memory tool**: Agent Memory
- **mesh generation**: 3D & Scene Generation
- **message passing**: Graph Neural Networks
- **messages / chat completions API**: Model APIs
- **meta-learning**: Transfer, Few-shot & Continual Learning
- **metadata filtering**: Vector Databases
- **mid-training**: Pretraining
- **Midjourney**: Image Generation & Editing
- **minimax**: Search & Pathfinding
- **misinformation**: Deepfakes & Content Provenance
- **Mistral**: Open-weight Models
- **mixed precision**: Distributed Training
- **Mixture of Experts (MoE)**: (own icon)
- **MLOps & LLMOps**: (own icon)
- **MLP**: Neural Networks
- **MLX**: Local & On-device AI
- **MMLU**: Benchmarks & Leaderboards
- **mode collapse**: GANs (Generative Adversarial Networks)
- **Model APIs**: (own icon)
- **model cards**: AI Governance & Regulation, Model Hubs & Open-source Tooling
- **model collapse**: Synthetic Data
- **model compression**: Knowledge Distillation
- **Model Context Protocol (MCP)**: (own icon)
- **model family**: Frontier Models & Labs
- **Model Hubs & Open-source Tooling**: (own icon)
- **model licences**: Open-weight Models
- **model registry**: MLOps & LLMOps
- **model release**: Frontier Models & Labs
- **model routing**: Model APIs
- **Model Serving & Inference Engines**: (own icon)
- **model spec**: RLAIF & Constitutional AI
- **model theft**: AI Security: Jailbreaks & Prompt Injection
- **model versioning**: MLOps & LLMOps
- **model welfare**: History & Philosophy of AI
- **model-based prediction**: World Models
- **model-based RL**: Deep Reinforcement Learning
- **model-generated data**: Synthetic Data
- **molecule generation**: Drug Discovery
- **Monte Carlo Tree Search**: (own icon)
- **mouse and keyboard actions**: Computer & Browser Use
- **MuJoCo**: Simulation & Sim-to-Real
- **Multi-agent Systems**: (own icon)
- **multi-armed bandits**: Reinforcement Learning
- **multi-head attention**: Attention
- **multi-turn reliability**: Human-AI Interaction
- **multi-view reconstruction**: 3D Vision & Reconstruction
- **multilingual models**: Machine Translation
- **Multimodal Models**: (own icon)
- **Muon**: Optimisation & Gradient Descent
- **Music & Audio Generation**: (own icon)
- **music models**: Music & Audio Generation
- **mutation and crossover**: Evolutionary Computation
- **MuZero**: Game-playing AI
- **MYCIN**: Expert Systems
- **naive Bayes**: Classic ML Algorithms
- **named entity recognition**: Natural Language Processing
- **Nash equilibrium**: Game Theory & Mechanism Design
- **native image generation**: Image Generation & Editing
- **Natural Language Processing**: (own icon)
- **Navigation & Mapping (SLAM)**: (own icon)
- **needle in a haystack**: Context Window
- **neoclouds**: Data Centres
- **NeRF**: 3D Vision & Reconstruction
- **network isolation**: Sandboxes & Agent Environments
- **Networking & Interconnect**: (own icon)
- **neural machine translation**: Machine Translation
- **Neural Networks**: (own icon)
- **neuroevolution**: Evolutionary Computation
- **neurosymbolic AI**: Logic & Knowledge Representation
- **next-token prediction**: Pretraining, Self-supervised Learning
- **NIST AI RMF**: AI Governance & Regulation
- **Nobel Prize 2024**: Protein Structure & Design
- **nodes and edges**: Graph Neural Networks
- **noise schedule**: Diffusion Models
- **non-autoregressive generation**: Diffusion Language Models
- **normalisation**: Neural Networks
- **notes file**: Agent Memory
- **nowcasting**: Weather & Climate
- **NPU**: Local & On-device AI, TPUs & Custom AI Chips
- **nuclear and gas deals**: Energy & Power for AI
- **NVIDIA H100 / B200 / GB300**: GPUs
- **NVLink**: Networking & Interconnect
- **o1 / o3**: Reasoning Models
- **object detection**: Detection & Segmentation
- **observe-think-act**: AI Agents
- **OCR**: OCR & Document Understanding
- **OCR & Document Understanding**: (own icon)
- **odometry**: Navigation & Mapping (SLAM)
- **office copilots**: Business & Enterprise AI
- **offline RL**: Deep Reinforcement Learning
- **Ollama**: Local & On-device AI
- **omni models**: Multimodal Models
- **on-device AI**: Local & On-device AI
- **on-device processing**: Privacy & Data Protection
- **online evals**: LLM Observability & Monitoring
- **ontologies**: Logic & Knowledge Representation
- **open problems**: AI for Maths
- **open weights vs open source**: Open-weight Models
- **Open-weight Models**: (own icon)
- **OpenAI Agents SDK**: Agent Frameworks & Workflows
- **operations research**: Constraint Satisfaction & Optimisation Solvers
- **opt-outs**: Copyright & Data Rights
- **optical interconnect**: Networking & Interconnect
- **Optimisation & Gradient Descent**: (own icon)
- **orchestrator-worker**: Multi-agent Systems
- **ORPO**: Preference Optimisation (DPO)
- **OSWorld**: Computer & Browser Use
- **outcome reward**: Reward Models & Verifiers
- **outcome rewards**: RL with Verifiable Rewards (RLVR)
- **outer alignment**: AI Alignment
- **output filters**: Guardrails & Content Moderation
- **overfitting**: Learning Theory & Generalisation
- **oversight**: AI Control & Monitoring
- **PAC learning**: Learning Theory & Generalisation
- **PagedAttention**: KV Cache & Prompt Caching
- **pairwise comparisons**: RLHF (Reinforcement Learning from Human Feedback)
- **parallel decoding**: Diffusion Language Models
- **parallel thinking**: Test-time Compute
- **parameters**: Large Language Models (LLMs), Neural Networks
- **parameters vs tokens**: Scaling Laws
- **parsing**: Natural Language Processing
- **part-of-speech tagging**: Natural Language Processing
- **particle physics**: AI for Science
- **pass@k**: Evals
- **path planning**: Navigation & Mapping (SLAM)
- **pathology**: Medical Imaging & Diagnosis
- **PCA**: Unsupervised Learning
- **PDDL**: Planning & Scheduling
- **PDF parsing**: OCR & Document Understanding
- **PEFT**: LoRA & Efficient Fine-tuning
- **perception-planning-control**: Autonomous Vehicles & Drones
- **perceptron**: Neural Networks
- **permissions**: Agent Harness & Scaffolding, Sandboxes & Agent Environments
- **perplexity**: Information Theory
- **Perplexity**: AI Search & Answer Engines
- **personalisation**: Chat Assistants, Recommender Systems
- **personalised learning**: AI in Education
- **pgvector**: Vector Databases
- **physical understanding**: World Models
- **physics simulator**: Simulation & Sim-to-Real
- **physics-informed networks**: AI for Science
- **pi-zero**: Robot Foundation Models (VLAs)
- **pick-and-place**: Robot Manipulation
- **PID control**: Robotics Basics
- **PII**: Privacy & Data Protection
- **PII redaction**: Guardrails & Content Moderation
- **pipeline parallelism**: Distributed Training
- **pixels**: Computer Vision
- **plan search**: Planning & Scheduling
- **plan-and-execute**: Planning & Task Decomposition
- **Planning & Scheduling**: (own icon)
- **Planning & Task Decomposition**: (own icon)
- **Pluribus (poker)**: Game-playing AI
- **point clouds**: 3D Vision & Reconstruction
- **policy**: Reinforcement Learning
- **policy gradient**: Reinforcement Learning
- **policy network**: Monte Carlo Tree Search
- **pooling**: Convolutional Neural Networks (CNNs)
- **positional encoding**: Transformer
- **Post-training**: (own icon)
- **post-training pipeline**: Post-training
- **power demand**: Energy & Power for AI
- **power laws**: Scaling Laws
- **power usage effectiveness (PUE)**: Energy & Power for AI
- **PPO**: RLHF (Reinforcement Learning from Human Feedback), Reinforcement Learning
- **preference data**: Data Labelling & Human Data
- **Preference Optimisation (DPO)**: (own icon)
- **preference pairs**: Preference Optimisation (DPO)
- **prefill**: Inference
- **prefix caching**: KV Cache & Prompt Caching
- **prefix tuning**: LoRA & Efficient Fine-tuning
- **pretext task**: Self-supervised Learning
- **pretrain-then-fine-tune**: Transfer, Few-shot & Continual Learning
- **Pretraining**: (own icon)
- **price per million tokens**: Model APIs
- **Privacy & Data Protection**: (own icon)
- **Probabilistic & Bayesian Models**: (own icon)
- **Probability & Statistics**: (own icon)
- **probability distribution**: Probability & Statistics
- **probes**: Interpretability
- **procedural knowledge**: Agent Skills
- **process reward model**: Reward Models & Verifiers
- **productivity**: AI & Society: Work, Economy & Ethics
- **progressive disclosure**: Agent Skills
- **Prolog**: Logic & Knowledge Representation
- **prompt**: Prompting & Prompt Engineering
- **prompt assembly**: Context Engineering
- **prompt caching**: KV Cache & Prompt Caching
- **prompt chaining**: Agent Frameworks & Workflows
- **prompt injection**: AI Security: Jailbreaks & Prompt Injection
- **prompt templates**: Prompting & Prompt Engineering
- **prompt-to-content**: Generative AI
- **Prompting & Prompt Engineering**: (own icon)
- **prompts**: Model Context Protocol (MCP)
- **proof assistant**: Theorem Proving & Formal Verification
- **propositional logic**: Logic & Knowledge Representation
- **prosody**: Voice AI & Speech Synthesis
- **protein design**: Protein Structure & Design
- **protein folding**: Protein Structure & Design
- **Protein Structure & Design**: (own icon)
- **pruning**: Quantisation & Compression
- **pull requests**: Coding Agents
- **PyTorch**: Deep Learning Frameworks
- **Q-learning**: Reinforcement Learning
- **QLoRA**: LoRA & Efficient Fine-tuning
- **quadrupeds**: Legged Locomotion
- **quality filtering**: Training Data
- **Quantisation & Compression**: (own icon)
- **query / key / value**: Attention
- **question answering**: Natural Language Processing
- **Qwen**: Open-weight Models
- **radar**: Autonomous Vehicles & Drones
- **radiology AI**: Medical Imaging & Diagnosis
- **random forest**: Classic ML Algorithms
- **ranking**: Recommender Systems
- **rate limits**: Model APIs
- **ReAct**: AI Agents
- **real-time voice**: Voice AI & Speech Synthesis
- **reality gap**: Simulation & Sim-to-Real
- **reasoning effort**: Reasoning Models
- **Reasoning Models**: (own icon)
- **reasoning traces**: Reasoning Models
- **Recommender Systems**: (own icon)
- **reconstruction loss**: Autoencoders & VAEs
- **recurrence**: RNNs & LSTMs
- **recurrent state**: State-Space Models & Linear Attention
- **recursive self-improvement**: Research Agents & Automated AI R&D
- **red teaming**: AI Security: Jailbreaks & Prompt Injection, Frontier Safety & Dangerous-capability Evals
- **reflection**: Planning & Task Decomposition
- **refusals**: Guardrails & Content Moderation
- **regression**: Supervised Learning
- **regression tests**: Evals
- **regularisation**: Learning Theory & Generalisation
- **Reinforcement Learning**: (own icon)
- **ReLU**: Neural Networks
- **replanning**: Planning & Task Decomposition
- **representation harms**: Fairness & Bias
- **representation learning**: Self-supervised Learning
- **reranking**: Retrieval-Augmented Generation (RAG)
- **Research Agents & Automated AI R&D**: (own icon)
- **residual connections**: Convolutional Neural Networks (CNNs)
- **residual stream**: Transformer
- **ResNet**: Convolutional Neural Networks (CNNs)
- **resources**: Model Context Protocol (MCP)
- **responsible scaling policy**: Frontier Safety & Dangerous-capability Evals
- **retinal scans**: Medical Imaging & Diagnosis
- **Retrieval-Augmented Generation (RAG)**: (own icon)
- **retriever**: Retrieval-Augmented Generation (RAG)
- **reward**: Reinforcement Learning
- **reward hacking**: AI Alignment, Reward Models & Verifiers
- **reward model**: RLHF (Reinforcement Learning from Human Feedback), Reward Models & Verifiers
- **Reward Models & Verifiers**: (own icon)
- **RFdiffusion**: Protein Structure & Design
- **risk modelling**: AI in Finance
- **RL environments**: RL with Verifiable Rewards (RLVR), Sandboxes & Agent Environments
- **RL with Verifiable Rewards (RLVR)**: (own icon)
- **RLAIF**: RLAIF & Constitutional AI
- **RLAIF & Constitutional AI**: (own icon)
- **RLHF (Reinforcement Learning from Human Feedback)**: (own icon)
- **RNNs & LSTMs**: (own icon)
- **robot fleets**: Humanoid Robots
- **Robot Foundation Models (VLAs)**: (own icon)
- **Robot Manipulation**: (own icon)
- **robotaxi**: Autonomous Vehicles & Drones
- **Robotics Basics**: (own icon)
- **robots.txt**: Copyright & Data Rights
- **ROI**: Business & Enterprise AI
- **role prompting**: Prompting & Prompt Engineering
- **rollback**: MLOps & LLMOps
- **rollouts**: Monte Carlo Tree Search
- **RoPE**: Transformer
- **router / gating network**: Mixture of Experts (MoE)
- **routing**: Agent Frameworks & Workflows
- **RT-2**: Robot Foundation Models (VLAs)
- **RWKV**: State-Space Models & Linear Attention
- **S4**: State-Space Models & Linear Attention
- **sabotage evaluations**: AI Control & Monitoring
- **safetensors**: Model Hubs & Open-source Tooling
- **safety classifiers**: Guardrails & Content Moderation
- **saliency maps**: Interpretability
- **sampling**: Generative AI, Probability & Statistics
- **Sampling & Decoding**: (own icon)
- **sampling steps**: Diffusion Models
- **Sandboxes & Agent Environments**: (own icon)
- **SAT solvers**: Constraint Satisfaction & Optimisation Solvers
- **scaffolding**: Agent Harness & Scaffolding
- **scalable oversight**: AI Alignment
- **scale-up vs scale-out**: Networking & Interconnect
- **Scaling Laws**: (own icon)
- **scene generation**: 3D & Scene Generation
- **scheduling**: Planning & Scheduling
- **scientific machine learning**: AI for Science
- **scratchpad**: Agent Memory, Chain of Thought
- **screening**: Medical Imaging & Diagnosis
- **screenshots**: Computer & Browser Use
- **Search & Pathfinding**: (own icon)
- **search grounding**: AI Search & Answer Engines
- **Segment Anything (SAM)**: Detection & Segmentation
- **self-attention**: Attention
- **self-consistency**: Test-time Compute
- **self-critique**: Planning & Task Decomposition, RLAIF & Constitutional AI
- **self-driving car**: Autonomous Vehicles & Drones
- **self-driving labs**: AI for Science, Materials Discovery
- **self-hosting**: Cloud Deployment
- **self-instruct**: Synthetic Data
- **self-play**: Deep Reinforcement Learning, Game-playing AI
- **Self-supervised Learning**: (own icon)
- **semantic segmentation**: Detection & Segmentation
- **semantic similarity**: Embeddings
- **semantic web**: Logic & Knowledge Representation
- **sensors**: Robotics Basics
- **sentiment analysis**: Natural Language Processing
- **sequence-to-sequence**: Machine Translation, RNNs & LSTMs
- **server racks**: Data Centres
- **serverless GPUs**: Cloud Deployment
- **SGD**: Optimisation & Gradient Descent
- **SGLang**: Model Serving & Inference Engines
- **SHAP**: Interpretability
- **sharding**: Distributed Training
- **short-term memory**: Agent Memory
- **similarity search**: Vector Databases
- **SimPO**: Preference Optimisation (DPO)
- **Simulation & Sim-to-Real**: (own icon)
- **skill library**: Agent Skills
- **SKILL.md**: Agent Skills
- **SLAM**: Navigation & Mapping (SLAM)
- **small language models**: Knowledge Distillation, Large Language Models (LLMs), Local & On-device AI
- **soft labels**: Knowledge Distillation
- **softmax**: Sampling & Decoding
- **Sora**: Video Generation
- **sound effects**: Music & Audio Generation
- **Spaces**: Model Hubs & Open-source Tooling
- **spans**: LLM Observability & Monitoring
- **sparse activation**: Mixture of Experts (MoE)
- **sparse attention**: Attention
- **sparse autoencoders**: Interpretability
- **sparsity**: Quantisation & Compression
- **speaker diarisation**: Speech & Audio Recognition
- **special tokens**: Tokens & Tokenisation
- **specification gaming**: AI Alignment
- **speculative decoding**: Model Serving & Inference Engines
- **Speech & Audio Recognition**: (own icon)
- **speech translation**: Machine Translation
- **speech-to-speech**: Voice AI & Speech Synthesis
- **Stable Diffusion**: Image Generation & Editing
- **state space**: Search & Pathfinding
- **State-Space Models & Linear Attention**: (own icon)
- **stem separation**: Music & Audio Generation
- **step-by-step reasoning**: Chain of Thought
- **streaming**: Model APIs
- **STRIPS**: Planning & Scheduling
- **structure from motion**: 3D Vision & Reconstruction
- **structure prediction**: Protein Structure & Design
- **structured / constrained decoding**: Sampling & Decoding
- **structured outputs**: Model APIs
- **student model**: Knowledge Distillation
- **StyleGAN**: GANs (Generative Adversarial Networks)
- **subagents**: Multi-agent Systems
- **subwords**: Tokens & Tokenisation
- **summarisation**: Natural Language Processing
- **superintelligence**: AGI, Superintelligence & Catastrophic Risk
- **superposition**: Interpretability
- **supervised fine-tuning (SFT)**: Fine-tuning
- **Supervised Learning**: (own icon)
- **support vector machine**: Classic ML Algorithms
- **surveillance**: Face & Biometric Recognition
- **swarm intelligence**: Evolutionary Computation
- **swarms**: Multi-agent Systems
- **SWE-agent**: Coding Agents
- **SWE-bench**: Benchmarks & Leaderboards, Code Generation & Software Engineering
- **sycophancy**: AI Alignment, Hallucination
- **symbolic vs connectionist**: History & Philosophy of AI
- **Synthetic Data**: (own icon)
- **SynthID**: Deepfakes & Content Provenance
- **system card**: Frontier Models & Labs
- **system cards**: Frontier Safety & Dangerous-capability Evals
- **system prompt**: Agent Harness & Scaffolding, Prompting & Prompt Engineering
- **t-SNE**: Unsupervised Learning
- **table extraction**: OCR & Document Understanding
- **tactile sensing**: Robot Manipulation
- **target discovery**: Drug Discovery
- **task decomposition**: Planning & Task Decomposition
- **teacher model**: Knowledge Distillation
- **teleoperation**: Humanoid Robots, Imitation Learning
- **temperature**: Sampling & Decoding
- **temporal consistency**: Video Generation
- **temporal modelling**: Video Understanding
- **tensor**: Linear Algebra
- **tensor cores**: GPUs
- **tensor parallelism**: Distributed Training
- **TensorFlow**: Deep Learning Frameworks
- **TensorRT-LLM**: Model Serving & Inference Engines
- **terminal agents**: Coding Agents
- **test generation**: Code Generation & Software Engineering
- **test set**: Supervised Learning
- **Test-time Compute**: (own icon)
- **text classification**: Natural Language Processing
- **text-to-3D**: 3D & Scene Generation
- **text-to-image**: Image Generation & Editing
- **text-to-music**: Music & Audio Generation
- **text-to-speech (TTS)**: Voice AI & Speech Synthesis
- **text-to-video**: Video Generation
- **texturing**: 3D & Scene Generation
- **Theorem Proving & Formal Verification**: (own icon)
- **thinking budget**: Test-time Compute
- **thinking tokens**: Reasoning Models
- **threat detection**: AI for Cybersecurity
- **throughput**: Inference
- **time to first token (TTFT)**: Inference
- **time-series forecasting**: Classic ML Algorithms
- **timelines**: AGI, Superintelligence & Catastrophic Risk
- **to-do lists**: Planning & Task Decomposition
- **token**: Tokens & Tokenisation
- **token count**: Tokens & Tokenisation
- **tokenisation**: Natural Language Processing
- **tokenizer**: Tokens & Tokenisation
- **Tokens & Tokenisation**: (own icon)
- **tokens per second**: Inference
- **tool call**: Tool Use & Function Calling
- **tool definitions**: Agent Harness & Scaffolding
- **tool result**: Tool Use & Function Calling
- **tool schema**: Tool Use & Function Calling
- **Tool Use & Function Calling**: (own icon)
- **top-k**: Sampling & Decoding
- **top-p (nucleus)**: Sampling & Decoding
- **topic restrictions**: Guardrails & Content Moderation
- **torch.compile**: GPU Kernels & Compilers
- **total vs active parameters**: Mixture of Experts (MoE)
- **TPU**: TPUs & Custom AI Chips
- **TPUs & Custom AI Chips**: (own icon)
- **traces**: LLM Observability & Monitoring
- **tracking**: Detection & Segmentation
- **training compute**: Scaling Laws
- **Training Data**: (own icon)
- **training run**: Pretraining
- **training set**: Supervised Learning
- **training-data extraction**: Privacy & Data Protection
- **training-data licensing**: Copyright & Data Rights
- **Trainium / Inferentia**: TPUs & Custom AI Chips
- **transcription**: Speech & Audio Recognition
- **transfer learning**: Transfer, Few-shot & Continual Learning
- **Transfer, Few-shot & Continual Learning**: (own icon)
- **Transformer**: (own icon)
- **Transformers library**: Model Hubs & Open-source Tooling
- **tree search**: Monte Carlo Tree Search
- **triage**: Clinical & Health AI
- **Triton**: GPU Kernels & Compilers
- **trust and overreliance**: Human-AI Interaction
- **trusted monitoring**: AI Control & Monitoring
- **TSMC**: Chips & Semiconductor Supply Chain
- **Turing test**: History & Philosophy of AI
- **two-tower models**: Recommender Systems
- **U-Net**: Convolutional Neural Networks (CNNs), Diffusion Models
- **UCT**: Monte Carlo Tree Search
- **uncertainty**: Probability & Statistics
- **uncertainty quantification**: Probabilistic & Bayesian Models
- **underfitting**: Learning Theory & Generalisation
- **unit-test rewards**: RL with Verifiable Rewards (RLVR)
- **Unsupervised Learning**: (own icon)
- **untrusted models**: AI Control & Monitoring
- **user memory**: Agent Memory
- **UX for AI**: Human-AI Interaction
- **validation set**: Supervised Learning
- **value function**: Reinforcement Learning
- **value network**: Monte Carlo Tree Search
- **vanishing gradients**: Backpropagation, RNNs & LSTMs
- **variational autoencoder (VAE)**: Autoencoders & VAEs
- **variational inference**: Probabilistic & Bayesian Models
- **vector**: Embeddings, Linear Algebra
- **Vector Databases**: (own icon)
- **vector index**: Vector Databases
- **Veo**: Video Generation
- **verifiable rewards**: RL with Verifiable Rewards (RLVR)
- **verified synthetic data**: Synthetic Data
- **verifier**: Reward Models & Verifiers
- **vibe coding**: Code Generation & Software Engineering, Coding Agents
- **video captioning**: Video Understanding
- **Video Generation**: (own icon)
- **video question answering**: Video Understanding
- **Video Understanding**: (own icon)
- **video-as-simulator**: World Models
- **virtual machine**: Sandboxes & Agent Environments
- **virtual screening**: Drug Discovery
- **vision encoder**: Vision Transformers & Vision Foundation Models
- **vision foundation model**: Vision Transformers & Vision Foundation Models
- **Vision Transformers & Vision Foundation Models**: (own icon)
- **vision-language model (VLM)**: Multimodal Models
- **vision-language-action (VLA)**: Robot Foundation Models (VLAs)
- **ViT**: Vision Transformers & Vision Foundation Models
- **vLLM**: Model Serving & Inference Engines
- **vocabulary**: Tokens & Tokenisation
- **voice agents**: Voice AI & Speech Synthesis
- **Voice AI & Speech Synthesis**: (own icon)
- **voice cloning**: Voice AI & Speech Synthesis
- **voice mode**: Chat Assistants
- **VQ-VAE**: Autoencoders & VAEs
- **vulnerability discovery**: AI for Cybersecurity
- **wafer-scale chips**: TPUs & Custom AI Chips
- **wake words**: Speech & Audio Recognition
- **walking**: Legged Locomotion
- **water use**: Energy & Power for AI
- **watermarking**: Deepfakes & Content Provenance
- **Weather & Climate**: (own icon)
- **weather forecasting**: Weather & Climate
- **web crawl**: Training Data
- **web navigation**: Computer & Browser Use
- **web research agents**: Research Agents & Automated AI R&D
- **web search tool**: Tool Use & Function Calling
- **weight decay**: Optimisation & Gradient Descent
- **weights**: Neural Networks
- **Whisper**: Speech & Audio Recognition
- **whole-body control**: Humanoid Robots, Legged Locomotion
- **word2vec**: Embeddings
- **workflow automation**: Business & Enterprise AI
- **workflow vs agent**: Agent Frameworks & Workflows
- **World Models**: (own icon)
- **XGBoost**: Classic ML Algorithms
- **XLA**: GPU Kernels & Compilers
- **YOLO**: Detection & Segmentation
- **zero-shot**: Prompting & Prompt Engineering
- **zero-sum games**: Game Theory & Mechanism Design

## Notes, judgement calls and things not verified

- **RLVR** is placed in *Post-training* (the user listed it under shaping) but links strongly to *Reasoning models*; it could sit on the shared edge.
- **Context window** is placed in *Engineering* (next to context engineering and KV cache) rather than Pretraining, because that is where practitioners meet it.
- **Chat assistants** sits in *Engineering* as the product end of the pipeline; **AI search** and **enterprise AI** sit in *Applied*.
- **Classic NLP** shares the *Perception & Language Understanding* tile with vision and speech; LLMs live in *Pretraining*. If the map wants a standalone Language tile, move `nlp`, `machine-translation` and `large-language-model` together.
- Small terms folded into parents rather than given icons: bandits (in RL), time series (in classic ML), human-robot interaction (in robotics basics), neurosymbolic AI (in logic), red teaming (in security and frontier safety), speculative decoding (in serving), cloud GPU providers (in data centres).
- `yearBorn` values for broad fields (e.g. probability, robotics, NLP) are conventional anchors, not precise origins.
- Current-events details were checked this session: State of AI 2026 themes (agents, robotics 'GPT-2 moment', AI drug discovery in Phase 3, agents attacking real systems), EU AI Act status after the Digital Omnibus (high-risk rules moved to 2 Dec 2027 / 2 Aug 2028; GPAI enforcement from 2 Aug 2026), Agent Skills as an open standard, Genie 3, Gemini Robotics VLA, vLLM features. Not re-verified this session: specific model names in sub-terms (e.g. GB300, gpt-oss) and the claim that hundreds of FDA-cleared AI devices exist (the FDA list page is cited but was not scraped).
- MCP/A2A governance: secondary sources (Ars Technica, Dec 2025) report MCP moved to the Linux Foundation's Agentic AI Foundation and A2A to the Linux Foundation; the primary announcement pages were not opened.

## Sources

1. https://en.wikipedia.org/wiki/Linear_algebra
2. https://en.wikipedia.org/wiki/Probability_theory
3. https://en.wikipedia.org/wiki/Information_theory
4. https://en.wikipedia.org/wiki/Gradient_descent
5. https://arxiv.org/abs/1412.6980
6. https://en.wikipedia.org/wiki/Statistical_learning_theory
7. https://arxiv.org/abs/1912.02292
8. https://en.wikipedia.org/wiki/Supervised_learning
9. https://en.wikipedia.org/wiki/Unsupervised_learning
10. https://en.wikipedia.org/wiki/Self-supervised_learning
11. https://arxiv.org/abs/1810.04805
12. https://en.wikipedia.org/wiki/Neural_network_(machine_learning)
13. https://www.nature.com/articles/323533a0
14. https://scikit-learn.org/stable/user_guide.html
15. https://en.wikipedia.org/wiki/Graphical_model
16. https://en.wikipedia.org/wiki/Transfer_learning
17. https://en.wikipedia.org/wiki/Causal_inference
18. https://academic.oup.com/mind/article/LIX/236/433/986238
19. https://en.wikipedia.org/wiki/History_of_artificial_intelligence
20. https://en.wikipedia.org/wiki/A*_search_algorithm
21. https://en.wikipedia.org/wiki/Knowledge_representation_and_reasoning
22. https://en.wikipedia.org/wiki/Expert_system
23. https://en.wikipedia.org/wiki/Automated_planning_and_scheduling
24. https://en.wikipedia.org/wiki/Constraint_satisfaction_problem
25. https://lean-lang.org/
26. https://en.wikipedia.org/wiki/Automated_theorem_proving
27. https://en.wikipedia.org/wiki/Evolutionary_computation
28. https://en.wikipedia.org/wiki/Game_theory
29. https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks
30. https://arxiv.org/abs/1512.03385
31. https://www.bioinf.jku.at/publications/older/2604.pdf
32. https://arxiv.org/abs/1409.0473
33. https://arxiv.org/abs/1706.03762
34. https://arxiv.org/abs/1701.06538
35. https://arxiv.org/abs/2101.03961
36. https://arxiv.org/abs/2312.00752
37. https://arxiv.org/abs/1312.6114
38. https://arxiv.org/abs/2104.13478
39. https://arxiv.org/abs/1301.3781
40. https://blog.icml.cc/2026/07/05/announcing-the-icml-2026-awards/
41. https://commoncrawl.org/
42. https://arxiv.org/abs/2406.17557
43. https://www.image-net.org/
44. https://en.wikipedia.org/wiki/ImageNet
45. https://arxiv.org/abs/1508.07909
46. https://platform.openai.com/tokenizer
47. https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf
48. https://arxiv.org/abs/2005.14165
49. https://en.wikipedia.org/wiki/Large_language_model
50. https://www.stateof.ai/2026-explore/
51. https://epoch.ai/trends
52. https://arxiv.org/abs/2001.08361
53. https://arxiv.org/abs/2203.15556
54. https://arxiv.org/abs/2212.10560
55. https://arxiv.org/abs/2203.02155
56. https://arxiv.org/abs/2411.15124
57. https://arxiv.org/abs/1801.06146
58. https://huggingface.co/docs/transformers/training
59. https://arxiv.org/abs/2106.09685
60. https://arxiv.org/abs/2305.14314
61. https://huggingface.co/docs/peft
62. https://arxiv.org/abs/1706.03741
63. https://arxiv.org/abs/2212.08073
64. https://model-spec.openai.com/
65. https://arxiv.org/abs/2305.18290
66. https://arxiv.org/abs/2501.12948
67. https://arxiv.org/abs/2402.03300
68. https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview
69. https://arxiv.org/abs/1904.09751
70. https://arxiv.org/abs/1503.02531
71. https://arxiv.org/abs/2306.05685
72. https://platform.openai.com/docs/guides/evals
73. https://arxiv.org/abs/2310.06770
74. https://arxiv.org/abs/2403.04132
75. https://hai.stanford.edu/ai-index/2026-ai-index-report
76. https://arxiv.org/abs/2311.05232
77. https://vllm.ai/blog/2025-09-05-anatomy-of-vllm
78. https://docs.vllm.ai/en/stable/
79. https://arxiv.org/abs/2211.17192
80. https://arxiv.org/abs/2309.06180
81. https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
82. https://arxiv.org/abs/2210.17323
83. https://arxiv.org/abs/2208.07339
84. https://docs.anthropic.com/en/api/overview
85. https://platform.openai.com/docs/api-reference
86. https://aws.amazon.com/bedrock/
87. https://cloud.google.com/vertex-ai
88. https://arxiv.org/abs/2307.03172
89. https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
90. https://arxiv.org/abs/2005.11401
91. https://arxiv.org/abs/1603.09320
92. https://opentelemetry.io/docs/specs/semconv/gen-ai/
93. https://platform.openai.com/docs/guides/moderation
94. https://arxiv.org/abs/2312.06674
95. https://en.wikipedia.org/wiki/MLOps
96. https://openai.com/index/chatgpt/
97. https://arxiv.org/abs/2210.03629
98. https://www.anthropic.com/engineering/building-effective-agents
99. https://arxiv.org/abs/2302.04761
100. https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview
101. https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
102. https://modelcontextprotocol.io/
103. https://www.anthropic.com/news/model-context-protocol
104. https://arxiv.org/abs/2304.03442
105. https://arxiv.org/abs/2303.11366
106. https://www.anthropic.com/engineering/multi-agent-research-system
107. https://a2a-protocol.org/
108. https://arxiv.org/abs/2404.07972
109. https://docs.anthropic.com/en/docs/agents-and-tools/computer-use
110. https://arxiv.org/abs/2405.15793
111. https://www.stateof.ai/2026-explore/safety
112. https://agentskills.io/home
113. https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills
114. https://www.stateof.ai/2026-explore/research
115. https://en.wikipedia.org/wiki/Computer_vision
116. https://arxiv.org/abs/1506.02640
117. https://arxiv.org/abs/2304.02643
118. https://arxiv.org/abs/2010.11929
119. https://en.wikipedia.org/wiki/Optical_character_recognition
120. https://en.wikipedia.org/wiki/Video_content_analysis
121. https://arxiv.org/abs/2003.08934
122. https://arxiv.org/abs/2308.04079
123. https://cvpr.thecvf.com/Conferences/2026/News/Best_Papers
124. https://arxiv.org/abs/2212.04356
125. https://arxiv.org/abs/1609.03499
126. https://arxiv.org/abs/2103.00020
127. https://en.wikipedia.org/wiki/Natural_language_processing
128. https://artificialintelligenceact.eu/high-level-summary/
129. https://en.wikipedia.org/wiki/Generative_artificial_intelligence
130. https://arxiv.org/abs/1406.2661
131. https://arxiv.org/abs/2006.11239
132. https://arxiv.org/abs/2112.10752
133. https://arxiv.org/abs/2210.02747
134. https://openai.com/index/video-generation-models-as-world-simulators/
135. https://arxiv.org/abs/2306.05284
136. https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
137. https://arxiv.org/abs/1803.10122
138. https://arxiv.org/abs/2506.09985
139. http://incompleteideas.net/book/the-book-2nd.html
140. https://arxiv.org/abs/1312.5602
141. https://openai.com/index/learning-to-reason-with-llms/
142. https://arxiv.org/abs/2201.11903
143. https://arxiv.org/abs/2408.03314
144. https://en.wikipedia.org/wiki/Monte_Carlo_tree_search
145. https://www.nature.com/articles/nature16961
146. https://arxiv.org/abs/1911.08265
147. https://arxiv.org/abs/2305.20050
148. https://en.wikipedia.org/wiki/Robotics
149. https://arxiv.org/list/cs.RO/recent
150. https://www.physicalintelligence.company/blog/pi0
151. https://arxiv.org/abs/2010.11251
152. https://www.stateof.ai/2026-explore/robotics
153. https://en.wikipedia.org/wiki/Self-driving_car
154. https://en.wikipedia.org/wiki/Simultaneous_localization_and_mapping
155. https://arxiv.org/abs/2303.04137
156. https://arxiv.org/abs/1703.06907
157. https://mujoco.org/
158. https://arxiv.org/abs/2307.15818
159. https://deepmind.google/models/gemini-robotics/
160. https://arxiv.org/abs/1606.06565
161. https://aaai.org/conference/aaai/aaai-26/affiliated-events/
162. https://transformer-circuits.pub/2024/scaling-monosemanticity/
163. https://transformer-circuits.pub/2025/attribution-graphs/biology.html
164. https://arxiv.org/abs/2312.06942
165. https://www.anthropic.com/responsible-scaling-policy
166. https://arxiv.org/abs/1312.6199
167. https://arxiv.org/abs/2302.12173
168. https://arxiv.org/abs/2307.15043
169. https://arxiv.org/abs/1908.09635
170. https://fairmlbook.org/
171. https://www.microsoft.com/en-us/research/publication/differential-privacy/
172. https://arxiv.org/abs/1602.05629
173. https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai
174. https://www.copyright.gov/ai/
175. https://c2pa.org/
176. https://deepmind.google/science/synthid/
177. https://blog.iclr.cc/2026/04/23/announcing-the-iclr-2026-outstanding-papers/
178. https://en.wikipedia.org/wiki/Human%E2%80%93computer_interaction
179. https://en.wikipedia.org/wiki/Artificial_general_intelligence
180. https://developer.nvidia.com/cuda-zone
181. https://en.wikipedia.org/wiki/Graphics_processing_unit
182. https://cloud.google.com/tpu/docs/intro-to-tpu
183. https://www.iea.org/reports/energy-and-ai
184. https://www.nvidia.com/en-us/data-center/nvlink/
185. https://arxiv.org/abs/1910.02054
186. https://pytorch.org/docs/stable/fsdp.html
187. https://pytorch.org/
188. https://docs.jax.dev/
189. https://arxiv.org/abs/2205.14135
190. https://triton-lang.org/
191. https://huggingface.co/docs/hub/index
192. https://arxiv.org/abs/1810.03993
193. https://github.com/ggml-org/llama.cpp
194. https://ollama.com/
195. https://www.nature.com/articles/s41586-021-03819-2
196. https://www.nobelprize.org/prizes/chemistry/2024/summary/
197. https://www.nature.com/articles/s41586-023-06735-9
198. https://www.nature.com/articles/s41586-023-06924-6
199. https://arxiv.org/abs/2212.12794
200. https://neurips.cc/Conferences/2026/CallForPapers
201. https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices
202. https://arxiv.org/abs/2107.03374
203. https://en.wikipedia.org/wiki/Applications_of_artificial_intelligence#Finance
204. https://en.wikipedia.org/wiki/Recommender_system

Additional context sources consulted: Latent Space, The 2025 AI Engineer Reading List (sections: frontier LLMs, benchmarks & evals, prompting/ICL/CoT, RAG, agents, code generation, vision, voice, image/video diffusion, fine-tuning): https://latent.space/p/2025-papers/ ; Ars Technica on the Agentic AI Foundation: https://arstechnica.com/ai/2025/12/big-tech-joins-forces-with-linux-foundation-to-standardize-ai-agents/ ; EU AI Act timeline after the omnibus: https://www.winstontaylor.com/insights/ai-act-rules-on-high-risk-ai-delayed-as-ai-digital-omnibus-agreed ; plus all sources in 01 and 02.
