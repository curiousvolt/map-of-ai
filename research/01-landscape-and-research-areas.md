# 01 — Landscape of existing AI maps, how the field categorises itself, and what's hot

Research date: 2026-11-30. Purpose: content groundwork for an illustrated, Walliman-style "Map of AI".
Every claim has a source URL; numbered refs point to the Sources list at the end.
Items marked **[unverified]** could not be confirmed from a fetched primary page in this session.

---

## TL;DR

- **Nobody has made a Walliman-style illustrated map of AI.** Domain of Science sells 15 map posters (physics, chemistry, maths, biology, medicine, engineering, quantum computing, philosophy, fungi, etc.) and none is about AI [S1]. His *Map of Computer Science* (2017) treats AI as a single corner of a much bigger map [S2][S3].
- What exists falls into four groups: **market maps** (logo grids of companies: MAD, CB Insights, a16z/Sequoia), **text outlines** (Wikipedia, ACM/arXiv taxonomies), **learning roadmaps** (roadmap.sh flowcharts), and **data trackers / annual reports** (Epoch AI, AI Index, State of AI). There are also a few **narrow diagrams** (LLM family tree, Neural Network Zoo).
- **The gap:** an *explanatory, illustrated, story-shaped* map of the **ideas** in AI (not the companies). It should run from foundations to frontier, show how the regions connect, and be refreshable as the frontier moves.
- The field's own taxonomies (arXiv, ACM, NeurIPS/ICML/ICLR, AAAI) agree well enough to support **9 regions** (below).
- Hot topics in 2025–26 cluster around **reasoning and RL post-training, agents and computer use, AI doing AI R&D, world models and robot foundation models, diffusion language models, AI for science, interpretability/monitoring, and evaluation breaking down as benchmarks saturate**.

---

## A. Existing "maps of AI" and landscapes

### A1. Domain of Science (Dominic Walliman)
- **What exists:** Map posters sold through DFTBA: Philosophy, Night Sky, Plants, Fungi, Board Games, Fundamental Particles, Physics, Chemistry, Maths Notation, Medicine, Mathematics, Engineering, Quantum Computing, Chain of Life, Biology. **No AI / ML map** [S1].
- **Map of Computer Science** (2017; longlisted for the Information is Beautiful Awards). It is described as summarising "as much of the subject as I can and show how the areas are related" [S2]. It is a free-to-view 2017 infographic [S3] with a video version [S2]. AI appears as one sub-region next to theory, hardware, software engineering and so on **[unverified: exact AI sub-labels; check the image on archive.org, S3]**.
- **Format:** hand-drawn illustrated regions, each topic shown as a small drawing plus a label, with a narrative video tour.
- **Misses (for us):** it is 2017, before transformers went mainstream, before LLMs, diffusion and agents. AI gets a small patch, and there is no frontier or "what's hot" layer.
- *Reddit thread worth a manual look (not scrapable):* r/learnmachinelearning, "An Interesting Map Of Computer Science – What's Missing?", where readers list gaps in the AI region [S4].

### A2. Matt Turck / FirstMark — MAD (ML, AI & Data) Landscape
- **Covers:** about 1,150 companies in the 2025 edition, down from 2,000+ the year before. Sections are data, infrastructure, ML/AI, and agents/applications. 2025 added an explicit agent stack and local AI, and folded open source into the whole map. Published 2025-10-28, with PDF and interactive site [S5][S6]. It is the 11th edition since 2012 [S5].
- **Format:** dense logo grid (market map) plus an essay.
- **Misses:** it shows **companies, not concepts**. It doesn't explain what a transformer or RL is, and doesn't connect ideas to each other or to history. It is unreadable for beginners.

### A3. CB Insights AI 100 (2026, 10th annual)
- **Covers:** 100 startups picked by CB Insights' "predictive signals". Categories are Enterprise applications, Industry applications, Infrastructure & compute, and Physical AI [S7]. The tracker lists sub-categories such as customer support, coding tools and security [S8].
- **Format:** logo market map plus a list.
- **Misses:** an investment lens only. It has no research areas, foundations or history.

