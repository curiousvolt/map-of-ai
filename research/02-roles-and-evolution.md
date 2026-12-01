# 02 — Roles in AI & How AI Evolved (ideas → blockers → enablers)

Research for the illustrated "Map of AI". Part A covers the people (who does what). Part B covers the story (how ideas waited for compute and data). Every claim carries a URL; the full list is in **Sources** at the end. Researched 2026-11-30.

Confidence key: **[P]** primary source (paper, official posting, government data). **[S]** secondary (journalism, recruiter blog). Use [S] numbers only with a hedge.

---

# PART A — Jobs and roles

## A1. Context: the labour-market signal

| Signal | Figure | Source |
|---|---|---|
| LinkedIn Jobs on the Rise (US), 2025 | **AI Engineer = #1** fastest-growing US job | [P] LinkedIn News list (L1) |
| LinkedIn Jobs on the Rise (US), 2026 | AI Engineer #1 again; **AI Consultant & Strategist #2**. LinkedIn says this shows AI adoption also needs non-technical expertise | [S] Business Insider on LinkedIn (L3); LinkedIn post (L2) |
| Common AI-engineer skills (LinkedIn 2026) | LangChain, RAG, PyTorch | [S] ODSC summarising LinkedIn (L4) |
| Share of US job postings needing AI skills | 1.4% (2023) → **1.8% (2024)** | [P] Stanford AI Index 2025, Ch. 4 (AI1) |
| Top AI skill clusters in US postings (2024) | AI 0.94%, ML 0.92%, NLP 0.23%, GenAI 0.22%, neural nets 0.16%, AI ethics/governance 0.02% | [P] AI Index 2025 Ch. 4 (AI1) |
| GenAI-skill postings | roughly 4x in 2024 vs 2023 | [P] AI Index / Lightcast (AI1, AI2) |
| BLS: Data Scientists | 275,600 jobs; median $120,230; **+35% projected 2025–35** ("much faster than average") | [P] BLS OOH (B1) |
| BLS: Computer & Information Research Scientists | 38,600 jobs; median $140,300; **+22% 2025–35**; BLS names AI as a demand driver | [P] BLS OOH (B2) |

Note: the BLS has no "ML engineer" or "AI engineer" occupation code. Those people are counted under software developers, data scientists or research scientists. That gap is a nice point for the map: the titles are moving faster than the government categories.

## A2. Role profiles

Axes used throughout:
- **R↔P** = research ↔ product (0 = pure research, 10 = shipping product/customer)
- **B↔U** = model-building ↔ model-using (0 = trains models from scratch, 10 = only consumes models via API/tools)

### 1. AI Research Scientist
- **Day to day:** forms hypotheses, designs experiments, reads and writes papers, sets research direction.
- **Skills:** deep ML theory, maths, experimental design. Usually a PhD.
- **Produces:** new methods, papers, research agendas.
- **Evidence:** Google DeepMind says Research Scientists "normally hold a PhD, may plan and execute both large- and small-scale research projects, and frequently contribute to foundational research papers" (D1). Anthropic posts "Research Scientist, Interpretability" to "reverse-engineer how trained models work" (AN3).
- **Placement:** R↔P 1, B↔U 1.

### 2. Research Engineer
- **Day to day:** builds and scales the training and experiment systems; turns ideas into running code at cluster scale; debugs distributed jobs.
- **Skills:** strong software engineering, distributed systems, deep-learning implementation.
- **Produces:** training codebases, experiment infrastructure, scaled runs.
- **Evidence:** DeepMind calls them "software engineers with a deep understanding of machine learning… experimentalists, acting as critical bridge between theory and implementation" (D1). OpenAI's posting asks for "designing, implementing, and improving a massive-scale distributed machine learning system" and says "engineering [will] play a key role in most major advances in AI" (O1). Anthropic: "touch all parts of our code and infrastructure… making the cluster more reliable… running and designing scientific experiments" (AN2). At frontier labs the line is blurring: most Anthropic and OpenAI postings are now titled "Research Engineer / Research Scientist" (AN1, O2).
- **Placement:** R↔P 2, B↔U 1.

### 3. Machine Learning Engineer (MLE)
- **Day to day:** trains and fine-tunes task models (ranking, fraud, recommendation, vision) on company data, builds feature pipelines, deploys and monitors models.
- **Skills:** ML fundamentals, PyTorch/TF, feature engineering, production software.
- **Produces:** production models plus the pipelines around them.
- **Evidence:** swyx places MLEs and research engineers on the "foundation model" side of the "API line", owning "pretrain scale data and general benchmark evals" (LS1).
- **Placement:** R↔P 6, B↔U 3.

### 4. AI Engineer (the 2023 coinage)
- **Origin:** swyx, "The Rise of the AI Engineer", Latent Space, **30 Jun 2023** (LS1). It describes a new branch of software engineering, "specializing in applications of AI and wielding the emerging stack effectively", in the same way SRE, DevOps and data engineer emerged.
- **Key idea, the "API line":** MLEs and research engineers sit left of the foundation-model API. AI Engineers sit right of it and treat **product-specific data and evals** as their job. The line is permeable: AI engineers can move left to fine-tune or host models (LS1).
- **Claims in the essay:** about 5,000 LLM researchers vs about 50M software engineers. Tasks that took "5 years and a research team" in 2013 "just require API docs and a spare afternoon in 2023". An effective AI engineer may not know PyTorch (LS1).
- **Day to day:** builds LLM apps and agents (RAG, tool use, orchestration), writes evals, does context and prompt design, picks models, manages cost and latency.
- **Skills:** full-stack software engineering, LLM APIs, retrieval and vector search, agent frameworks, evals.
- **Produces:** shipped AI features, agents, eval suites.
- **Data:** LinkedIn's #1 fastest-growing US job in both 2025 and 2026 (L1, L3).
- **Placement:** R↔P 8, B↔U 8.

