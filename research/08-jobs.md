# 08 — The jobs layer: who works on what, and how much demand there is

Research for the "Map of AI" jobs layer. This file **extends** `02-roles-and-evolution.md` Part A (16 role profiles, LinkedIn 2025/2026, BLS, swyx's "API line"). It does not repeat those profiles. Instead it adds:

1. **Live job-posting samples** pulled on **2026-11-30** for 17 job titles (about 330 postings in total).
2. **Updated demand data**: Stanford AI Index 2026 (Lightcast), LinkedIn 2026, Indeed Hiring Lab 2026.
3. **A pipeline view** (create the model → shape it → engineer it for the cloud → build agents and products), with every role placed on it.
4. **"How to tell these roles apart"**, which is the part learners find most confusing.

Machine-readable version: `research/data/jobs.draft.json`. Its `mapTopics` use the topic ids from `research/data/topics.draft.json`, so every topic card can say "who works on this".

Confidence key (same as 02): **[P]** primary (official posting, government or report data). **[S]** secondary (press, blogs, aggregator snippets). **[J]** our own job-posting sample (see method below).

---

## 0. Method and honest limits of the job sample

- **Tool:** the Firecrawl `jobs_search` tool, queried on 2026-11-30, mostly with `location: United States`. One AI Engineer query ran without a location filter and returned many European postings. It mixes employer boards (Greenhouse, Ashby, Lever, Workday, Workable, SmartRecruiters), which were read live and marked "open", with aggregator rows (Indeed, Glassdoor, JobLeads), which are marked "unverified" and may be stale or re-posted.
- **Sample sizes:** 14–25 rows per title, about 330 in all. Only about 5 rows per query came with a **full description** (the employer-board reads). The rest have a title, employer, salary and a short snippet. **The skill and topic frequencies below come mainly from those ~5 full descriptions plus the snippets for each role, so read them as "what shows up repeatedly", not as statistics.**
- **Salaries** are posted base-pay ranges, mostly US, mostly from aggregator rows. Pay-transparency laws (CA, NY, WA, CO…) make US ranges common. Equity is excluded. JobLeads rows sometimes show odd ranges (one research-engineer row said $13k–$26k), so outliers were ignored.
- **Noise:** "Applied Scientist" pulled in non-AI lab scientists (electrochemistry, biology). "AI Safety Researcher" matched only 8 of 17 rows exactly. "Data Engineer AI" is biased towards AI-flavoured data roles. Each profile says so where it matters.
- **Seniority** was judged from titles only (Senior/Staff/Lead/Principal versus none, or Junior/Associate/Intern/Graduate). Treat it as approximate.
- **Privacy:** no names of individuals were collected. Company names are kept, because the employer type is the useful signal.

---

## 1. The pipeline: from raw model to working product

The user's question: how do applied AI, AI engineering, ML engineering and research differ? The clearest answer is to follow a model through its life. Each stage below maps onto map regions in `topics.draft.json`.

```
 ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────────┐   ┌───────────────────────┐
 │ 1. CREATE        │ → │ 2. SHAPE         │ → │ 3. ENGINEER / SERVE  │ → │ 4. BUILD WITH IT      │
 │ pretraining      │   │ post-training    │   │ inference & cloud    │   │ apps, RAG, agents     │
 │ region:          │   │ region: shaping  │   │ region: engineering, │   │ region: agents,       │
 │ pretraining,     │   │ (fine-tuning,    │   │ infrastructure       │   │ applied               │
 │ architectures    │   │ RLHF, RLVR, evals│   │ (serving, KV cache,  │   │ (RAG, tools, MCP,     │
 │                  │   │ safety training) │   │ quantisation, GPUs)  │   │ harnesses, evals)     │
 └──────────────────┘   └──────────────────┘   └──────────────────────┘   └───────────────────────┘
  Research Scientist     Research Engineer       Inference / Perf Eng.      AI Engineer
  Research Engineer      (post-training)         AI Infra / GPU Eng.        Applied AI Engineer
  Data/pretraining eng.  Safety researcher       MLOps / ML Platform        Agent / Harness Engineer
  Human-data experts →   Human-data experts      Solutions Architect        Forward-Deployed Engineer
                         Applied Scientist (lab) (infrastructure kind)      AI PM, AI Solutions Architect
 ─────────────────────── underneath all four: Data Engineers (pipelines) + hardware/data centres ─────────
 ─────────────────────── alongside all four: Safety, Policy & Governance (rules, red-teaming, evals) ─────
 ─────────────────────── a parallel older track: "classic ML" (MLE, Data Scientist, Applied Scientist)
                         trains smaller task models (ranking, fraud, vision) end to end on company data
```

What our sample shows about the pipeline:

- **Stages 1–2 are concentrated in a few employers.** Research Scientist and Research Engineer postings come from frontier labs, big tech and well-funded startups (robotics, chemistry, science). Frontier labs are also mostly *not* hiring researchers: of Anthropic's 100 newest postings (out of 629 open on its Greenhouse board, 2026-11-30), only about 7 have Research or Scientist titles. Most are go-to-market, data-centre, security, policy and "Applied AI Architect" roles [J][P].
- **Stage 3 is the best-paid engineering niche in the sample.** Inference and performance roles at NVIDIA, CoreWeave, Baseten and the labs post $175k–$364k bases. Aggregator rows for one frontier lab's inference performance role show $350k–$850k. The topics named are concrete: vLLM, SGLang, TensorRT-LLM, KV cache, continuous batching, quantisation, speculative decoding, cost per token [J].
- **Stage 4 has by far the most postings and the widest spread of employers**: law-tech, airlines, lawn care, casinos, utilities, consultancies. "Agents", "RAG", "evals", "MCP" and "tool calling" are the shared vocabulary [J]. That matches Lightcast's finding that the "Agentic AI" skill cluster grew over 280% in a year (0.06% of US postings in 2024 to 0.23% in 2025, about 90,000 postings) [P, AI Index 2026 via Lightcast].

---

## 2. Demand signals (updated to late 2026)

| Signal | Figure | Source |
|---|---|---|
| Share of **all US job postings** that mention AI skills (2025) | **2.5–2.6%**: up 55% vs 2024, 72% vs 2022, 297% vs a decade ago. (2024 was 1.8% in AI Index 2025, see 02.) | [P] Stanford AI Index 2026, Ch.4, via Lightcast (AX26, LC26) |
| **Agentic AI** skill cluster (new in 2026) | 0.06% → **0.23%** of US postings, 2024→2025, about **90k postings**; "AI Agents" and "LangGraph" grew fast, while "ChatGPT", "chatbot" and "conversational AI" mentions **fell** | [P] LC26 |
| Top specialised skills in US AI postings, 2025 | Python 258,674 · computer science 257,127 · scalability 197,744 · automation 190,758 · workflow management 186,325 · data analysis 170,396 · SQL 151,191 · project management 149,865 · data science 142,120 · AWS 142,037 | [P] AX26 Ch.4 (PDF read via Firecrawl query) |
| Countries with the highest AI share of postings (2025) | Singapore 4.7%, Hong Kong 3.5%, Luxembourg 3.4%, Spain 3.3%, **US 2.6%**, UK 1.9% | [P] LC26 / AX26 |
| Where US AI postings are (2025) | California 170,881 (17.2%), Texas 80,547 (8.1%), New York 66,029 (6.6%): together about one-third | [P] LC26 |
| Young workers in AI-exposed jobs | US software developers aged 22–25: employment down **nearly 20%** from its peak. In the most AI-exposed occupations, 22–25-year-olds are down about 16% relative to the least-exposed | [P] AX26 Ch.4 highlights |
| Indeed: share of US postings mentioning AI | **7.8%** (to 31 Oct 2026), up 3.7 percentage points year over year (broader than "AI skills": it counts any AI mention) | [P] Indeed Hiring Lab data portal (IN1) |
| Indeed: AI mentions spreading | Marketing postings mentioning AI went from 8.4% to 14.9% during 2025; HR from 4.4% to 8.8% | [P] IN2 |
| Indeed: seniority tilt | Entry-level postings down 7.5% YoY, senior up 14.7% (May 2026) | [S] reported via secondary summary of Hiring Lab (IN3) |
| LinkedIn Jobs on the Rise 2026 (US) | **AI Engineer #1**, AI Consultant/Strategist #2. LinkedIn frames AI roles as builders, translators and storytellers. Reported **+143% YoY** AI-engineer postings | [P] L2 post; [S] BI (L3); [S] ODSC for 143% (L4) |
| LinkedIn, Q3 2026 | AI Engineer "among the 10 fastest-growing occupations" (Jul–Sep 2026); **entry-level hiring for AI Engineers grew 68%** | [P] LinkedIn News (LI26), search excerpt only: the page blocked scraping |
| BLS | Data Scientists +35% and Computer & Information Research Scientists +22% projected 2025–35. Still no "ML/AI engineer" code | [P] B1, B2 (see 02) |

**How to read these together:** AI demand is growing as a share of all jobs and spreading beyond tech, while hiring overall is weak. Entry-level software jobs are shrinking even as entry-level *AI Engineer* hiring grows. For a learner, the message is that "AI engineer" is the main door in, and agents and evals are the new skills behind that door.

---

## 3. Role profiles (sample-based updates)

Each profile lists: **what they do** (2026 version), **pipeline stage**, **skills seen in postings**, **map topics** (topic ids), **demand and sample notes**, and **salary**. Roles marked *(new)* were not in 02.

### 3.1 AI Engineer
- **What they do:** build products on top of foundation models: LLM features, RAG over company documents, agents that take actions in real systems, the evals that prove it works, plus cost and latency tuning. In 2026 postings the job explicitly includes *evaluation of non-deterministic systems* and *LLM security* (prompt injection, data leakage).
- **Stage:** 4 (build with it).
- **Skills (recurring):** Python, SQL, LLM APIs (OpenAI, Anthropic, Gemini), RAG, tool and function calling, LangGraph/LangChain/LlamaIndex, MCP, vector search (pgvector), LLM observability (Langfuse, LangSmith), Docker, CI/CD, AWS/Azure/GCP, TypeScript. Enterprise variants ask for Copilot Studio, M365 and Power Platform. "Physical AI" variants ask for PyTorch, OpenCV, ONNX/TensorRT and NVIDIA Jetson.
- **Topics:** `ai-engineer` ↔ rag, ai-agent, tool-use, evals, llm-api, context-engineering, vector-database, guardrails, observability, mcp, agent-frameworks.
- **Employers in sample:** consultancies embedding with clients, gaming/gambling, banking, healthcare staffing, retail/manufacturing, robotics R&D, enterprise IT.
- **Seniority:** mostly mid-level (2–5 yrs asked); a few Senior/Lead.
- **Salary [J]:** US postings mostly **$120k–$215k** (e.g. $134.7k–$155k, $150k–$180k, $135k–$170k; senior/lead at a large health insurer $120k–$250k). Small-startup outliers $40k–$60k. London: up to £90k.
- **Sample:** n=25 (6 full descriptions), global mix.

### 3.2 Applied AI Engineer
- **What they do:** in 2026 this is almost the same job as AI Engineer, with more stress on *owning the outcome* inside one company or domain: turning existing models, company knowledge and business systems into reliable apps, often called "agentifying" processes. Frontier labs use the title for engineers who help customers build on their models (e.g. Anthropic "Applied AI Engineer, Commercial").
- **Stage:** 4.
- **Skills:** as AI Engineer, plus "context engineering" and "harness engineering" (named explicitly in one posting), knowledge-base ownership, evals.
- **Topics:** rag, ai-agent, context-engineering, agent-harness, evals, enterprise-ai, llm-api.
- **Salary [J]:** $150k–$175k (airline), $170k–$220k (stealth enterprise AI), staff $250k–$300k (health), contract $65–$80/hr.
- **Sample:** n=14 (Indeed only, 5 rows partial title matches). **Thin.** Treat as a synonym or variant of AI Engineer on the map.

### 3.3 Agent Engineer / Harness Engineer *(new)*
- **What they do:** specialise in the agent runtime: how the agent pulls in context, picks tools, waits for approval before risky actions, survives retries and long tasks, and stays safe across customers. They own the **eval and regression harness**, because "prompt changes are code, so they get tested like code" (paraphrasing one posting).
- **Stage:** 4 (agentic).
- **Skills:** Python/TypeScript backend (async jobs, retries, state), tool orchestration, planning, memory, multi-step error recovery, structured outputs, eval suites, tracing (Braintrust, Langfuse, LangSmith), MCP servers, Claude Agent SDK, n8n, prompt-injection and multi-tenant risk, Databricks/lakehouse data access.
- **Topics:** ai-agent, agent-harness, tool-use, agent-memory, agent-planning, multi-agent, mcp, evals, sandboxes, coding-agents, computer-use.
- **Employers:** AI-native startups (security agents, "AI coworkers", data platforms), ad tech, enterprise data companies (Starburst's "first dedicated agent engineering hire").
- **Salary [J]:** Starburst $180k–$225k; staff conversational agents $220k–$285k; most startups $120k–$260k; one part-time $25–$45/hr.
- **Sample:** n=20. The title is new and spreading; "harness engineer" appears as a title for the first time in our samples.

### 3.4 Machine Learning Engineer (MLE)
- **What they do (2026):** still train and ship *task models* (search, ranking, recommendations, perception, forecasting), but most postings now span "classical ML through LLM systems", e.g. Indeed's MLE role covers ranking *and* "LLM retrieval and generation workflows", plus monitoring "model quality, latency, and cost".
- **Stage:** classic-ML track; touches stages 2–3 (fine-tuning, serving) and 4 (LLM features).
- **Skills:** Python, PyTorch (also TensorFlow, scikit-learn), SQL, feature and data pipelines, experiment design and metrics, training/inference/eval pipelines, Java/Kotlin or Go backends, search engines (OpenSearch), containers, cloud.
- **Topics:** supervised-learning, neural-network, recommender-systems, fine-tuning, evals, model-serving, mlops, training-data, computer-vision, nlp.
- **Employers:** job platforms, robotics, health tech, energy, security and consumer AI startups, lenders.
- **Salary [J]:** mostly **$130k–$230k**; Indeed MLE $130k–$196k, MLE II/Sr $138k–$289k; startup founding MLE $170k–$200k; entry CV role $80k–$93k; staff MLOps-platform MLE $185k–$259k.
- **Sample:** n=27 (20 US + 7 Glassdoor).

### 3.5 Research Scientist
- **What they do:** set research direction, invent and test new methods, and publish. In industry 2026 the role is often attached to a domain: chemistry models, finance, user representations, evaluation science.
- **Stage:** 1 (create) and 2 (shape); domain labs train their own models end to end.
- **Skills:** deep ML fundamentals, experimental design, publications. PhD common but not universal (one chemistry-AI startup: "No formal education is required"). Plus parallelism, quantisation and data-pipeline skills at small labs.
- **Topics:** pretraining, transformer, scaling-laws, post-training, reinforcement-learning, evals, benchmarks, ai-for-science, interpretability.
- **Employers:** frontier/big-tech labs (Apple, Scale AI), bank research labs (TD Layer 6), nonprofits, science startups.
- **Salary [J]:** $120k–$270k typical (chemistry AI $200k–$250k; Apple Sr ML RS $175k–$308.5k; bank lab CAD 140k–250k). Also "ML Scientist – AI Trainer" contract gigs at $50–$100/hr (that is human-data work, see 3.17).
- **Sample:** n=20.

### 3.6 Research Engineer
- **What they do:** make research run: training code, experiment infrastructure, **evaluation harnesses**, RL environments, robotics data pipelines. In 2026 many RE postings are about evals and agents (e.g. "build the harnesses that let researchers evaluate agents against real customer incidents").
- **Stage:** 1–2 (also embodied-AI model training).
- **Skills:** strong Python, PyTorch, distributed training, RL (PPO etc.), vision-language-action (VLA) and diffusion models (robotics), benchmark and grading design (ground truth, verifiers, rubrics).
- **Topics:** pretraining, post-training, distributed-training, evals, benchmarks, rlvr, sandboxes, vla-models, world-models.
- **Employers:** AI startups (evals, SRE agents, revenue agents), robotics (Agility, Bosch, embodied-AI startups), AI-safety nonprofits, Deloitte (healthcare SLMs).
- **Salary [J]:** wide: $160k–$350k (Clera evals $180k–$350k for 0–3 yrs; Traversal $180k–$300k; Agility $166k–$260k; Starburst $215k–$270k).
- **Sample:** n=20.

### 3.7 Post-training / Fine-tuning Research Engineer *(new, split out of 3.6 for the pipeline)*
- **What they do:** stage 2 specialists. They take a pretrained model and shape its behaviour with fine-tuning, RLHF/RLAIF, RL with verifiable rewards, preference data and safety training, then measure the result with evals.
- **Evidence [J][P]:** Anthropic "Research Engineer, Finetuning" and "Research Engineer, Cybersecurity RL"; OpenAI "Researcher, Cyber Safety Training" ("shape model behavior through post-training, reinforcement…", $380k–$500k); Deloitte "Research Engineer — Post-Training & Small Language Models" ($110.7k–$379.2k); Anthropic "Applied Scientist, Engineering" (design tasks and training environments, curate data; $320k–$405k).
- **Topics:** post-training, fine-tuning, peft-lora, rlhf, constitutional-ai, dpo, rlvr, reward-models, synthetic-data, evals.
- **Sample:** about 5 postings gathered across other searches. **Thin, no dedicated query.**

### 3.8 Applied Scientist
- **What they do:** research-calibre people who must ship. They adapt new methods to one business (legal and tax AI at Thomson Reuters, lending at Upstart, sales and security at Amazon/AWS, platform science at Reddit). 2026 postings name "RAG architectures, agentic frameworks, and tool-using systems" and "rigorous evaluation" as core work.
- **Stage:** classic-ML track plus stage 4 (in labs, stage 2).
- **Skills:** PhD or MS common, ML/NLP depth, experiment design, production code, evaluation.
- **Topics:** rag, ai-agent, evals, fine-tuning, recommender-systems, causality, enterprise-ai, legal, finance.
- **Salary [J]:** Amazon Sr $167k–$226k; AWS $143k–$193k; Reddit Sr $233k–$326k; health lead $154.9k–$193.6k; Anthropic $320k–$405k.
- **Sample:** n=20, but about 6 rows were non-AI "applied research" scientist jobs. **Usable n≈14.**

### 3.9 Data Scientist
- **What they do:** analyse data, run statistics and experiments, and build predictive models to support decisions. In 2026 some titles drift towards "Data Scientist – Agentic AI / GenAI" at consultancies.
- **Stage:** classic-ML track (side branch: decisions, not AI products).
- **Skills:** Python (pandas, NumPy, scikit-learn), SQL, statistics and probability, EDA, visualisation, model evaluation, sometimes fine-tuning and LLM pipelines. Security-clearance requirements dominate the US government-contractor rows.
- **Topics:** probability-statistics, classic-ml, supervised-learning, unsupervised-learning, causality, evals, training-data.
- **Employers:** defence/intelligence contractors (TS/SCI), analytics consultancies, energy storage, fintech, security startups.
- **Salary:** few posted in sample (junior $30–$35/hr). Use **BLS median $120,230** [P, B1].
- **Sample:** n=20, salary-thin.

### 3.10 Data Engineer (AI-flavoured)
- **What they do:** build the pipelines that feed models and agents. In 2026 the AI version also **turns messy documents into structured, retrievable data** (LLM extraction, schemas, deduplication, embeddings, RAG indexes) and data contracts for agents.
- **Stage:** underneath all stages (data plumbing).
- **Skills:** SQL, Python, Spark/PySpark, Databricks, Delta Lake, Snowflake, ETL/ELT, data quality; plus embeddings, vector indexing and LLM extraction.
- **Topics:** training-data, data-labelling, vector-database, rag, embeddings, mlops, synthetic-data.
- **Salary [J]:** $100k–$250k (Mercator $160k–$250k; Clipbook $150k–$220k; Pantheon Data $140k–$175k); contracts $50–$65/hr.
- **Sample:** n=14, **biased** (the query was "Data Engineer AI").

### 3.11 MLOps / ML Platform Engineer
- **What they do:** CI/CD for models, feature stores, model registry and versioning, drift monitoring, retraining loops, reproducibility, secure deployment (on-prem, cloud, hybrid). "LLMOps" now appears beside MLOps.
- **Stage:** 3 (engineer and serve), also supporting the classic-ML track.
- **Skills:** Kubernetes, Docker, CI/CD, cloud (AWS/GCP/Azure), Python, pipeline orchestration, monitoring, feature stores.
- **Topics:** mlops, cloud-deployment, observability, model-serving, frameworks, data-centres.
- **Employers:** government contractors (clustered around northern Virginia), universities and health systems, IT services firms, manufacturing and hardware startups.
- **Salary [J]:** $77k–$250k: university research lab $150k–$225k; Lyra Health $143k–$197k; hardware startup $200k–$250k; IT services $59k–$108k; contract $40–$60/hr.
- **Sample:** n=20.

### 3.12 Inference / AI Infrastructure / Performance Engineer
- **What they do:** make models run fast and cheap: GPU kernels, serving engines, batching, KV-cache management, quantisation, speculative decoding, multi-GPU parallelism, autoscaling, cost per token. They also run GPU clusters (scheduling, Kubernetes, reliability).
- **Stage:** 3 (engineer and serve); the infrastructure layer.
- **Skills:** C++, Python, CUDA/Triton kernels, vLLM, SGLang, TensorRT-LLM, NVIDIA Dynamo, Triton Inference Server, Ray Serve, Nsight profiling, roofline analysis, Kubernetes GPU scheduling, Prometheus/Grafana/DCGM. New in 2026: "agentic optimisation", where AI agents run benchmark-and-tune loops and the engineer curates them (NVIDIA postings).
- **Topics:** inference, model-serving, kv-cache, quantization, gpu-kernels, gpu, ai-accelerators, distributed-training, data-centres, cloud-deployment, energy.
- **Employers:** chipmakers (NVIDIA, inference-ASIC startups), GPU clouds and "neoclouds" (CoreWeave, Baseten), frontier labs, big tech (Google Gemini inference, Amazon AGI), robotics.
- **Salary [J]:** **$165k–$364k** typical (NVIDIA $120k–$364k; CoreWeave staff $188k–$275k; Baseten $165k–$360k). One frontier lab's inference performance role shows $350k–$850k on an aggregator (unverified).
- **Sample:** n=20.

### 3.13 Forward-Deployed Engineer (FDE)
- **What they do:** embed with a customer, map how the work actually gets done, build the agent or workflow on the customer's systems, test it against the customer's evals, then feed the patterns back to the product. The title has spread far beyond Palantir and AI labs: Tesla, Boeing, United Airlines and Apple all post FDE roles.
- **Stage:** 4 (deployment at the customer).
- **Skills:** Python scripting, REST APIs and auth, JSON, SQL, cloud, RAG and agents, evals with domain acceptance criteria, workshops and communication, travel (often 25%). Hardware variants ask for C++ and embedded Linux (Jetson), sometimes a security clearance.
- **Topics:** ai-agent, rag, tool-use, mcp, evals, enterprise-ai, agent-frameworks, legal, cloud-deployment.
- **Salary [J]:** wide: $117.6k–$153.1k (airline), $158.95k–$215k (aerospace), OpenAI FDE Life Sciences $185k–$300k, Apple $216.2k–$324.8k, inference-chip startup lead $325k–$400k; associate contracts $40–$60/hr.
- **Sample:** n=20. Seniority ranged from new-graduate (0–1 yr) to lead.

### 3.14 AI Solutions Architect / Applied AI Architect
- **What they do:** two kinds. (a) **Infrastructure architects** design GPU and data-centre deployments ("AI factories") against reference architectures (NVIDIA). (b) **Applied/LLM architects** pick models and patterns (RAG, knowledge graphs, agents), design and often build solutions, and advise on token economics. Frontier labs post many "Applied AI Architect" roles (about 10 of Anthropic's 100 newest postings), aimed at industries, nonprofits and public-sector partners.
- **Stage:** 3 (infrastructure kind) or 4 (applied kind).
- **Skills:** architecture, customer communication, cloud, RAG/GraphRAG, agent workflow design, platform-specific stacks (ServiceNow Now Assist, Vertex AI), HPC networking and observability (infra kind), cost and model selection.
- **Topics:** enterprise-ai, rag, llm-api, cloud-deployment, data-centres, gpu, networking, ai-agent.
- **Salary [J]:** applied $140k–$310k (Neo4j principal $220k–$310k; law firm $165k–$225k; Anthropic Applied AI Architect $240k–$315k); NVIDIA infrastructure SAs $187.5k–$442k.
- **Sample:** n=17.

### 3.15 AI Product Manager
- **What they do:** decide what AI to build and when it is "good enough to ship". 2026 postings are strikingly hands-on: **write evals yourself**, read conversation transcripts, **build prototypes with AI coding tools** (Claude, Cursor, Codex named), decide when to route across models or build your own, and understand **cost to serve**.
- **Stage:** product (spans stage 4, with links to 2 for model strategy).
- **Skills:** product management (often 5–7+ yrs), evals, agent and tool-use fluency, data-driven prioritisation, RAG/vector DB literacy, MCP/A2A awareness, AI-tool prototyping.
- **Topics:** evals, ai-agent, chat-assistants, tool-use, hallucination, guardrails, llm-api, human-ai-interaction.
- **Salary [J]:** mostly **$130k–$290k** (OpusClip $220k–$280k; Mural principal $210k–$263k; Zillow principal agentic platform $185.8k–$312.4k; Workiva $163k–$290k); lower at IT services ($95k–$100k) and nonprofits ($94.6k–$169.5k).
- **Sample:** n=20.

### 3.16 AI Safety / Alignment Researcher (and safety engineers)
- **What they do:** red-teaming, dangerous-capability evals (e.g. CBRN), safeguards and guardrails, safety post-training, monitoring, interpretability, AI verification.
- **Stage:** alongside all stages (mostly 2: shaping and evaluating).
- **Skills:** evals design, red-teaming, RL/RLHF, ML engineering, threat modelling, sometimes domain science (bio, chem, cyber).
- **Topics:** ai-alignment, interpretability, ai-control, frontier-safety, ai-security, guardrails, evals, rlhf, constitutional-ai.
- **Employers:** frontier labs (OpenAI Safety Systems, Google safeguards, Anthropic Safeguards), chipmakers (NVIDIA AI safety evals), banks (Capital One), science-AI startups, safety nonprofits, philanthropy (Gates Foundation "Sr Officer, AI Safety & Guardrails", $190.1k–$294.7k).
- **Salary [J]:** $150k–$500k: Google $174k–$252k; Meta RE safety guardrails $184k–$257k; NVIDIA $187.5k–$442k; OpenAI cyber safety training $380k–$500k.
- **Sample:** n=17, only 8 exact title matches, mostly aggregator rows. **Moderately thin.**

### 3.17 Human-Data Specialist / AI Trainer *(updated from 02 #16)*
- **What they do:** write, grade and red-team model outputs; build expert tasks and RL environments; check ML engineering work. Paid by the task or the hour.
- **Evidence [J]:** "Machine Learning Scientist – AI Trainer" $50–$100/hr; "Software Engineer (AI Training Data Expert)" $100/hr; "ML Engineer, part-time AI training and inference tasks" $60–$120/hr; data labs selling "frontier evaluations and RL environments" (micro1 associate $40–$60/hr). LinkedIn lists **Data Annotators** among 2026's fastest-growing US jobs [S, LinkedIn post excerpt].
- **Stage:** 1–2 (feeds pretraining data, post-training and evals).
- **Topics:** data-labelling, rlhf, reward-models, evals, benchmarks, synthetic-data, sandboxes.
- **Sample:** about 6 rows from other queries. **Thin.**

### 3.18 Prompt Engineer (survives, transformed)
- **Update on 02 #10:** the title has *not* vanished in late 2026. All 20 sampled rows used it. But the employers changed: mostly **IT services firms, government contractors and agencies**, with lower pay. The duties moved to evals and workflows: "translating objective scoring rubrics into reusable, testable prompt logic", prompt libraries, RAG, agent workflows, MCP tools, training users. Several titles are hybrids ("AI Prompt Engineer / Agentic AI Engineer"). Anthropic still lists "Software Engineer, Tokens and Prompt Structures".
- **Stage:** 4.
- **Topics:** prompting, context-engineering, evals, rag, agent-frameworks.
- **Salary [J]:** **$55k–$190k**, mid-point around $100k–$130k (CACI $55.8k–$111.5k; NTT DATA $105k–$182k; Persistent $150k–$190k; $60–$70/hr contract).
- **Map suggestion:** keep the "ghost town" idea, but as a *small village that turned into a suburb of AI Engineering*, not empty ruins.
- **Sample:** n=20.

### 3.19 Robotics ML Engineer *(new)*
- **What they do:** train perception, grasping, driving and control models; build data engines (synthetic scenes, fleet data, self-supervised labels); train in simulation and transfer to real robots; increasingly train VLA and world models.
- **Stage:** 1–2 for the robot's own models; edge deployment overlaps with 3.
- **Skills:** PyTorch, computer vision (CNNs, large vision backbones, multi-task heads), RL, simulation, sensor fusion (LiDAR, depth), C++, ROS, edge inference (Jetson, TensorRT), cloud training infrastructure.
- **Topics:** robotics, manipulation, humanoid-robots, self-driving, sim-to-real, imitation-learning, vla-models, world-models, computer-vision, object-detection, 3d-vision.
- **Employers:** autonomous driving (Wayve, GM, May Mobility), warehouse and humanoid robotics, defence maritime drones, brain-computer interfaces, chips (Qualcomm).
- **Salary [J]:** **$100k–$420k**: Wayve $311k–$420k; Tesla Optimus sim $152k–$444k; Pickle Robot Sr $170.1k–$227.4k; Qualcomm new-grad $122.8k–$184.2k.
- **Sample:** n=19.

### 3.20 AI Policy & Governance (no new sample)
- 02 #13 still stands. New evidence seen in passing: Anthropic's newest postings include "Public Policy, Strategic Advisory", "National Security Lead, APAC", "Manager, Compliance & Regulatory Operations" and "External Affairs, Southeast Asia". The Gates Foundation posts an AI-safety guardrails officer. AI Index 2026 puts the "AI ethics, governance, and regulations" skill cluster at about 0.05% of US postings in 2025 (up from 0.02% in 2024 per AI Index 2025): tiny, but more than doubled [P, AX26, figure read from PDF via query: verify].
- **Topics:** ai-governance, privacy, copyright, fairness-bias, societal-impact, deepfakes, frontier-safety.
- **Sample:** not sampled. **Thin.**

---

## 4. Comparison table

| Role | Pipeline stage | One-line job | Signature skills (2026 postings) | Key map topics | Typical US posted base | Sample n |
|---|---|---|---|---|---|---|
| Research Scientist | 1 Create / 2 Shape | Invent and test new methods | ML theory, experiments, papers | pretraining, scaling-laws, post-training | $120k–$310k | 20 |
| Research Engineer | 1–2 | Make research run at scale | PyTorch, distributed, eval harnesses, RL | distributed-training, evals, rlvr | $160k–$350k | 20 |
| Post-training RE | 2 Shape | Shape model behaviour | RLHF/RLVR, fine-tuning, safety training | post-training, rlhf, reward-models | $110k–$500k | ~5 |
| Safety / Alignment | alongside, mostly 2 | Find and reduce risks | red-teaming, evals, safeguards | ai-alignment, interpretability, guardrails | $150k–$500k | 17 |
| Human-data specialist | 1–2 feed | Write, grade and test model outputs | domain expertise, judgement | data-labelling, rlhf, evals | $40–$120/hr | ~6 |
| Robotics ML Eng | 1–2 (robot models) | Teach robots to see and act | CV, RL, sim, VLA, edge | robotics, vla-models, sim-to-real | $100k–$420k | 19 |
| Inference / Infra Eng | 3 Engineer | Make models fast and cheap | CUDA, vLLM, KV cache, quantisation, K8s | inference, kv-cache, gpu-kernels | $165k–$364k | 20 |
| MLOps / Platform | 3 | Ship and monitor models reliably | K8s, CI/CD, registries, drift | mlops, observability, model-serving | $77k–$250k | 20 |
| Data Engineer | under all | Get clean data to models | SQL, Spark, Databricks, embeddings | training-data, vector-database, rag | $100k–$250k | 14 |
| ML Engineer | classic ML (+2–4) | Train task models, now plus LLM features | PyTorch, ranking, pipelines, metrics | supervised-learning, recommender-systems, model-serving | $130k–$230k | 27 |
| Applied Scientist | classic ML (+4) | Apply new science to one business | research + prod code, evals | rag, evals, fine-tuning | $143k–$326k | ~14 |
| Data Scientist | classic ML (decisions) | Turn data into decisions | stats, SQL, scikit-learn | probability-statistics, classic-ml | BLS median $120k | 20 |
| AI Engineer | 4 Build | Build products on foundation models | LLM APIs, RAG, agents, evals | rag, ai-agent, evals, context-engineering | $120k–$215k | 25 |
| Applied AI Engineer | 4 | Same, owning a domain outcome | context/harness engineering | rag, agent-harness, enterprise-ai | $150k–$300k | 14 |
| Agent / Harness Eng | 4 (agentic) | Make agents reliable and safe | tool orchestration, eval harness, MCP | ai-agent, agent-harness, mcp, sandboxes | $120k–$285k | 20 |
| Prompt Engineer | 4 | Prompt and rubric logic, now evals | prompting, evals, workflows | prompting, context-engineering | $55k–$190k | 20 |
| Forward-Deployed Eng | 4 at customer | Build it inside the customer | APIs, scripting, agents, people skills | enterprise-ai, ai-agent, evals | $118k–$400k | 20 |
| AI Solutions Architect | 3 or 4 | Design the customer's solution | architecture, RAG/GraphRAG, GPUs | enterprise-ai, data-centres, rag | $140k–$442k | 17 |
| AI Product Manager | product | Decide what to build; own quality | evals, prototyping, cost to serve | evals, ai-agent, human-ai-interaction | $130k–$290k | 20 |
| AI Policy / Governance | alongside | Set the rules | law, policy, risk | ai-governance, privacy, copyright | n/a | 0 |

---

## 5. How to tell these roles apart

**Question 1: Does the person change the model's weights?**
- **Yes, from scratch or at scale** → Research Scientist, Research Engineer (stage 1).
- **Yes, by shaping a pretrained model** → Post-training RE, Safety researcher, some Applied Scientists (stage 2).
- **Yes, but small task models on company data** → ML Engineer, Applied Scientist, Data Scientist (the classic-ML track).
- **No, they make the model run** → Inference/Infra Engineer, MLOps (stage 3).
- **No, they build with the model through its API** → AI Engineer, Applied AI Engineer, Agent Engineer, FDE, Prompt Engineer (stage 4). This is swyx's "API line" from 02.

**Question 2: Who is the "customer" of their work?**
- Other researchers → Research Engineer.
- The company's own product users → AI Engineer, MLE, AI PM.
- One external customer, hands-on → Forward-Deployed Engineer.
- One external customer, advising and designing → Solutions/Applied AI Architect.
- The public and regulators → Policy & Governance.

**Question 3: What do they measure success by?**
- New capability or a paper → research.
- A safety eval passed or a risk reduced → safety.
- Tokens per second per GPU, or cost per token → inference.
- Uptime, drift caught, retraining on time → MLOps.
- Offline metric to online lift (ranking quality, fraud caught) → MLE / Applied Scientist.
- A task completed reliably for a user, as shown by an eval suite → AI Engineer / Agent Engineer / AI PM.
- A business decision made → Data Scientist.

**The four confusing pairs, plainly:**
- **ML Engineer vs AI Engineer.** An MLE *trains* models (often their own, smaller ones) and owns the data → model → metric loop. An AI Engineer mostly *uses* a foundation model someone else trained and owns the prompt/context → tools → eval loop. In 2026 they overlap: many MLE postings now include LLM retrieval, and many AI Engineer postings include light fine-tuning. Rule of thumb: if the posting says PyTorch, loss functions and training pipelines first, it is an MLE; if it says RAG, agents, tool calling and evals first, it is an AI Engineer.
- **AI Engineer vs Applied AI Engineer vs Agent Engineer.** The same family. "Applied" stresses owning a domain outcome. "Agent/Harness" stresses the runtime that makes multi-step, tool-using agents reliable (approvals, retries, memory, regression evals).
- **Research Scientist vs Research Engineer.** The scientist decides *what* to try; the engineer makes it *run* and *measurable*. At frontier labs the titles are often merged ("Research Engineer / Scientist"), and evals and environments are now a big share of RE work.
- **Applied Scientist vs Research Scientist.** Both are research-trained. The Applied Scientist is judged on shipped impact in one business; the Research Scientist on new knowledge.

**Where "applied AI" fits:** "applied" is used loosely. At frontier labs, "Applied AI" means the customer-facing org (Applied AI Engineers and Architects helping companies build on the lab's models). At other companies it is a synonym for AI Engineering. In older usage (Applied Scientist) it means research applied to a business. The map should show "Applied AI" as a *region label* covering stage 4, not as one job.

---

## 6. Suggested map treatment (for the jobs layer)

- Put **people icons on the pipeline**, left to right: lab researchers → shaping workshop (post-training, safety) → server hall (inference, MLOps, infra architects) → the busy town of builders (AI, applied AI and agent engineers, FDEs, PMs, applied architects).
- The **classic-ML track** runs parallel underneath: MLE, Applied Scientist, Data Scientist, drawn as established buildings.
- **Data Engineers and data centres** form the ground layer; **Policy and Safety** are watchtowers along the whole route.
- **Prompt Engineer** becomes a small neighbourhood absorbed into the builders' town (still alive, smaller, lower-paid).
- Size each settlement by demand: the AI Engineer / builders town is biggest. Mark "Agent Engineer" and "Harness Engineer" as *new 2026* signs.
- Draw everything literally (per the 2026-11-30 update in `03`): people at desks with GPUs, servers, robots, documents. No metaphor villages.

---

## 7. What is unverified or thin

- **Skill frequencies are qualitative.** There were only about 5 full descriptions per role, so no percentages were computed.
- **Thin samples:** Post-training RE (~5), Human-data (~6), Policy (0), Applied AI Engineer (14, Indeed only), Applied Scientist (noisy, n≈14 usable), AI Safety (8 exact title matches).
- **Aggregator salary rows are unverified** (not confirmed on employer boards). This includes the $350k–$850k frontier-lab inference figure and several JobLeads ranges.
- **LinkedIn Q3-2026 stats** (AI Engineer top-10 fastest-growing, +68% entry-level AI Engineer hiring) come from a search excerpt; the page could not be scraped. The **+143% YoY** AI-engineer posting figure is secondary (ODSC/LinkedIn Pulse).
- **AI Index 2026 cluster shares** were read from the chapter PDF through an automated query. It returned "AI agent 0.02%" and "Generative AI 0.01%", which conflict with Lightcast's own page (Agentic AI 0.23%). We cite the Lightcast page and flag the PDF cluster figures (including governance 0.05%) for a manual check.
- **Indeed seniority tilt** (−7.5% entry / +14.7% senior) comes via a secondary summary of a Hiring Lab post.
- The Anthropic board snapshot (≈7 research-titled of the 100 newest postings) is a hand count of one day's listing.

---

# Sources

**Demand data**
- AX26 Stanford AI Index 2026 report page: https://hai.stanford.edu/ai-index/2026-ai-index-report · Ch.4 Economy PDF: https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf
- LC26 Lightcast, Stanford AI Index 2026 highlights: https://lightcast.io/resources/reports/stanford-ai-index-2026
- IN1 Indeed Hiring Lab Data Portal (AI share of postings): https://data.indeed.com/
- IN2 Indeed Hiring Lab, Jan 2026 labor market update: https://hiringlab.indeed.com/2026/01/22/january-labor-market-update-jobs-mentioning-ai-are-growing-amid-broader-hiring-weakness/
- IN3 Indeed Hiring Lab, "The labor market is tilting toward seniority" (via secondary summary at https://intuitionlabs.ai/articles/ai-entry-level-employment-hiring-data): https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/
- IN4 Indeed Hiring Lab, AI and job postings, from destruction to creation: https://hiringlab.indeed.com/2026/07/08/ai-and-job-postings-from-destruction-to-creation/
- LI26 LinkedIn News, where opportunity is emerging (Q3 2026): https://news.linkedin.com/2026/linkedin-data-shows-where-opportunity-is-emerging-as-work-changes
- L2 LinkedIn Jobs on the Rise 2026 (US): https://www.linkedin.com/posts/linkedin-news_linkedin-jobs-on-the-rise-2026-the-25-fastest-growing-activity-7414667138516471809-BOJn
- L3 Business Insider on LinkedIn 2026 list [S]: https://www.businessinsider.com/fastest-growing-jobs-in-the-us-linkedin-2026-1
- L4 ODSC, 12 in-demand AI roles 2026 (143% figure) [S]: https://opendatascience.com/12-in-demand-ai-job-roles-2026-how-to-get-hired/
- B1/B2 BLS OOH Data Scientists / Computer & Information Research Scientists: https://www.bls.gov/ooh/math/data-scientists.htm · https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm
- Role-definition background (in 02): DeepMind careers https://deepmind.google/careers/ · swyx, Rise of the AI Engineer https://latent.space/p/ai-engineer/

**Lab boards**
- AN-B Anthropic Greenhouse board (629 open postings on 2026-11-30): https://job-boards.greenhouse.io/anthropic
- Anthropic, Applied Scientist, Engineering: https://job-boards.greenhouse.io/anthropic/jobs/5468939008
- Anthropic, Research Engineer, Finetuning: https://job-boards.greenhouse.io/anthropic/jobs/5489567008
- Anthropic, Applied AI Engineer, Commercial: https://job-boards.greenhouse.io/anthropic/jobs/5483945008
- Anthropic, Applied AI Architect, Beneficial Deployments (Non-Profits): https://job-boards.greenhouse.io/anthropic/jobs/5484035008
- Anthropic, Staff+ SWE, Safeguards Evals: https://job-boards.greenhouse.io/anthropic/jobs/5477379008
- OpenAI, Researcher, Cyber Safety Training: https://openai.com/careers/researcher-cyber-safety-training-san-francisco/
- OpenAI, FDE Life Sciences NYC: https://openai.com/careers/forward-deployed-engineer-(fde)-life-sciences-nyc-new-york-city/

**Example postings quoted or used for skills (job sample, 2026-11-30)**
- AI Engineer (casino operator, full requirements): https://jobs.workable.com/view/rKp5SY1jw9S2TydpZYCVcp/hybrid-ai-engineer-in-st.-julian's-at-rhino-entertainment
- AI Engineer (physical AI / robotics R&D): https://jobs.workable.com/view/oEZhSvj33hYrGh6mEF4A4j/hybrid-ai-engineer-in-athens-at-iknowhow-s.a.
- AI Engineer (embedded AI consultancy): https://jobs.workable.com/view/xkSfpkfPXKG9u6rWoLRgRA/hybrid-ai-engineer-in-amsterdam-at-enjins
- MLE (job platform): https://careers-indeed.icims.com/jobs/46644/machine-learning-engineer/job
- Robotics MLE, perception: https://jobs.lever.co/picklerobot/403803e1-68a0-4225-b657-a46e72b64d73
- Research Scientist, ML (chemistry): https://jobs.ashbyhq.com/onepot/f8bb44c4-091e-4e4f-89b6-1729d67d5129
- Research Engineer, AI Evals: https://jobs.ashbyhq.com/clera/da39db6c-323b-487d-80bb-655eefd22d77
- AI Research Engineer (agent eval harness): https://jobs.ashbyhq.com/traversal/7c37b968-0dc6-4ac3-89e3-1261883a0a96
- Research Engineer, Robotics AI: https://jobs.smartrecruiters.com/BoschGroup/744000160688658-research-engineer-robotics-ai
- Senior Applied Scientist (legal/tax AI): https://thomsonreuters.wd5.myworkdayjobs.com/External_Career_Site/job/United-States-of-America-Eagan-Minnesota/Senior-Applied-Scientist_JREQ198518-1
- MLOps Engineer (university research lab): https://umd.wd1.myworkdayjobs.com/UMCP/job/University-of-Maryland-College-Park/Machine-Learning-Operations--MLOps--Engineer_JR104177
- Sr Inference Engineer, GPU kernels: https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/US-CA-Santa-Clara/Senior-Inference-Engineer--GPU-Kernel-Optimization_JR2021962
- Inference Performance Engineer, agent-driven: https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/US-CA-Santa-Clara/Inference-Performance-Engineer--AI-Inference-Configuration-Optimization_JR2021689
- Staff Inference Engineer: https://uniphore.wd503.myworkdayjobs.com/Uniphore/job/USA---CA---Palo-Alto/Staff-Inference-Engineer_JR101237
- Inference infrastructure (robotics): https://jobs.ashbyhq.com/rhoda-ai/5e09f46e-2c0f-4fab-aa1c-9d05e0096463
- FDE (legal AI): https://jobs.workable.com/view/8YqM1fr38sAayVt31iwsbs/hybrid-forward-deployed-engineer-in-chicago-at-newcode.ai
- FDE (GenAI consultancy): https://jobs.workable.com/view/e7GGPmrPyzhdQXJhVGvaiE/remote-forward-deployed-engineer-(generative-ai)-in-chicago-at-tiger-analytics-inc.
- Lead PM, AI Agents: https://jobs.workable.com/view/hY5F8AGMexCK7wVVAGBuzz/remote-lead-product-manager%2C-ai-agents-in-atlanta-at-lawnstarter
- Principal PM, AI Workflows: https://jobs.ashbyhq.com/mural/249e37aa-9fd2-47be-b0db-dbf54162ea8c
- AI Agent Engineer: https://job-boards.greenhouse.io/starburst/jobs/5430686008
- Founding Harness Engineer: https://jobs.workable.com/view/5PZzHySNvAwVRmJZQPyyH8/remote-founding-harness-engineer---ai-agents-(us-only)-in-united-states-at-bolder-apps
- SWE (AI Agents) on a lakehouse: https://jobs.workable.com/view/tU7qCNAQJyY75p7ZBQALzV/remote-software-engineer-(ai-agents)-in-chicago-at-fluent%2C-llc
- AI Prompt Engineer (rubric scoring): https://job-boards.greenhouse.io/authenticx/jobs/4455836009
- Prompt / Agentic AI Engineer: https://jobs.smartrecruiters.com/CONFISAINTERNATIONALGROUP/744000154622770-ai-prompt-engineer-agentic-ai-engineer-
- AI & Data Engineer: https://jobs.ashbyhq.com/mercator/ea6168e0-ed3b-4a3c-8e3d-e3ccf8f961d2
- Data Scientist, algorithm researcher: https://jobs.workable.com/view/aKG9HiHkfHnmBpCzjNRZvT/data-scientist---algorithm-researcher-in-fort-lee-at-dawn-security-inc.
- AI Solutions Architect (governed internal AI): https://jobs.ashbyhq.com/par%20technology/9a7d2a8a-0e52-4c1f-98e7-4023592065e5
- Sr Solutions Architect, AI Factory: https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/US-CA-Santa-Clara/Senior-Solutions-Architect--NVIDIA-AI-Factory-Infrastructure_JR2028523
- Aggregator rows (Indeed, Glassdoor, JobLeads) were used for salary ranges only; individual URLs are in the session log and not repeated here.