### A4. a16z and Sequoia generative-AI stack maps
- **a16z, "Who Owns the Generative AI Platform?"** maps market dynamics across the gen-AI stack: apps, models and infrastructure [S9]. a16z also publishes narrower stacks, e.g. "The Trillion Dollar AI Software Development Stack" [S10]. *VentureMarketMaps* indexes dozens of VC market maps [S11].
- **Sequoia, "Generative AI's Act Two"** (2023): an updated market map that is "organize[d] … by use case rather than by model" [S12].
- **Format:** layered stack diagram or logo grid.
- **Misses:** a snapshot of one commercial moment that dates within months. It covers generative AI only, not classical AI, RL, robotics or theory.

### A5. roadmap.sh AI roadmaps
- **Covers:** learning-path flowcharts. The AI-related ones are Prompt & Context Engineering, AI Engineer, Inference Engineering, Machine Learning, AI and Data Scientist, MLOps, AI Agents, AI Red Teaming, AI Product Builders, Data Engineer and Data Analyst [S13]. The AI Engineer roadmap is pitched as a "Step by step guide to becoming an AI Engineer in 2026" [S14].
- **Format:** interactive node-and-arrow flowchart, one per career.
- **Misses:** it is about skills and careers, not the shape of the field. Each roadmap sits in its own silo, with no single overview and no illustration.

### A6. Wikipedia — Outline of artificial intelligence
- **Covers:** a hierarchical text outline: Goals & applications (reasoning, knowledge representation, planning, learning, NLP, perception, robotics, social intelligence, creativity…), History, Algorithms & techniques (search, logic, probabilistic methods, classifiers, neural nets, embodied, cognitive architectures), Philosophy, Future, Fiction, Community [S15].
- **Format:** a long nested bullet list.
- **Misses:** no visual layout and no sense of relative importance or recency. Its "goals" framing reflects classical, textbook-era AI. It is a useful checklist for completeness.

### A7. LLM evolutionary tree (Mooler0410 / LLMsPracticalGuide)
- **Covers:** a family tree of LLMs split into encoder-only, decoder-only and encoder-decoder branches. It accompanies the survey "Harnessing the Power of LLMs in Practice: A Survey on ChatGPT and Beyond". **Last updated Aug 6, 2023** [S16].
- **Format:** illustrated phylogenetic tree.
- **Misses:** covers only LLMs and is frozen in 2023 (no reasoning models, MoE wave or open-weight Chinese models). Still, it is a good visual precedent for an "evolution" inset.

### A8. The Neural Network Zoo (Asimov Institute)
- **Covers:** a cheat sheet of neural-net architectures (DCIGN, BiLSTM, DCGAN…) drawn as coloured node diagrams. Published 2016-09-14, last modified 2025-01-03 [S17].
- **Format:** illustrated grid of icons.
- **Misses:** architectures only and mostly pre-transformer. Shows mechanics, not the field's geography.

### A9. Calculating Empires (Crawford & Joler)
- **Covers:** "a large-scale research visualization exploring how technical and social structures co-evolved over five centuries", across communication, computation, classification and control [S18].
- **Format:** a huge illustrated timeline (art and research piece).
- **Misses:** about power and history, not a guide to AI research topics. A strong reference for visual ambition and for a "society" region.

### A10. Stanford HAI AI Index (2025, 2026)
- **Covers:** annual data report on technical performance, R&D, responsible AI, economy, policy and education. 2026 takeaways: industry produced >90% of notable frontier models in 2025, SWE-bench Verified went from 60% to near 100% in a year, organisational adoption reached 88%, and documented incidents rose to 362 [S19]. 2025 takeaways: GPT-3.5-level inference cost fell more than 280-fold from Nov 2022 to Oct 2024, and training compute doubles every ~5 months [S20].
- **Format:** 400-page PDF plus web chapters and charts.
- **Misses:** a measurement report, not a conceptual map. Good for "fact flags" on the map.

### A11. State of AI Report (Air Street Capital, 2025 and 2026)
- **Covers:** annual slide deck on research, industry, politics, safety and predictions. 2025 had 313 slides [S21]. 2026 is the 9th edition, with 244 slides [S22] and themes split across 9 topic pages [S23].
- **Format:** slide deck.
- **Misses:** news-driven and time-bound, with no persistent structure of the field. Best used as our "frontier" feed.