### 5. Applied Scientist / Applied AI
- **Day to day:** adapts the latest science to a specific business problem, then builds and ships it at scale.
- **Evidence:** an Amazon posting says Applied Scientists "own the definition and implementation of customer-focused, AI-driven innovation… leveraging GenAI, ML, and/or NLP to transform complex business requirements… into innovative technology solutions", working "with large distributed systems of data… collaborating with the product managers" (AM1). A common (secondary) description: Amazon Applied Scientists are research-calibre but must also pass a coding bar and deploy at scale (AM2 [S]). Anthropic and OpenAI also use the title, e.g. "Applied Scientist, Engineering" and "Applied Scientist, Product Policy Research" (AN1, O2).
- **Skills:** research depth (often a PhD) plus production coding.
- **Produces:** deployed models and systems, internal papers, sometimes publications.
- **Placement:** R↔P 4, B↔U 3.

### 6. Data Scientist
- **Day to day:** cleans and analyses data, runs statistics and experiments (A/B tests), builds predictive models, presents findings.
- **Evidence:** BLS/O*NET: "transform raw data into meaningful information… apply data mining, data modeling, natural language processing, and machine learning… visualize, interpret, and report data findings" (B1, B3).
- **Produces:** insights, dashboards, forecasts, decision recommendations.
- **Placement:** R↔P 6, B↔U 5. Builds small models, but the main output is decisions, not AI products.

### 7. Data Engineer
- **Day to day:** builds the pipelines, warehouses and lakes that move and clean data, and handles data quality and governance.
- **Evidence:** swyx cites "data engineer" as an earlier example of a new subdiscipline splitting off from software engineering, linking Beauchemin's "Rise of the Data Engineer" (LS1, DE1).
- **Produces:** reliable datasets and pipelines. Upstream of every model.
- **Placement:** R↔P 7, B↔U 5. Off to the side of the model axis: the "plumbing" region.

### 8. MLOps / ML Platform Engineer
- **Day to day:** CI/CD for models, feature stores, model registry, monitoring, retraining, reproducibility.
- **Evidence:** Google's "Hidden Technical Debt in ML Systems" (2015) found that ML code is a small part of real ML systems and the surrounding infrastructure dominates. This is the founding argument for MLOps (M1). Google Cloud's MLOps guide defines it as applying DevOps principles (CI/CD/CT) to ML systems (M2).
- **Produces:** the platform other ML people ship on.
- **Placement:** R↔P 7, B↔U 4.

### 9. AI Infrastructure / GPU / Inference Engineer
- **Day to day:** keeps big GPU/TPU clusters fed, writes kernels, does performance engineering, distributed training, and inference serving (batching, quantisation, KV-cache).
- **Evidence:** Anthropic posts "Performance Engineer, Inference Systems", "Pre-training Data Infrastructure Engineer" and "Research Engineer / Performance Engineer, RL Distributed Systems" (AN1). OpenAI posts "Research Engineer, AI for Chip Design" (O2). The role exists because compute is the bottleneck (see Part B, compute stream).
- **Skills:** CUDA/Triton, systems, networking, hardware.
- **Produces:** faster, cheaper training and serving. Measured in throughput and cost per token.
- **Placement:** R↔P 4, B↔U 2. Underneath the model builders, like a foundation layer.

### 10. Prompt Engineer (did it survive?)
- **Rise:** in 2023 swyx noted people "making $300k/yr doing prompt engineering at Anthropic" (LS1). His essay's subtitle already argued "we'll have to go beyond the Prompt Engineer and write *software*" (LS1).
- **Fate:** as a standalone title it largely collapsed. Several job-data analyses report big drops in "Prompt Engineer" postings since a late-2024 peak, while the skill spread into other jobs (PE1, PE2 [S]). One analysis of title starts says the title "peaked in December 2024. It has more than halved since" (PE3 [S]). Estimates differ (30–79%) depending on data source, so present this as a trend, not a precise number.
- **What replaced it:** "context engineering". Anthropic frames it as curating "the smallest set of high-signal tokens", including tools, memory and retrieved data, for agents (AN4). Latent Space calls context engineering "the skill that replaced prompt engineering" (LS2). Anthropic still lists "Software Engineer, Tokens and Prompt Structures" (AN1), so the work survives inside engineering roles.
- **Placement:** R↔P 8, B↔U 9. On the map, draw it as a **fading or ghost town** absorbed into the AI Engineer region.

### 11. AI Product Manager
- **Day to day:** decides what to build with uncertain, probabilistic tech; defines eval and quality bars; balances safety, policy and UX; works across research and engineering.
- **Evidence:** OpenAI PM postings span "Frontier Risks Safety", "Integrity" and "Youth", working "closely with engineering, design, research, policy, legal" (O2, O3). Anthropic posts "Product Manager, Claude Science" (AN1).
- **Produces:** roadmaps, specs, eval criteria, launches.
- **Placement:** R↔P 9, B↔U 9.