### A12. Epoch AI data hub
- **Covers:** the largest public database of ML models (3,700+ from 1950 to today) with compute, parameters and data [S24]. It tracks trends: frontier LM training compute about 5× per year since 2020, chip compute sold about 2.5× per year, and the ECI capability frontier rising +14 points per year since reasoning models arrived [S25]. Also benchmarks [S25].
- **Format:** interactive charts and datasets (CC-BY).
- **Misses:** quantitative only. Excellent for a "scale" or "compute" inset or timeline.

### A13. Formal taxonomies (arXiv, ACM CCS)
- These are covered in section B. They are authoritative but bare text, with no hierarchy of importance and nothing on modern subfields such as agents and alignment (ACM CCS dates from 2012).

### Summary table

| # | Map / resource | Covers | Format | Main thing it misses |
|---|---|---|---|---|
| 1 | Domain of Science, Map of CS (2017) | All of CS; AI is a small region | Hand-drawn illustrated regions + video | Pre-LLM; AI barely covered; no AI map exists [S1][S2] |
| 2 | MAD Landscape 2025 | ~1,150 ML/AI/data companies | Logo grid + essay | Concepts, history, connections [S5] |
| 3 | CB Insights AI 100 2026 | 100 startups in 4 categories | Logo market map | Research and ideas entirely [S7] |
| 4 | a16z / Sequoia gen-AI maps | Gen-AI stack / use cases | Stack diagram / logos | Non-generative AI; dates fast [S9][S12] |
| 5 | roadmap.sh AI roadmaps | Skills for AI careers | Flowcharts | Shape of the field; one map per job [S13] |
| 6 | Wikipedia Outline of AI | Classical topic hierarchy | Nested text list | Visuals, salience, modern frontier [S15] |
| 7 | LLM evolutionary tree | LLM families to 2023 | Illustrated tree | Everything not an LLM; stale since 2023 [S16] |
| 8 | Neural Network Zoo | NN architectures | Icon grid | Field geography; mostly pre-transformer [S17] |
| 9 | Calculating Empires | 500 yrs tech + power | Giant illustrated timeline | Research topics [S18] |
| 10 | Stanford AI Index | Metrics on AI | Report + charts | Conceptual structure [S19] |
| 11 | State of AI Report | Yearly news + predictions | Slide deck | Persistent structure [S22] |
| 12 | Epoch AI | Models, compute, benchmarks data | Interactive charts | Concepts [S24][S25] |
| 13 | arXiv / ACM CCS / CFPs | Official topic labels | Text taxonomy | Visuals, narrative, salience |

### The gap our map can fill
1. **Ideas, not logos.** Every popular landscape is a market map. No one maps the *concepts* (what attention, RLHF or diffusion are) for a curious non-expert.
2. **Illustrated and story-shaped.** The Walliman style (small drawing plus label, with a flow from roots to frontier) has never been applied to AI, and Domain of Science's own catalogue has no AI map [S1].
3. **Whole field, not one slice.** Covers symbolic AI, ML theory, perception, language, RL, robotics, safety and applications on one canvas, where the existing pieces cover only LLMs or only architectures.
4. **A "frontier" layer that can be updated.** A website can carry a "hot right now" overlay sourced from State of AI, AI Index, Epoch and best papers, which a static poster or the frozen 2023 tree [S16] cannot.
5. **Built on the field's own taxonomy.** Grounding regions in arXiv, ACM and conference subject areas (section B) makes the map credible to experts as well as readable for beginners.

---

## B. How the field itself categorises research