### 12. AI Safety / Alignment Researcher
- **Day to day:** interpretability (reverse-engineering circuits), alignment training, red-teaming, dangerous-capability evals, misuse monitoring.
- **Evidence:** Anthropic: "mechanistic interpretability… discover how neural network parameters map to meaningful algorithms" (AN3), plus "Research Engineer / Scientist, Alignment" (AN1). OpenAI: "Researcher, Alignment", "Misalignment Monitoring Lead", "Recursive Self-Improvement Safety", "Agent Safety, Training and Evaluations" (O2). Field roots: "Concrete Problems in AI Safety" (2016) (S1).
- **Produces:** safety techniques, evals, interpretability tools, model behaviour policies.
- **Placement:** R↔P 2, B↔U 3. Needs access to model internals.

### 13. AI Policy / Governance
- **Day to day:** writes model-use policies, engages governments, does risk frameworks, compliance (e.g. EU AI Act), economic research.
- **Evidence:** OpenAI "Model Policy Manager — Agentic Safety / Emerging AI Misuse / National Security", "Head of India Policy, Global Affairs" (O2). Anthropic Fellows Program track "The Anthropic Institute (Economics & Policy)" (AN1). Demand is still tiny in postings: "AI ethics, governance, and regulations" skills appear in only 0.02% of US postings (AI1).
- **Produces:** policies, regulatory submissions, frameworks, research reports.
- **Placement:** R↔P 5, B↔U 10. Sits off the technical plane: draw it as a "capital city / embassy".

### 14. Forward-Deployed Engineer (FDE)
- **Origin:** Palantir, early 2010s; FDEs were internally called "Deltas" (FD1 [S], FD2 [S]).
- **Day to day:** embeds with a customer, writes production code against their real data and systems, then feeds learnings back to the core product.
- **Evidence:** OpenAI: "Forward Deployed Engineering team partners with customers to turn research breakthroughs into production systems… coding side-by-side to drive projects to completion on their infrastructure" (O4). OpenAI separates it from the professional-services Solutions Architect role (FD1).
- **Produces:** working customer deployments plus reusable product abstractions.
- **Placement:** R↔P 10, B↔U 9.

### 15. Solutions / AI Architect
- **Day to day:** pre- and post-sales technical design, reference architectures, POCs, advising enterprises on which models and patterns to use.
- **Evidence:** OpenAI lists "Applied AI Architect, Large Enterprise" (O5). OpenAI FDE postings mention working alongside "Sales, Solutions Engineering, Solutions Architects" (O4). The difference from an FDE: architects advise and design; FDEs build and own the outcome (FD2 [S]).
- **Placement:** R↔P 10, B↔U 10.

### 16. Annotation / Human-Data Roles
- **Day to day:** labelling, writing demonstrations, ranking model outputs, expert red-teaming and grading (code, maths, medicine).
- **Evidence:** ImageNet was labelled by crowd workers on Amazon Mechanical Turk (H1). InstructGPT used a team of about 40 contractors to write demonstrations and rank outputs for RLHF (H2). OpenAI has a "Frontier Evals & Human Data" team (LS3). The work has moved from cheap crowd labelling to paid domain experts.
- **Produces:** the training and eval data that RLHF and evals depend on.
- **Placement:** R↔P 5, B↔U 2. Literally feeding model-building.

## A3. Comparison table

| Role | Core question they answer | Key skills | Main output | Typical background | R↔P | B↔U |
|---|---|---|---|---|---|---|
| Research Scientist | What new method works? | ML theory, maths, experiments | Papers, new methods | PhD | 1 | 1 |
| Research Engineer | Can we build and scale it? | Distributed systems, DL code | Training systems, scaled runs | SWE + ML | 2 | 1 |
| Safety/Alignment Researcher | Is it safe? Do we understand it? | Interp, RL, evals | Safety techniques, evals | PhD / RE | 2 | 3 |
| AI Infra / Inference Eng. | Can it run fast and cheap? | CUDA, systems, HW | Throughput, lower $/token | Systems SWE | 4 | 2 |
| Applied Scientist | How do we apply new science to this business? | Research + prod code | Deployed models | PhD + coding | 4 | 3 |
| Annotation / Human Data | What does "good" look like? | Domain expertise, judgement | Labels, rankings, demos | Varies, often expert | 5 | 2 |
| ML Engineer | Can we train a model for this task? | ML, pipelines, deployment | Production models | CS/ML | 6 | 3 |
| Data Scientist | What does the data say? | Stats, SQL, ML | Insights, forecasts | Stats/CS | 6 | 5 |
| MLOps / Platform | Can we ship models reliably? | DevOps, infra | ML platform | DevOps/SWE | 7 | 4 |
| Data Engineer | Is the data there and clean? | Pipelines, warehouses | Datasets | SWE | 7 | 5 |
| AI Engineer | What can we build on foundation models? | SWE, LLM APIs, RAG, evals | AI apps, agents | SWE | 8 | 8 |
| Prompt Engineer (fading) | What wording works? | Writing, model intuition | Prompts | Varied | 8 | 9 |
| AI Product Manager | What should we build, and is it good enough? | Product, evals, judgement | Roadmaps, launches | PM | 9 | 9 |
| Policy / Governance | What rules apply? | Law, policy, econ | Policies, frameworks | Policy/law | 5 | 10 |
| Forward-Deployed Eng. | Does it work at *this* customer? | SWE, customer skills | Live deployments | SWE | 10 | 9 |
| Solutions / AI Architect | Which design should the customer use? | Architecture, communication | Reference designs, POCs | SWE/sales eng | 10 | 10 |

## A4. Suggested 2D placement for the map