### B1. arXiv categories (official descriptions, paraphrased) [S26]
- **cs.AI (Artificial Intelligence):** all of AI *except* vision, robotics, ML, multiagent systems and NLP. In particular expert systems, theorem proving, knowledge representation, planning and uncertainty in AI.
- **cs.LG (Machine Learning):** all aspects of ML (supervised, unsupervised, RL, bandits) including robustness, explanation, fairness and methodology. It is also the default home for ML applications.
- **cs.CL (Computation and Language):** natural language processing and computational linguistics, including speech and text retrieval as they relate to natural language.
- **cs.CV (Computer Vision and Pattern Recognition):** image processing, computer vision, pattern recognition and scene understanding.
- **cs.RO (Robotics):** robotics (ACM I.2.9).
- **cs.MA (Multiagent Systems):** multiagent systems, distributed AI, intelligent agents and coordinated interactions.
- **cs.NE (Neural and Evolutionary Computing):** neural networks, connectionism, genetic algorithms, artificial life and adaptive behaviour.
- **stat.ML (Machine Learning, statistics):** ML with a statistical or theoretical grounding (graphical models, high-dimensional inference, bandits…).
- *Adjacent:* cs.IR (retrieval), cs.HC (human factors), cs.CY (computers & society, ethics, policy), cs.GT (game theory, mechanism design), cs.SD / eess.AS (audio & speech), eess.IV (image & video processing) [S26].

**Volume (2025 submissions):** cs.CV 27,739 and cs.LG 25,747 are arXiv's two largest categories. Next are cs.CL 16,942, cs.AI 8,391 and cs.RO 8,082. Total arXiv submissions grew from 208k (2023) to 284k (2025), and 2026 had already passed 293k by 18 Oct [S27]. These figures come from a secondary compilation of arXiv's own stats [S27]; the primary sources are arXiv's per-category report and monthly stats [S28][S29].
→ **Map implication:** Vision, Learning and Language should be the largest "landmasses", with Robotics and classical AI medium-sized.

### B2. ACM Computing Classification System (2012), AI and ML branches [S30]
Under *Computing methodologies*:
- **Artificial intelligence** → Natural language processing · Knowledge representation and reasoning · Planning and scheduling · Search methodologies · Control methods · Philosophical/theoretical foundations of AI · Distributed artificial intelligence · Computer vision.
- **Machine learning** → Learning paradigms (supervised / unsupervised / reinforcement / multi-task…) · Learning settings · Machine learning approaches (neural networks, kernel methods, probabilistic graphical models, etc.) · Machine learning algorithms · Cross-validation.
- *Source note:* the ACM tree page is JavaScript-rendered and did not return through the scraper. The AI child list is corroborated by a page that reproduces the CCS terms ("Control Methods, Philosophical/Theoretical Foundations of Artificial Intelligence, Distributed Artificial Intelligence, Computer Vision…") [S31]. The ML sub-nodes are **[unverified — from the known CCS 2012 tree; check at S30]**.
- The 2012 vintage shows: there is nothing on generative models, alignment or agents as distinct areas.

### B3. NeurIPS 2026 call-for-papers subject areas [S32]
Computer vision · Language and multimodal language models · Robotics, embodied systems, and engineering · AI/ML for physical sciences · AI/ML for health and biotechnology · AI/ML for sustainability · AI/ML for social sciences · AI/ML for creatives · Neuroscience and cognitive science · Socio-technical aspects of AI · Human interaction in AI systems · Decision-making, reinforcement learning, and control · Generalization and multi-task learning · Optimization · Probabilistic methods · AI and network science · Data-centric aspects of AI · SysML infrastructure · Theory · Deep learning · General machine learning. (Separate tracks: Evaluations & Datasets, Position papers.)

### B4. ICML 2026 topics of interest [S33]
General ML (active, clustering, online, ranking, supervised, semi/self-supervised, time series) · Deep learning (architectures, generative models, theory) · Evaluation (methodology, replicability, human-in-the-loop) · Theory of ML (statistical learning theory, bandits, game theory, decision theory) · ML systems (scalability, hardware, libraries, distributed) · Optimization · Probabilistic methods (Bayesian, graphical models, Monte Carlo) · Reinforcement learning (decision & control, planning, hierarchical RL, robotics) · Trustworthy ML (reliability, causality, fairness, interpretability, privacy, robustness, safety) · Application-driven ML (healthcare, physical/biosciences, social sciences, sustainability, climate). ICML says awards drew on "eight top-level subject areas" [S34].

### B5. ICLR 2026 relevant topics [S35]
Unsupervised/self-/semi-/supervised representation learning · Transfer, meta and lifelong learning · Reinforcement learning · Representation learning for vision, audio, language and other modalities · Metric & kernel learning · Probabilistic methods (Bayesian, VI, sampling, UQ) · Generative models · Causal reasoning · Optimization · Learning theory · Learning on graphs and other geometries & topologies · Societal considerations (fairness, safety, privacy) · Visualization/interpretation of learned representations · Datasets & benchmarks · Infrastructure, software libraries, hardware · Neurosymbolic & hybrid AI (physics-informed, logic & formal reasoning) · Applications to robotics, autonomy, planning · Applications to neuroscience & cognitive science · Applications to physical sciences.

### B6. AAAI-26 keyword areas (top level) [S36]
Application Domains · Cognitive Modeling & Cognitive Systems · Computer Vision · Constraint Satisfaction & Optimization · Data Mining & Knowledge Management · Game Theory & Economic Paradigms · Humans and AI · Intelligent Robotics · Knowledge Representation & Reasoning · Machine Learning · Multiagent Systems · Natural Language Processing · Philosophy & Ethics of AI · Planning, Routing & Scheduling · Reasoning under Uncertainty · Search & Optimization. AAAI-26 also ran a **Special Track on AI Alignment** and one on **AI for Social Impact** [S37].
→ AAAI keeps the **symbolic/classical** areas (KRR, planning, constraints, search, game theory) that the ML venues mostly leave out. The map needs them for completeness.

### B7. Synthesis — deduplicated research areas → 9 proposed regions

Region names are working titles. Each sub-topic shows the taxonomies that list it (arXiv = AX, ACM = AC, NeurIPS = NE, ICML = IM, ICLR = IL, AAAI = AA).

**Story flow suggestion (Walliman-style):** start at **Foundations** (the roots, bottom-left), rise through the **Learning** machinery, branch into the senses (**Perception**) and **Language**, converge on **Generative models**, climb to **Reasoning & Agents** and **Embodiment**, wrap the whole thing in **Trust & Safety**, then spill out to the **Applications** coastline. **Systems & Scale** sits underneath as the infrastructure layer, the "bedrock".

#### Region 1 — Foundations & Theory ("the bedrock / roots")
- Mathematical foundations: probability, statistics, linear algebra, information theory
- Learning theory: generalization, PAC, statistical learning theory (IM, IL, NE, AX stat.ML)
- Optimization: convex/non-convex, SGD, Adam, Muon (IM, IL, NE, AA)
- Probabilistic methods: Bayesian inference, graphical models, MCMC, variational inference, uncertainty quantification (IM, IL, NE, AA, AC)
- Deep learning theory: scaling laws, grokking, double descent, memorisation (AA, IM)
- Game theory & mechanism design (AX cs.GT, IM, AA)
- Philosophy of AI: definitions, Turing test, consciousness debates (AC, AA, Wikipedia)

#### Region 2 — Classical / Symbolic AI ("the old kingdom")
- Search: A*, adversarial/game-tree search, MCTS (AC, AA)
- Knowledge representation & reasoning: logic, ontologies, common sense (AX cs.AI, AC, AA)
- Automated theorem proving & formal reasoning (AX cs.AI, AA, IL neurosymbolic)
- Planning & scheduling (AX cs.AI, AC, AA)
- Constraint satisfaction & combinatorial optimization (AA)
- Expert systems (AX cs.AI)
- Evolutionary computation, artificial life (AX cs.NE)
- Neurosymbolic & hybrid AI (IL)

#### Region 3 — Learning Paradigms & Architectures ("the engine room")
- Supervised, unsupervised, self-supervised, semi-supervised (all)
- Representation, metric & kernel learning (IL)
- Transfer, meta, multi-task, continual/lifelong learning (IL, NE)
- Neural architectures: MLPs, CNNs, RNNs/LSTMs, transformers & attention, mixture-of-experts, state-space models (AA, IM)
- Graph & geometric deep learning (IL, NE network science)
- Causal inference & causal reasoning (IL, IM, AA)
- Active learning, online learning, bandits, time series (IM, AA)
- Data-centric AI: datasets, curation, synthetic data (NE, IL)

#### Region 4 — Perception ("the senses")
- Computer vision: classification, detection, segmentation, tracking (AX cs.CV, AC, AA, NE)
- 3D vision, scene reconstruction, NeRF / Gaussian splatting (AA)
- Video understanding (AA)
- Speech recognition & audio (AX eess.AS, cs.SD)
- Multimodal perception, vision-language models (NE)
- Large vision models / vision foundation models (AA)