```
                MODEL-BUILDING (trains weights)
                          ▲
   Research Scientist ●   │
   Research Engineer  ●   │   ● Annotation/Human Data
   AI Infra/Inference  ●  │
   Safety/Alignment  ●    │  ● Applied Scientist    ● ML Engineer
                          │            ● MLOps/Platform
 RESEARCH ◄───────────────┼────────────────────────────────► PRODUCT
                          │   ● Data Scientist   ● Data Engineer
            ═════════════ THE "API LINE" (swyx) ═══════════════════
                          │                  ● AI Engineer
              ● Policy    │             ○ Prompt Eng (ghost town)
              /Governance │                  ● AI PM   ● FDE
                          │                            ● Solutions Architect
                          ▼
                MODEL-USING (consumes via API)
```

Map metaphors:
- **The API Line** is a river across the map. Bridges show people crossing (AI engineers fine-tuning, research engineers building apps), as LS1 says.
- **Upper-left "Frontier Labs" highlands:** research scientists and engineers, safety researchers. Infra engineers are the "power plant / mines" underneath.
- **Middle "Classic ML" plains:** MLE, applied scientist, data scientist, data/MLOps engineers. Draw these as older towns, since they predate LLMs.
- **Lower-right "Application coast":** AI engineer (biggest, fastest-growing city), AI PM, FDE, architects. The prompt-engineer **ghost town** sits nearby.
- **Annotation "farms"** feed the highlands. **Policy "capital"** sits apart but has roads to everyone.

---

# PART B — How AI evolved: ideas, blockers, enablers

## B1. The three enabler streams

| Stream | Key milestones | Sources |
|---|---|---|
| **Compute** | Moore's law (1965) → GPUs for graphics → **CUDA (2007)** makes GPUs general-purpose → Raina, Madhavan & Ng show GPUs make deep nets **up to ~70x** faster (2009) → AlexNet on 2 GPUs (2012) → Google TPU (2017) → training compute for the largest runs doubled every ~3.4 months, 2012–2018 | MO1, CU1, G1, AX1, TPU1, AC1 |
| **Data** | MNIST (1998) → the web → **ImageNet (2009, ~3.2M labelled images at publication, labelled with Mechanical Turk)** → Common Crawl (web-scale text) → human preference data (RLHF) → synthetic/verified data for reasoning | MN1, H1, CC1, H2 |
| **Algorithms** | neuron model (1943) → perceptron (1958) → backprop (1970/1986) → CNN (1989) → LSTM (1997) → ReLU/dropout/better init (2010–12) → attention (2014) → Transformer (2017) → scaling laws (2020) → RLHF (2017/2022) → diffusion (2015/2020) → RL for reasoning (2024–25) | see nodes |

**Where they converged:**
1. **2012, AlexNet:** an old algorithm (CNN + backprop) + new data (ImageNet) + new compute (CUDA GPUs). The "big bang" of deep learning (AX1).
2. **2017–2020, Transformer + web text + GPU/TPU clusters:** a parallelisable architecture that finally used all the hardware → GPT-3 and scaling laws (T1, GPT3, SL1).
3. **2022, ChatGPT:** scaled LLM + RLHF on human preference data + a chat product → mass adoption (IG1, CG1).

Rich Sutton's "The Bitter Lesson" (2019) is the theme statement: over the long run, general methods that use more compute have beaten hand-built knowledge (BL1).

## B2. Node list (draw as a flowchart)

Format: **ID · Year · Name** — source · *depends on* → *unlocks*

### Era 1: Foundations (1943–1969)
- **N1 · 1943 · McCulloch–Pitts neuron.** Logical model of a neuron as a threshold unit (MP1). *Depends on:* neurophysiology, logic. *Unlocks:* N4, the idea of computation by networks.
- **N2 · 1950 · Turing, "Computing Machinery and Intelligence".** The imitation game; "Can machines think?" (TU1). *Depends on:* Turing machines (1936). *Unlocks:* N3, the goal of AI.
- **N3 · 1956 · Dartmouth workshop.** The 1955 proposal coins "artificial intelligence" (DA1). *Depends on:* N2, early computers. *Unlocks:* N5 symbolic AI as a field.
- **N4 · 1958 · Rosenblatt's perceptron.** A learning rule for a single-layer neural net (RO1). *Depends on:* N1. *Blocked by:* single layer can't learn XOR; no way to train multi-layer nets. *Unlocks:* connectionism → N8.
- **N4b · 1969 · Minsky & Papert, *Perceptrons*.** Formalised single-layer limits (MI1). *Effect:* funding and interest in neural nets collapsed for over a decade.