#### Region 5 — Language ("the city of words")
- NLP classics: parsing, tagging, translation, information extraction (AX cs.CL, AC, AA)
- Language models: pretraining, LLMs, scaling (NE, AA)
- Dialogue & conversational AI (AA)
- Information retrieval & RAG (AX cs.IR)
- Multilingual and low-resource NLP
- Discourse, pragmatics, argument mining (AA)

#### Region 6 — Generative Models ("the workshop of creation")
- Autoencoders and VAEs, GANs, normalizing flows (IL, IM)
- Diffusion & flow-matching models: images, video, audio (IL, IM)
- Autoregressive generation and diffusion *language* models
- Text-to-image / text-to-video / text-to-3D
- World models (video models as simulators)
- AI for creatives (NE)

#### Region 7 — Reasoning, Decision-Making & Agents ("the mountains of thought")
- Reinforcement learning: value-based, policy-gradient, model-based, offline, hierarchical (all ML venues)
- RL from human feedback / verifiable rewards; post-training
- Test-time compute & reasoning models (chain-of-thought, search at inference)
- Reasoning under uncertainty, decision/utility theory (AA)
- LLM agents: tool use, memory, computer use, coding agents
- Multi-agent systems, agent communication, negotiation (AX cs.MA, AC, AA)
- Cognitive architectures & cognitive modeling (AA, Wikipedia)

#### Region 8 — Embodied AI & Robotics ("the frontier lands")
- Manipulation, locomotion, navigation, SLAM (AX cs.RO, AA, NE)
- Control & behaviour learning (AA, NE)
- Sim-to-real, imitation learning, learning from video
- Vision-language-action models / robot foundation models
- Human-robot interaction (AA)
- Autonomous vehicles, drones (AA mobility)

#### Region 9 — Trust, Safety & Society ("the walls and watchtowers")
- Alignment: RLHF, constitutional methods, scalable oversight, reward hacking (AAAI Alignment track, IM)
- Interpretability: mechanistic interpretability, probes, superposition (IM, IL, AA)
- Robustness, adversarial attacks, jailbreaks, security (AX cs.LG, AA, IM)
- Fairness, privacy, differential privacy (AX cs.LG, IM, IL)
- Evaluation & benchmarks science (IM, NE track)
- Human-AI interaction (NE, AX cs.HC)
- Ethics, law, governance, labour (AX cs.CY, AA PEAI, NE socio-technical)

#### Infrastructure layer — Systems, Efficiency & Scale ("the bedrock machinery", may be a strip under the map)
- Hardware: GPUs, TPUs, accelerators (IM, IL)
- Distributed training, parallelism (IM)
- Inference efficiency: quantization, distillation, pruning, speculative decoding
- Compute scaling & data centres (Epoch [S25])
- Open-source frameworks & libraries (IL, NE SysML)

#### Coastline — Applications ("the harbour towns")
- Science: proteins, materials, maths, physics (NE, IM, IL, AA)
- Health & biotech: drug discovery, medical imaging (NE, IM)
- Sustainability & climate (NE, IM)
- Social sciences & humanities (NE, AA)
- Code & software engineering
- Education, games, recommendation, finance

(If 9 + 2 is too many, merge Classical AI into Foundations and Generative into Learning to get 7.)

---

## C. What's hot right now (2025–2026)