### Era 2: Symbols, winters, and quiet progress (1965–1995)
- **N5 · 1960s–80s · Symbolic AI & expert systems.** Hand-coded rules, e.g. R1/XCON at DEC (1982) (XC1). *Depends on:* N3. *Blocked by:* brittleness, the knowledge-acquisition bottleneck, costly Lisp machines. *Leads to:* N7.
- **N6 · 1973 · Lighthill Report (UK).** Criticised the "combinatorial explosion" and lack of real-world results. Triggered the **first AI winter** in the UK (LH1).
- **N7 · late 1980s · Second AI winter.** The expert-system market and Lisp-machine collapse (~1987) (BL1 context; XC1). *Lesson for the map:* hand-built knowledge doesn't scale.
- **N8 · 1970 / 1974 / 1986 · Backpropagation.** Reverse-mode automatic differentiation (Linnainmaa 1970), applied to neural nets (Werbos 1974), popularised by **Rumelhart, Hinton & Williams (Nature 1986)** (BP1, BP2). *Depends on:* N4, calculus (chain rule). *Unlocks:* N9, N10, all deep learning. *Blocked by:* vanishing gradients (N10b), small compute, small data.
- **N8b · 1982 · Hopfield networks.** Energy-based associative memory (HO1). Hopfield and Hinton won the **2024 Nobel Prize in Physics** for foundational work enabling ML with neural networks (NB1).
- **N9 · 1980 → 1989 → 1998 · CNNs.** Fukushima's Neocognitron (1980) (FU1) → **LeCun et al. 1989, backprop on handwritten zip codes** (LC1) → **LeNet-5 (1998)**, used to read cheques (LC2). *Depends on:* N8, visual-cortex ideas. *Blocked by:* compute and data, so SVMs won the 2000s. *Unlocks (in 2012):* N15.
- **N10 · 1997 · LSTM.** Hochreiter & Schmidhuber solve vanishing gradients in RNNs with gated memory cells (LS97). *Depends on:* N8 and the vanishing-gradient analysis (N10b). *Unlocks:* speech recognition, translation, N17.
- **N10b · 1991/1994 · Vanishing gradient problem identified.** Hochreiter (1991 thesis), Bengio et al. 1994 (VG1). The blocker for deep and recurrent nets.
- **N11 · 1995 · Statistical ML: SVMs.** Cortes & Vapnik's support-vector networks (SV1). With boosting and random forests these dominated about 1995–2010 because they worked well on **small data with modest compute**. *Effect:* neural nets were sidelined.

### Era 3: The enablers arrive (2003–2012)
- **N12 · 2003 · Neural language model + word embeddings.** Bengio et al. (NL1). An idea waiting for scale → N16.
- **N13 · 2006 · Deep belief nets / "deep learning" rebrand.** Hinton, Osindero & Teh: layer-wise pretraining makes deep nets trainable (DB1). Revived the field.
- **N14a · 2007 · CUDA.** NVIDIA makes GPUs programmable for general computing (CU1). **N14b · 2009 · GPUs for deep learning** (G1).
- **N14c · 2009 · ImageNet.** Deng et al., CVPR 2009 (H1). The ILSVRC challenge started in 2010.
- **N14d · 2010–2012 · Training tricks.** ReLU (RL1), dropout (DR1). Made deep nets actually train.
- **N14e · 2012 · Deep nets for speech.** Hinton et al., industry labs together (SP1). The first big commercial deep-learning win.
- **N15 · 2012 · AlexNet.** Krizhevsky, Sutskever & Hinton, trained on 2 GPUs; won ILSVRC-2012 with **15.3% top-5 error vs 26.2%** for the runner-up (AX1). *Depends on:* N9 + N14a/b + N14c + N14d. *Unlocks:* the deep-learning boom, N16–N19.

### Era 4: Deep learning everywhere (2013–2017)
- **N16 · 2013 · word2vec.** Mikolov et al. (W2V). Cheap, scalable word embeddings: N12 at web scale. *Unlocks:* representation learning for NLP → N20.
- **N17 · 2014 · Seq2seq + attention.** Sutskever et al. (SQ1); Bahdanau et al. attention (AT1). *Depends on:* N10. *Unlocks:* N20.
- **N18 · 2014 · GANs.** Goodfellow et al. (GAN). *Unlocks:* realistic image generation; competitor to N24.
- **N18b · 2015 · ResNet.** Residual connections allow 100+ layer nets (RES). Later used inside every Transformer.
- **N19 · 2013/2015 → 2016 · Deep RL → AlphaGo.** DQN plays Atari from pixels (DQN); **AlphaGo beats Lee Sedol (2016)** (AG1). *Depends on:* RL (Sutton & Barto), N15-era CNNs, TPUs/GPUs. *Unlocks:* RL at scale → N22, N26.
- **N19b · 2017 · Sparse Mixture-of-Experts.** Shazeer et al. (MOE). Revives a 1991 idea at scale. Widely used in frontier LLMs since.