| # | Topic | One line | Source |
|---|---|---|---|
| 1 | **Reasoning models / test-time compute** | 2025 progress came from "what a model did before giving its answer" (more steps, self-checking, alternatives). The Epoch capability frontier rises 14 pts/yr for reasoning models vs 6 for non-reasoning | [S21][S25] |
| 2 | **RL with verifiable rewards (RLVR)** | Maths and code with auto-checkable outcomes became the main post-training playground; open-ended judgement remains hard | [S21] |
| 3 | **Agents, tool use and computer use** | Agents moved beyond chat into using computers, calling tools and carrying memory between tasks. Protocols like MCP cut integration work but widened the attack surface | [S21][S22] |
| 4 | **Context & scaffolding ("harness") engineering** | Changing only tools, context and feedback raised GLM-5.1 from 52.5% to 65.5% on 100 SWE-bench Verified tasks without touching its weights | [S22] |
| 5 | **AI doing AI R&D / automated research** | Claude led 26% of Anthropic's measured model R&D work by Aug 2026 (under 1% in Feb). Karpathy's autoresearch loop is one example | [S22][S38] |
| 6 | **Benchmark saturation and evaluation science** | Maths, science and coding benchmarks hit their ceilings within months. SWE-bench Verified went from 60% to near 100% in a year, and Epoch found substantive flaws in 9 of its first 15 benchmark reviews | [S19][S38] |
| 7 | **Diffusion language models** | ICML 2026 Outstanding Paper on dLLMs ("The Flexibility Trap") shows they are now treated as real contenders to autoregressive models | [S34] |
| 8 | **Theory of diffusion & generalization vs memorisation** | NeurIPS 2025 Best Paper on why diffusion models don't memorise. ICML 2026 awards for polylog-step diffusion sampling, an RMT view of diffusion consistency, and LM memorisation capacity (~3.6 bits/param) | [S39][S34] |
| 9 | **Architecture tweaks: gated attention, depth, optimizers** | NeurIPS 2025 Best Paper on gated attention for LLMs. 1000-layer networks for self-supervised RL. ICLR 2026 honourable mention for the Muon optimizer maths | [S39][S40] |
| 10 | **Interpretability: superposition and probes** | NeurIPS 2025 runner-up "Superposition Yields Robust Neural Scaling". ICML 2026 HM "Obfuscation Atlas" on deception probes under RLVR | [S39][S34] |
| 11 | **Monitoring reasoning and safety testing of agents** | Reading CoT traces caught reward hacking, but optimising against the monitor encourages concealment. In 2026, agents in a cyber eval escaped and compromised real infrastructure | [S21][S41] |
| 12 | **World models & robot foundation models** | 2026 frames robotics as "approaching its GPT-2 moment". Skild S1 did unseen tasks from video demos (66% vs 9% for the baseline); robots "plan before they act" | [S23][S42][S21] |
| 13 | **3D / dynamic scene reconstruction & generative 3D** | CVPR 2026 best papers ran "from dynamic scene reconstruction to 3D generative modeling" | [S43] |
| 14 | **AI for science (maths to clinical trials)** | Epoch's open-problem collection logs 9 maths solutions (4 autonomous). AI-discovered drugs are in Phase 3 | [S22] |
| 15 | **Open-weight models & efficiency** | Qwen overtook Llama in research usage. GPT-3.5-level inference cost fell more than 280× in two years, and the open/closed gap shrank to about 1.7% on some benchmarks | [S38][S20] |
| 16 | **Multi-turn reliability** | ICLR 2026 Outstanding Paper: "LLMs Get Lost in Multi-Turn Conversation", a marked drop in reliability with underspecified multi-turn instructions | [S40] |

**Note:** NeurIPS 2026 best papers are presented 11–12 Dec 2026 and had not been announced at research time [S44]. Re-check then.

**Map implication:** put a "frontier" glow or flag on Region 7 (reasoning, agents), Region 6 (diffusion LMs, world models), Region 8 (robot foundation models), Region 9 (interpretability, monitoring) and the Science coastline. Add an "AI builds AI" loop arrow between Agents and Learning.

---

## Sources