### Era 5: Transformers and scale (2017–2022)
- **N20 · 2017 · Transformer, "Attention Is All You Need".** Vaswani et al. (T1). It drops recurrence, so training is **fully parallel on GPUs/TPUs**. *Depends on:* N17 attention, N18b residuals, N14 compute. *Unlocks:* N21, N23, N25, ViT.
- **N21 · 2018 · GPT-1 and BERT.** Generative pretraining (GPT1); bidirectional pretraining (BERT). The pretrain-then-fine-tune paradigm. *Depends on:* N20 + web text (CC1).
- **N22 · 2017 · Deep RL from human preferences.** Christiano et al. (HP1). *Unlocks:* N24.
- **N23 · 2020 · Scaling laws & GPT-3.** Kaplan et al.: loss falls as a power law in parameters, data and compute (SL1). GPT-3 (175B) shows few-shot in-context learning (GPT3). Chinchilla (2022) refines the optimal data:parameter ratio (CH1). *Effect:* turned AI progress into a capital-investment problem: build bigger clusters.
- **N24 · 2022 · RLHF / InstructGPT.** Fine-tuned on human demonstrations and rankings; users preferred the 1.3B InstructGPT over 175B GPT-3 (IG1). *Depends on:* N22, N23, human-data workforce (Part A #16).
- **N25 · 2015 → 2020 → 2022 · Diffusion models.** Sohl-Dickstein et al. 2015 (DF1) → DDPM 2020 (DF2) → latent diffusion / Stable Diffusion (DF3). *Another idea that waited:* the 2015 idea only took off after better architectures and compute. *Unlocks:* image/video generation; it overtook GANs.
- **N25b · 2020–2021 · Vision Transformers & CLIP.** ViT (VIT); CLIP links images and text from 400M web pairs (CLIP). *Unlocks:* N27 multimodal, text-to-image guidance.
- **N26 · Nov 2022 · ChatGPT.** (CG1). *Depends on:* N23 + N24 + chat UI. *Unlocks:* mass adoption, the AI Engineer job (LS1), the agent era.

### Era 6: Multimodal, reasoning, agents (2023–2026)
- **N27 · 2023–24 · Natively multimodal models.** Text + image + audio in one model. *Depends on:* N20, N25b.
- **N28 · 2022 → 2024–25 · Reasoning models / test-time compute.** Chain-of-thought prompting (2022) (COT) → OpenAI o1 (Sep 2024): trained with RL to think before answering; performance improves with more train-time RL and more **test-time compute** (O1R) → DeepSeek-R1 (Jan 2025): reasoning from RL with verifiable rewards, open weights (R1). *Depends on:* N19 RL, N23 base models, verifiable data (maths, code). *Unlocks:* a **new scaling axis**: thinking longer at inference, not only training bigger.
- **N29 · 2022 → 2024–26 · Agents.** ReAct, which interleaves reasoning with tool actions (RA1); Toolformer (TF1); Anthropic's "Building effective agents" (workflows vs agents) (BEA); Model Context Protocol (Nov 2024), an open standard to connect models to tools and data (MCP); context engineering (AN4). *Depends on:* N26, N28, long context, tool use. *Unlocks:* coding agents, computer use, forward-deployed and AI-engineer job growth (Part A).

### Edge list (for a flowchart tool)
```
N1→N4  N2→N3  N3→N5  N4→N4b  N4→N8  N5→N6  N5→N7
N8→N9  N8→N10  N10b→N10  N8b→N13  N9→N15  N11..(competes)..N15
N12→N16  N13→N15  N14a→N14b→N15  N14c→N15  N14d→N15
N15→N16  N15→N18  N15→N19  N15→N18b  N10→N17
N17→N20  N18b→N20  N14a→N20  N19→N22  N19→N28
N20→N21  N20→N25b  N21→N23  N22→N24  N23→N24
N24→N26  N23→N26  N25→N25b(text-image)  N25b→N27  N20→N27
N26→N29  N28→N29  N23→N28
Enabler edges: COMPUTE→{N14b,N15,N20,N23,N28}  DATA→{N9(MNIST),N14c,N21,N24,N28}
Winter edges (dashed, "blocked"): N4b⊣N4  N6⊣N5  N7⊣N5  N10b⊣N8  N11⊣N9
```

## B3. "The idea was waiting for hardware/data": stories

| # | Idea (first appeared) | Blocked by | Unlocked by (year) | Gap |
|---|---|---|---|---|
| 1 | **CNNs reading digits**: Neocognitron 1980, LeCun 1989, LeNet-5 1998 (FU1, LC1, LC2) | Tiny datasets; CPUs too slow for big images; SVMs good enough | ImageNet (2009) + CUDA GPUs (2007/09) → **AlexNet 2012** (H1, CU1, AX1) | ~23 yrs from 1989 |
| 2 | **Backprop**: Linnainmaa 1970, Werbos 1974 (BP2) | Nobody applied it widely; little compute; perceptron backlash (MI1) | 1986 Nature paper popularised it (BP1); stayed limited until GPUs | ~16 yrs to fame, ~40 to dominance |
| 3 | **Neural word embeddings / LMs**: Bengio 2003 (NL1) | Training cost: softmax over large vocabularies on CPUs | word2vec's cheap training (2013) (W2V) → Transformers + web text (T1, CC1) | ~10–15 yrs |
| 4 | **Attention / sequence models**: LSTM 1997 (LS97) | Sequential RNNs can't parallelise; long-range memory limits | Transformer (2017) fits GPU parallelism (T1) | ~20 yrs |
| 5 | **Diffusion models**: Sohl-Dickstein 2015 (DF1) | Poor sample quality, expensive sampling | DDPM (2020) + latent diffusion (2022) + GPU scale (DF2, DF3) | ~5–7 yrs |
| 6 | **Learning from human feedback**: Christiano 2017 (HP1) | Base models too weak to make preferences useful | GPT-3-scale models (2020) → InstructGPT (2022) → ChatGPT (IG1, CG1) | ~5 yrs |
| 7 | **Mixture of Experts**: Jacobs et al. 1991 → Shazeer 2017 (MOE) | No hardware or distributed systems for sparse routing at scale | Large GPU/TPU clusters; sparse frontier LLMs | ~26 yrs |
| 8 | **Chain-of-thought / "thinking longer"**: CoT prompting 2022 (COT) | Models weren't trained to reason reliably; no verifiable reward data | RL on verifiable tasks + test-time compute: o1 (2024), R1 (2025) (O1R, R1) | ~2–3 yrs (fast: the enablers already existed) |

**Pattern to illustrate:** the gaps shrink over time (decades → years → months) because compute and data stopped being the bottleneck for many ideas. A good visual: a "waiting room" or "station platform" where ideas sit until the compute train and data train arrive.

---

# Sources

**Labour data & job postings**
- L1 LinkedIn Jobs on the Rise 2025 (US): https://www.linkedin.com/pulse/linkedin-jobs-rise-2025-25-fastest-growing-us-linkedin-news-gryie (global list: https://www.linkedin.com/business/talent/blog/talent-acquisition/worlds-fastest-growing-jobs-2025)
- L2 LinkedIn Jobs on the Rise 2026 announcement: https://www.linkedin.com/posts/linkedin-news_linkedin-jobs-on-the-rise-2026-the-25-fastest-growing-activity-7414667138516471809-BOJn
- L3 Business Insider on LinkedIn 2026 list [S]: https://www.businessinsider.com/fastest-growing-jobs-in-the-us-linkedin-2026-1
- L4 ODSC summary of LinkedIn 2026 skills [S]: https://opendatascience.com/12-in-demand-ai-job-roles-2026-how-to-get-hired/
- AI1 Stanford AI Index 2025, Ch. 4 Economy (PDF): https://hai.stanford.edu/assets/files/hai_ai-index-report-2025_chapter4_final.pdf
- AI2 Lightcast on AI Index 2025: https://lightcast.io/resources/reports/stanford-ai-index-2025
- B1 BLS OOH, Data Scientists: https://www.bls.gov/ooh/math/data-scientists.htm
- B2 BLS OOH, Computer & Information Research Scientists: https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm
- B3 O*NET Data Scientists (via CareerOneStop): https://www.careeronestop.org/Toolkit/Careers/Occupations/occupation-profile.aspx?keyword=Data%20Scientists&onetcode=15-2051.00
- D1 Google DeepMind careers (RE/RS definitions): https://deepmind.google/careers/
- O1 OpenAI, Research Engineer: https://openai.com/careers/research-engineer-san-francisco/
- O2 OpenAI careers search (RE/RS, safety, policy, PM, applied roles): https://openai.com/careers/search/
- O3 OpenAI, Product Manager, Youth: https://openai.com/careers/product-manager-youth-san-francisco/
- O4 OpenAI, Forward Deployed Software Engineer: https://openai.com/careers/forward-deployed-software-engineer-sf-san-francisco/
- O5 OpenAI, Applied AI Architect (LinkedIn listing): https://fr.linkedin.com/jobs/view/applied-ai-architect-large-enterprise-at-openai-4494935799
- AN1 Anthropic jobs list: https://www.anthropic.com/careers/jobs
- AN2 Anthropic, Research Engineer / Research Scientist, Tokens: https://job-boards.greenhouse.io/anthropic/jobs/4951814008
- AN3 Anthropic, Research Scientist, Interpretability: https://job-boards.greenhouse.io/anthropic/jobs/4980427008
- AN4 Anthropic, Effective context engineering for AI agents: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- AM1 Amazon Science, Applied Scientist role descriptions: https://www.amazon.science/about
- AM2 TDS, Data vs Research vs Applied Scientist [S]: https://towardsdatascience.com/whats-the-difference-between-a-data-scientist-research-scientist-and-an-applied-scientist-30c04190c1fa/
- LS1 swyx, The Rise of the AI Engineer (30 Jun 2023): https://latent.space/p/ai-engineer/
- LS2 Latent Space, Context Engineering for Agents: https://latent.space/p/context-engineering-for-agents-lance/
- LS3 Latent Space, OpenAI Frontier Evals & Human Data: https://latent.space/p/swe-bench-dead/
- DE1 Beauchemin, The Rise of the Data Engineer: https://www.freecodecamp.org/news/the-rise-of-the-data-engineer-91be18f1e603/
- M1 Sculley et al., Hidden Technical Debt in ML Systems (NeurIPS 2015): https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html
- M2 Google Cloud, MLOps: continuous delivery and automation pipelines in ML: https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
- PE1 Doghouse, Prompt Engineer jobs are gone [S]: https://www.doghouse.nl/post/prompt-engineer-career-what-happened
- PE2 SalesforceBen citing Indeed/WSJ [S]: https://www.salesforceben.com/prompt-engineering-jobs-are-obsolete-in-2025-heres-why/
- PE3 Title-start analysis, LinkedIn post [S]: https://www.linkedin.com/posts/yaniv-pinchas_a-job-title-was-born-boomed-and-started-activity-7488137356684759041-r8Jo
- FD1 Pragmatic Engineer, Forward Deployed Engineers [S]: https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers
- FD2 Plank, What is a forward-deployed engineer [S]: https://joinplank.com/forward-deployed-engineer
- S1 Amodei et al., Concrete Problems in AI Safety (2016): https://arxiv.org/abs/1606.06565
- H1 Deng et al., ImageNet (CVPR 2009): https://doi.org/10.1109/CVPR.2009.5206848 · https://www.image-net.org/
- H2 Ouyang et al., InstructGPT (2022), human labeler methodology: https://arxiv.org/abs/2203.02155

**History of AI (papers & primary sources)**
- MP1 McCulloch & Pitts 1943: https://doi.org/10.1007/BF02478259
- TU1 Turing 1950: https://doi.org/10.1093/mind/LIX.236.433
- DA1 Dartmouth proposal 1955: http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf
- RO1 Rosenblatt 1958: https://doi.org/10.1037/h0042519
- MI1 Minsky & Papert, Perceptrons (1969): https://mitpress.mit.edu/9780262630221/perceptrons/
- XC1 McDermott, R1 expert system (1982): https://doi.org/10.1016/0004-3702(82)90021-2
- LH1 Lighthill Report 1973: https://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/p001.htm
- BP1 Rumelhart, Hinton & Williams 1986: https://doi.org/10.1038/323533a0
- BP2 Schmidhuber, Who invented backpropagation? (Linnainmaa 1970, Werbos 1974): https://people.idsia.ch/~juergen/who-invented-backpropagation.html
- HO1 Hopfield 1982: https://doi.org/10.1073/pnas.79.8.2554
- NB1 Nobel Prize in Physics 2024: https://www.nobelprize.org/prizes/physics/2024/summary/
- FU1 Fukushima, Neocognitron 1980: https://doi.org/10.1007/BF00344251
- LC1 LeCun et al. 1989, handwritten zip codes: https://doi.org/10.1162/neco.1989.1.4.541
- LC2 LeCun et al. 1998, LeNet-5: http://yann.lecun.com/exdb/publis/pdf/lecun-98.pdf
- MN1 MNIST: http://yann.lecun.com/exdb/mnist/
- VG1 Bengio, Simard & Frasconi 1994: https://doi.org/10.1109/72.279181
- LS97 Hochreiter & Schmidhuber 1997, LSTM: https://doi.org/10.1162/neco.1997.9.8.1735
- SV1 Cortes & Vapnik 1995: https://doi.org/10.1007/BF00994018
- NL1 Bengio et al. 2003, neural probabilistic LM: https://www.jmlr.org/papers/v3/bengio03a.html
- DB1 Hinton, Osindero & Teh 2006: https://doi.org/10.1162/neco.2006.18.7.1527
- CU1 NVIDIA CUDA: https://developer.nvidia.com/cuda-zone
- G1 Raina, Madhavan & Ng 2009, GPUs for deep learning: https://doi.org/10.1145/1553374.1553486
- RL1 Nair & Hinton 2010, ReLU: https://www.cs.toronto.edu/~hinton/absps/reluICML.pdf
- DR1 Srivastava et al., Dropout (JMLR 2014; arXiv 2012): https://jmlr.org/papers/v15/srivastava14a.html
- SP1 Hinton et al. 2012, DNNs for acoustic modeling: https://doi.org/10.1109/MSP.2012.2205597
- AX1 Krizhevsky, Sutskever & Hinton 2012, AlexNet: https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html
- MO1 Moore 1965: https://doi.org/10.1109/N-SSC.2006.4785860
- TPU1 Jouppi et al. 2017, TPU: https://arxiv.org/abs/1704.04760
- AC1 OpenAI, AI and Compute (2018): https://openai.com/index/ai-and-compute/
- CC1 Common Crawl: https://commoncrawl.org/
- W2V Mikolov et al. 2013: https://arxiv.org/abs/1301.3781
- SQ1 Sutskever, Vinyals & Le 2014: https://arxiv.org/abs/1409.3215
- AT1 Bahdanau, Cho & Bengio 2014: https://arxiv.org/abs/1409.0473
- GAN Goodfellow et al. 2014: https://arxiv.org/abs/1406.2661
- RES He et al. 2015, ResNet: https://arxiv.org/abs/1512.03385
- DQN Mnih et al. 2015: https://doi.org/10.1038/nature14236
- AG1 Silver et al. 2016, AlphaGo: https://doi.org/10.1038/nature16961
- MOE Shazeer et al. 2017: https://arxiv.org/abs/1701.06538
- T1 Vaswani et al. 2017: https://arxiv.org/abs/1706.03762
- GPT1 Radford et al. 2018: https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf
- BERT Devlin et al. 2018: https://arxiv.org/abs/1810.04805
- HP1 Christiano et al. 2017: https://arxiv.org/abs/1706.03741
- SL1 Kaplan et al. 2020, scaling laws: https://arxiv.org/abs/2001.08361
- GPT3 Brown et al. 2020: https://arxiv.org/abs/2005.14165
- CH1 Hoffmann et al. 2022, Chinchilla: https://arxiv.org/abs/2203.15556
- IG1 Ouyang et al. 2022, InstructGPT: https://arxiv.org/abs/2203.02155
- DF1 Sohl-Dickstein et al. 2015: https://arxiv.org/abs/1503.03585
- DF2 Ho, Jain & Abbeel 2020, DDPM: https://arxiv.org/abs/2006.11239
- DF3 Rombach et al. 2022, latent diffusion: https://arxiv.org/abs/2112.10752
- VIT Dosovitskiy et al. 2020: https://arxiv.org/abs/2010.11929
- CLIP Radford et al. 2021: https://arxiv.org/abs/2103.00020
- CG1 OpenAI, Introducing ChatGPT (Nov 2022): https://openai.com/index/chatgpt/
- COT Wei et al. 2022, chain-of-thought: https://arxiv.org/abs/2201.11903
- O1R OpenAI, Learning to reason with LLMs (Sep 2024): https://openai.com/index/learning-to-reason-with-llms/
- R1 DeepSeek-R1 (Jan 2025): https://arxiv.org/abs/2501.12948
- RA1 Yao et al. 2022, ReAct: https://arxiv.org/abs/2210.03629
- TF1 Schick et al. 2023, Toolformer: https://arxiv.org/abs/2302.04761
- BEA Anthropic, Building effective agents: https://www.anthropic.com/engineering/building-effective-agents
- MCP Anthropic, Model Context Protocol (Nov 2024): https://www.anthropic.com/news/model-context-protocol
- BL1 Sutton, The Bitter Lesson (2019): http://www.incompleteideas.net/IncIdeas/BitterLesson.html

**Verification notes**
- Fetched and checked in this session: LS1, D1, O1, O2, O4, AN1–AN3, AM1, AI1, B1, B2, LH1 (located), FD1/FD2 excerpts, PE1–PE3 excerpts, L1/L3/L4 excerpts.
- Cited from well-established bibliographic records, not re-fetched this session: the Part B paper DOIs/arXiv IDs and specific figures (AlexNet 15.3% vs 26.2%; Raina et al. ~70x; ImageNet ~3.2M images; AI & Compute 3.4-month doubling; InstructGPT ~40 labelers). Spot-check these before printing on the final map.
- The "Second AI winter" node has no single primary paper. If a citation is needed, use XC1 for the expert-system context plus a history source of your choice.