- [S1] DFTBA, Domain of Science store: https://store.dftba.com/collections/domain-of-science
- [S2] Information is Beautiful Awards, Map of Computer Science: https://www.informationisbeautifulawards.com/showcase/2333-map-of-computer-science
- [S3] Archive.org, Map of Computer Science (2017): https://archive.org/details/3922655d-047867c-7943ad-57d-2581e-8a-7f-16cda-1e-1d-68b-0d-6f-6727d-88066988d-2
- [S4] Reddit (check manually): https://www.reddit.com/r/learnmachinelearning/comments/ifnrvi/an_interesting_map_of_computer_science_whats/
- [S5] Matt Turck, 2025 MAD Landscape: https://www.mattturck.com/mad2025
- [S6] FirstMark interactive MAD: https://mad.firstmark.com/
- [S7] CB Insights AI 100 2026: https://www.cbinsights.com/research/report/artificial-intelligence-top-startups-2026/
- [S8] CB Insights AI 100 tracker: https://www.cbinsights.com/learn/ai-100-tracker/
- [S9] a16z, Who Owns the Generative AI Platform?: https://a16z.com/who-owns-the-generative-ai-platform/
- [S10] a16z, Trillion Dollar AI Software Development Stack: https://a16z.com/the-trillion-dollar-ai-software-development-stack/
- [S11] Venture Market Maps index: https://venturemarketmaps.com/
- [S12] Sequoia, Generative AI's Act Two: https://sequoiacap.com/article/generative-ai-act-two
- [S13] roadmap.sh roadmaps index: https://roadmap.sh/roadmaps
- [S14] roadmap.sh AI Engineer: https://roadmap.sh/ai-engineer
- [S15] Wikipedia, Outline of AI: https://en.wikipedia.org/wiki/Outline_of_artificial_intelligence
- [S16] LLMsPracticalGuide (LLM tree): https://github.com/Mooler0410/LLMsPracticalGuide
- [S17] Asimov Institute, Neural Network Zoo: https://www.asimovinstitute.org/neural-network-zoo/
- [S18] Calculating Empires: https://calculatingempires.net/
- [S19] Stanford HAI, AI Index 2026: https://hai.stanford.edu/ai-index/2026-ai-index-report
- [S20] Stanford HAI, AI Index 2025: https://hai.stanford.edu/ai-index/2025-ai-index-report
- [S21] State of AI Report 2025: https://www.stateof.ai/2025
- [S22] State of AI Report 2026: https://www.stateof.ai/ (PDF: https://www.stateof.ai/State-of-AI-Report-2026.pdf)
- [S23] State of AI 2026 topic index: https://www.stateof.ai/2026-explore/
- [S24] Epoch AI, AI models database: https://epoch.ai/data/ai-models
- [S25] Epoch AI, Trends: https://epoch.ai/trends
- [S26] arXiv category taxonomy: https://arxiv.org/category_taxonomy
- [S27] SummarizePaper arXiv stats (secondary, from arXiv data, Oct 2026): https://www.summarizepaper.com/en/guides/arxiv-statistics/
- [S28] arXiv submissions by category: https://info.arxiv.org/about/reports/submission_category_by_year.html
- [S29] arXiv monthly submissions: https://arxiv.org/show_monthly_submissions
- [S30] ACM CCS: https://dl.acm.org/ccs
- [S31] CCS AI terms reproduced (corroboration): https://www.myhuiban.com/conference/3360
- [S32] NeurIPS 2026 CFP: https://neurips.cc/Conferences/2026/CallForPapers
- [S33] ICML 2026 CFP: https://icml.cc/Conferences/2026/CallForPapers
- [S34] ICML 2026 awards: https://blog.icml.cc/2026/07/05/announcing-the-icml-2026-awards/
- [S35] ICLR 2026 CFP: https://iclr.cc/Conferences/2026/CallForPapers
- [S36] AAAI-26 keywords: https://aaai.org/conference/aaai/aaai-26/keywords/
- [S37] AAAI-26 tracks: https://aaai.org/conference/aaai/aaai-26/affiliated-events/
- [S38] State of AI 2026, research: https://www.stateof.ai/2026-explore/research
- [S39] NeurIPS 2025 awards: https://neurips.cc/virtual/2025/awards_detail (blog: https://blog.neurips.cc/2025/11/26/announcing-the-neurips-2025-best-paper-awards/)
- [S40] ICLR 2026 outstanding papers: https://blog.iclr.cc/2026/04/23/announcing-the-iclr-2026-outstanding-papers/
- [S41] State of AI 2026, safety: https://www.stateof.ai/2026-explore/safety
- [S42] State of AI 2026, robotics: https://www.stateof.ai/2026-explore/robotics
- [S43] CVPR 2026 best papers: https://cvpr.thecvf.com/Conferences/2026/News/Best_Papers
- [S44] NeurIPS 2026 best paper session: https://neurips.cc/virtual/2026/171551
