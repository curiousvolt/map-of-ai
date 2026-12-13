# 07 — What people build with AI: the 2026 builder's stack

Research date: 2026-11-30. Purpose: the "what people build with this / the tools they use" layer for the Map of AI.
Every claim has a source number; the Sources list is at the end. Items marked **[unverified]** come from a single secondary source or from general knowledge and were not confirmed on a primary page in this session.
Companion data file: `research/data/builders.draft.json`.

---

## TL;DR

- **AI is now built in layers.** At the bottom are chips and clouds. Above them sit the foundation models, then inference engines that run them, then the "glue" (retrieval, tools, MCP, agent frameworks and harnesses), then evals/observability/guardrails, and finally the products people use. Each map topic can point at one or more of these layers.
- **Spending moved from building models to using them.** Menlo Ventures estimates enterprise AI deployment spend reached **$177B by Sept 2026**, versus **$33B in 2025**, with $1.70 spent on deployment for every $1 spent on training [S1].
- **Coding is the first "killer app".** Coding spend hit **$34B in 2026 (7.7×)**, and Claude Code plus Codex took about **70%** of it [S1]. In JetBrains' mid-2026 survey, 39% of professional developers used Claude Code at work, 21% Copilot, 16% Codex, 12% Cursor [S2]. Cursor passed about **$4B annualized revenue** by June 2026 [S2][S3].
- **Agents are now most of the traffic.** Agents made up **80% of all AI tokens on OpenRouter** in 2026 [S1]. The State of AI Report frames inference as "a vast business" because agents call models over and over while they work [S4].
- **Intelligence keeps getting cheaper.** Reaching a fixed benchmark score has become **~47% cheaper every quarter since 2023 (~13× per year)**, per Epoch AI via State of AI 2026 [S4]. Total bills still rise because agents make many calls [S4][S5].
- **The harness matters as much as the model.** Changing only the tools, context and feedback around one model lifted its SWE-bench Verified success from 52.5% to 65.5% without touching its weights [S6]. This is why "harness" and "context engineering" became core 2025–26 vocabulary [S7][S8][S9].
- **Closed models dominate spending; open models are growing in usage.** Open-source models were only 4% of enterprise deployment spend but 19% of tokens in 2026, and Chinese models (Kimi, DeepSeek, GLM, Qwen) were 89% of open-source spend [S1].

---

## 1. The stack at a glance (text diagram)

Read it bottom-up: each layer is built on the one beneath. The right-hand column is the map topic(s) a layer belongs to.

```
 ┌────────────────────────────────────────────────────────────────────────────┐
 │ 12 PRODUCTS            chat assistants · coding agents · support agents ·  │  → Applied AI regions
 │                        search engines · voice agents · creative tools ·    │
 │                        vertical AI (health, law, finance, science)         │
 ├────────────────────────────────────────────────────────────────────────────┤
 │ 11 APP BUILDERS &      Lovable · v0 · Bolt · Replit  |  Cursor · Claude    │  → Code generation, Agents
 │    CODING TOOLS        Code · Codex · Copilot · Devin                      │
 ├────────────────────────────────────────────────────────────────────────────┤
 │ 10 EVALS, OBSERV-      LangSmith · Braintrust · Langfuse · Arize Phoenix   │  → Evals, AI safety
 │    ABILITY, GUARDRAILS · gateways and guardrails                           │
 ├────────────────────────────────────────────────────────────────────────────┤
 │  9 AGENT FRAMEWORKS    LangGraph · OpenAI Agents SDK · Claude Agent SDK ·  │  → Agents, Multi-agent
 │    & HARNESSES         CrewAI · Google ADK · Pydantic AI · Mastra          │    systems, Tool use
 ├────────────────────────────────────────────────────────────────────────────┤
 │  8 TOOLS & PROTOCOLS   MCP · A2A · sandboxes · browsers · computer use     │  → Tool use, MCP,
 │                                                                            │    Computer use
 ├────────────────────────────────────────────────────────────────────────────┤
 │  7 RETRIEVAL & MEMORY  vector DBs (Pinecone, Qdrant, Weaviate, Milvus,     │  → RAG, Embeddings,
 │                        pgvector, Chroma, turbopuffer) · LlamaIndex         │    Memory
 ├────────────────────────────────────────────────────────────────────────────┤
 │  6 INFERENCE CLOUDS &  OpenRouter · Together · Fireworks · Baseten · Modal │  → Inference, APIs
 │    MODEL APIS          · Bedrock · Vertex · Azure                          │
 ├────────────────────────────────────────────────────────────────────────────┤
 │  5 INFERENCE ENGINES   vLLM · SGLang · TensorRT-LLM · llama.cpp · Ollama   │  → Inference,
 │                                                                            │    Quantization
 ├────────────────────────────────────────────────────────────────────────────┤
 │  4 FOUNDATION MODELS   closed: Claude · GPT · Gemini · Grok                │  → LLMs, Transformers,
 │                        open-weight: Kimi · DeepSeek · GLM · Qwen · Llama · │    Open-weight models
 │                        Mistral · gpt-oss                                   │
 ├────────────────────────────────────────────────────────────────────────────┤
 │  3 TRAINING &          PyTorch · JAX · DeepSpeed · Megatron · TRL ·        │  → Pretraining,
 │    FINE-TUNING         Unsloth · Axolotl · LoRA/QLoRA                      │    Fine-tuning, RLHF
 ├────────────────────────────────────────────────────────────────────────────┤
 │  2 DATA & LABELLING    Scale · Surge · Mercor · Handshake AI · micro1 ·    │  → Training data,
 │                        RL environments                                     │    RLHF, Synthetic data
 ├────────────────────────────────────────────────────────────────────────────┤
 │  1 COMPUTE             NVIDIA GPUs · Google TPUs · CoreWeave · hyperscalers│  → AI hardware
 └────────────────────────────────────────────────────────────────────────────┘
   Side stacks: VOICE (STT → LLM → TTS) · IMAGE/VIDEO GENERATION · ROBOTICS (VLA models + sim)
```

Layer numbering is ours. It follows the layering used in Menlo's infrastructure breakdown (training compute, training data, deployment/infrastructure) [S1] and the agent-stack and local-AI sections of the 2025 MAD landscape [S10].

---

## 2. Layer by layer

For each layer: what it is in plain English, leading tools (open vs commercial), and the map topic(s) it feeds.

### L1. Compute (chips and clouds)
- **What:** the GPUs/TPUs and data centres everything runs on. Deployment infrastructure was **$99.5B** and training compute **$87.2B** of 2026 enterprise spend [S1].
- **Tools:** NVIDIA GPUs and Jetson Thor (robot onboard compute) [S11]; Google TPUs; CoreWeave and other neoclouds [S1]. All commercial.
- **Trend:** agentic RL training is mostly inference. One cited run used 4,096 of 4,864 GB200s for generating rollouts, about 5× the learner allocation [S6].
- **Map topics:** AI hardware, Scaling, Data centres & energy.

### L2. Data and labelling
- **What:** human experts and simulated environments that create training and evaluation data, especially for post-training and RL.
- **Tools (commercial):** Mercor ($2B gross annualized revenue, June 2026), Handshake AI (~$1B), micro1 (>$500M), Surge ($1.2B in FY2024), Scale (just under $1B in 2025) [S4]. Training-data services were **$15.3B** of 2026 spend [S1].
- **Trend:** RL training environments increasingly mock real work apps (e.g. Gmail, Notion, Slack clones) [S6].
- **Map topics:** Training data, RLHF, Synthetic data, Evals.

### L3. Training and fine-tuning tooling
- **What:** the libraries used to pretrain models and to adapt existing ones.
- **Open-source:** PyTorch, JAX, DeepSpeed, Megatron-LM (pretraining at scale) **[unverified: general knowledge, not re-fetched]**; Hugging Face **TRL** (trainers for SFT, DPO, GRPO and reward modelling) [S12]; **Unsloth** (LoRA/QLoRA, GRPO, vision and TTS fine-tuning; QLoRA recommended as the starting point; runs on as little as 3GB VRAM) [S13]; **Axolotl** (YAML-configured full/LoRA/QLoRA, preference tuning, GRPO) [S12]; LLaMA-Factory [S14].
- **Commercial / managed:** Google Cloud, Amazon Bedrock, Microsoft Foundry (SFT, DPO, reinforcement fine-tuning), Together AI [S12].
- **Why it matters:** post-training an open model can beat a frontier model on a narrow task. Harvey's post-trained GLM ran at 54.8% lower cost per cell than a frontier model with higher quality scores. Mercor lifted an open Qwen model from 16.1% to 27.3% on held-out agent tasks [S4].
- **Map topics:** Pretraining, Fine-tuning, LoRA, RLHF, Reinforcement learning, Distillation.

### L4. Foundation model providers
- **Closed (API-only):** Anthropic (Claude), OpenAI (GPT), Google (Gemini), xAI (Grok). Anthropic held an estimated **55%** of enterprise LLM API spend in 2026, OpenAI **31%**, Google **9%** [S1]. In 2025 the split was 40/27/21 [S1][S15].
- **Open-weight:** Moonshot (Kimi), DeepSeek, Z.ai (GLM), Alibaba (Qwen), Meta (Llama), Mistral, OpenAI gpt-oss. Shares of open-source enterprise spend: Kimi 61%, DeepSeek 15%, GLM 11%, Qwen 3%; Llama held 7% of Western open-source spend [S1]. *(Mistral and gpt-oss are listed from general knowledge **[unverified]**.)*
- **Pattern:** closed models win the money; open models win on customisation and cost. Open models were 4% of spend but 19% of tokens [S1].
- **Map topics:** Large language models, Transformers, Open-weight models, Multimodal models, Reasoning models.

### L5. Inference engines (running a model)
- **What:** software that loads model weights and serves many requests quickly and cheaply.
- **Open-source:**
  - **vLLM** for general GPU serving. It uses paged KV memory, continuous batching and automatic prefix caching, and has the widest ecosystem (llm-d and Red Hat AI Inference Server build on it) [S16][S17].
  - **SGLang** uses RadixAttention prefix reuse. It is strong for agent/RAG traffic that repeats long prompts, and for hybrid models [S16][S17].
  - **TensorRT-LLM** is NVIDIA-only and highly optimised. Since v1.x it runs on a PyTorch backend [S16][S17].
  - **llama.cpp** is a C/C++ runtime for quantised GGUF models on CPUs, Apple silicon and edge devices [S16][S17].
  - **Ollama** is a one-command local model runner with an OpenAI-compatible API. Since mid-2026 it runs GGUF models through llama.cpp [S16][S17].
  - Others: Hugging Face TGI, NVIDIA Dynamo for distributed serving [S16].
- **Numbers:** in one H100 benchmark (Llama 3.1 8B, 50 concurrent users), vLLM served 3,688 tok/s vs Ollama's 277. llama.cpp was fastest for a single user at 185 tok/s [S17]. vLLM had ~92.7k GitHub stars vs SGLang's ~36.4k (Sept 2026) [S17].
- **Map topics:** Inference, Quantization, KV cache, On-device AI.

### L6. Inference clouds and model APIs
- **What:** rented, managed endpoints for running models. Some host open models; some route between providers.
- **Commercial:** Fireworks, Baseten, Modal, Together, CoreWeave (named as inference platforms in Menlo 2026) [S1]; OpenRouter (multi-model router; with a16z it studied 100T tokens of usage) [S18]; hyperscaler platforms such as Bedrock, Vertex AI / Gemini Enterprise Agent Platform and Microsoft Foundry [S12].
- **Map topics:** Inference, Model routing, Cloud & APIs.

### L7. Retrieval, vector databases and memory (RAG tooling)
- **What:** store text as embeddings so a model can look up relevant passages before answering.
- **Open-source:** Qdrant (filter-heavy search), Weaviate (hybrid keyword + vector), Milvus (billion-scale), pgvector (vectors inside PostgreSQL), Chroma (prototyping, embedded), LanceDB (multimodal) [S19][S20].
- **Commercial / managed:** Pinecone (serverless), turbopuffer (object-storage-first; Notion and Cursor are cited as migrating to it), Zilliz Cloud [S19][S20].
- **Frameworks:** LlamaIndex and Haystack, for when "the agent problem is mostly a retrieval problem" [S21].
- **Trend:** agent memory needs more than similarity search. Vendors pitch adding a graph to the vector store [S20].
- **Map topics:** RAG, Embeddings, Vector search, Memory, Knowledge graphs.

### L8. Tools, protocols and execution (MCP, sandboxes, computer use)
- **MCP (Model Context Protocol):** an open standard for plugging tools and data into models. Anthropic donated it to the Linux Foundation's new **Agentic AI Foundation** in Dec 2025, alongside Block's goose and OpenAI's AGENTS.md. At launch MCP was reported as adopted by **10,000+ servers** [S22][S23]. Google's A2A (agent-to-agent) protocol joined the foundation in Aug 2026 [S24] **[single source]**.
- **Sandboxes and browsers:** code sandboxes, search APIs and browser infrastructure are named as "net-new infrastructure needs" for agents [S1]. The OpenAI Agents SDK added controlled sandboxes and sandboxed computer use in 2026 [S21].
- **Map topics:** Tool use, MCP, Computer use, Agents.

### L9. Orchestration, agent frameworks and harnesses
- **What:** code that runs the agent loop: call the model, run tools, feed results back, manage state and memory.
- **Open-source frameworks:**
  - **LangGraph** handles stateful graph workflows; LangChain has ~149k stars and ~157M monthly downloads [S25]
  - **OpenAI Agents SDK** offers minimal primitives: agents, handoffs, guardrails, tracing [S21]
  - **Claude Agent SDK** exposes the same agent loop, tools and context management that power Claude Code. It gets ~36M monthly PyPI and ~64M monthly npm downloads [S25]
  - **CrewAI** does role-based multi-agent crews and has 52k+ stars [S26]
  - **Google ADK** has SDKs for Python, Java, Go and TypeScript, with native A2A [S26]
  - **Pydantic AI** provides typed agents and validated structured output; v2 shipped June 2026 [S25]
  - **Mastra** is TypeScript-native; **Vercel AI SDK** is for web apps [S21]
  - **Microsoft Agent Framework** reached 1.0 GA in April 2026. It is the successor to AutoGen and Semantic Kernel, and AutoGen is now archived [S25]
  - Others: **smolagents** (agents that write code as their actions), **Deep Agents** (planning and subagents), **AWS Strands** [S27]
- **Low-code:** n8n is the common visual alternative. OpenAI's Agent Builder shuts down 2026-11-30 and Flowise was wound down in 2026 [S25].
- **Pattern:** many teams skip frameworks. The OpenAI or Anthropic APIs "plus 100 lines of your own loop" is called "a legitimate architecture" [S21].
- **Map topics:** Agents, Agent harness, Multi-agent systems, Tool use, Structured outputs.

### L10. Evals, observability and guardrails
- **What:** tests that score model output (evals), traces that show what an agent did (observability), and filters that block bad inputs or outputs as they happen (guardrails).
- **Open-source:** Langfuse (tracing, evals, prompts; acquired by ClickHouse Jan 2026), Arize Phoenix (OpenTelemetry-native), Comet Opik (evals plus guardrail checks), Helicone (proxy logging), OpenLIT, MLflow [S28][S29][S30].
- **Commercial:** LangSmith (LangChain-native), Braintrust (evals as CI), Datadog LLM Observability, Galileo (now part of Cisco/Splunk), W&B Weave (CoreWeave) [S28][S29][S30].
- **Guardrails:** typically run in an AI gateway: PII detection, prompt-injection checks, secret scanning. Guardrails block in real time; evals score quality afterwards [S28].
- **Trend:** consolidation. Several observability startups were bought by infrastructure companies in 2026 [S30].
- **Map topics:** Evals, Benchmarks, AI safety, Red teaming, Monitoring.

### L11a. AI coding tools
- **Agentic coding tools:** Claude Code (terminal/IDE agent; $2.5B+ run-rate in Feb 2026), OpenAI Codex, GitHub Copilot (coding agent), Cursor (AI-first IDE; ~$4B annualized by June 2026; acquired by SpaceX for $60B, Aug 2026), Devin/Windsurf by Cognition (~$900M run-rate, Sept 2026) [S2][S3].
- **Open-source agents:** Aider, Cline, OpenCode [S31].
- **Adoption:** see TL;DR [S2]. Stack Overflow's 2026 survey lists Claude Code (66%) and Copilot (59%) as "agents of choice" among developers [S2].
- **Map topics:** Code generation, Agents, Agent harness.

### L11b. App builders ("vibe coding")
- **Tools (commercial):** Lovable (React + Supabase full-stack apps; reached its first $100M in 8 months), v0 by Vercel, Bolt, Replit (full environment with agent and hosting) [S3][S32].
- **Enterprise effect:** 32% of McKinsey respondents said they decided against buying software because they could build it with agentic coding tools [S5].
- **Map topics:** Code generation, Agents.

### Side stack A. Voice
- **Pipeline:** speech-to-text → LLM → text-to-speech, plus telephony, or a single speech-to-speech model [S33].
- **Tools:** Deepgram (STT/TTS plus a Voice Agent API), ElevenLabs (voices and ElevenAgents), Cartesia, AssemblyAI (all commercial); **LiveKit Agents** and **Pipecat** (open-source orchestration); Vapi and Retell (bundled platforms) [S33][S34].
- **Map topics:** Speech recognition, Speech synthesis, Agents.

### Side stack B. Image and video generation
- **Commercial:** Google Veo 3.1 and Nano Banana Pro, OpenAI GPT Image, Midjourney, Runway Gen-4.5, Kling (Kuaishou), Seedance (ByteDance), Adobe Firefly, Ideogram (text in images), Black Forest Labs FLUX.2 (API) [S35][S36].
- **Open / local:** ComfyUI (node-based local workflow tool; the "de facto standard" for open image and video models), Stable Diffusion 3.5, FLUX.2 dev/klein, Wan 2.2, HunyuanVideo, LTX-Video [S36].
- **Model hosts:** fal.ai, Replicate [S36].
- **Note:** two sources say OpenAI discontinued Sora video in 2026 [S35][S36] **[confirm against an OpenAI primary page before publishing]**.
- **Map topics:** Diffusion, Image generation, Video generation, Multimodal models.

### Side stack C. Robotics / physical AI
- **Tools:** NVIDIA Isaac GR00T (open humanoid foundation models, simulation, data pipelines, Jetson Thor onboard compute) [S11]; Hugging Face **LeRobot** (open training and deployment library; GR00T 1.7 ships through it) [S11][S37]; Physical Intelligence **openpi** (π0 models); SmolVLA [S38]; Isaac Lab for simulation [S39].
- **Trend:** State of AI 2026 says physical AI "approaches its GPT-2 moment" [S6].
- **Map topics:** Robotics, Vision-language-action models, Reinforcement learning, Simulation, World models.

---

## 3. What people build: product categories

| Category | What it is | Well-known examples | Map topics | Source |
|---|---|---|---|---|
| General chat assistants | Talk to a model that can search, write, analyse | ChatGPT, Claude, Gemini, Grok | Large language models, Chatbots | [S1][S40] |
| Coding agents & AI IDEs | Agents that write, test and fix code | Claude Code, Codex, Cursor, GitHub Copilot, Devin | Code generation, Agents | [S2][S3] |
| App builders | Describe an app; get a working one | Lovable, v0, Bolt, Replit | Code generation, Agents | [S32] |
| Enterprise copilots | Assistants inside office and work tools | Microsoft Copilot, Gemini in Workspace, Claude Cowork | Agents, RAG | [S4] **[examples partly unverified]** |
| Customer-support agents | Resolve tickets across chat, email and voice | Intercom Fin (76% avg resolution, 12k+ customers), Sierra, Decagon, Ada | Agents, RAG, Speech | [S41][S42] |
| Search & answer engines | Search the web and write a cited answer | Perplexity, Google AI Overviews, ChatGPT search | RAG, Information retrieval | [S40] **[partly unverified]** |
| Voice agents | Phone and voice assistants | ElevenLabs Agents, Vapi, Retell, Deepgram Voice Agent | Speech recognition, Speech synthesis, Agents | [S33][S34] |
| AI for health | Ambient scribes, clinical evidence search | Abridge, Ambience, Heidi, OpenEvidence | Applied AI: Health, Speech recognition | [S43][S44] |
| AI for law | Drafting, review and research | Harvey | Applied AI: Law, Fine-tuning, RAG | [S4][S44] |
| AI for finance | Research, analysis, back-office agents | Hebbia, Rogo, Bloomberg GPT-style tools | Applied AI: Finance | **[unverified]** |
| AI for science | Drug design, maths, materials, lab automation | AlphaFold/Isomorphic, AI-assisted drug programmes in Phase 3 | Applied AI: Science, Protein folding | [S6] |
| Creative image & video tools | Generate and edit pictures, ads and films | Midjourney, Veo, Kling, Runway, Firefly | Diffusion, Video generation | [S35][S36] |
| Meeting & productivity tools | Notes, summaries, email drafting | Granola, Notion AI | Summarisation, Speech recognition | [S40] **[partly unverified]** |
| Deep-research agents | Agents that browse for many minutes and write reports | ChatGPT deep research, Gemini Deep Research, Claude Research | Agents, RAG | **[unverified]** |
| Computer-use / browser agents | Agents that click and type in real apps | Codex with computer use, OpenAI Operator-style agents | Computer use, Agents | [S31][S21] |
| Robots | General-purpose and humanoid robots | Figure, Physical Intelligence, NVIDIA GR00T-based robots | Robotics, VLA models | [S11][S38] |
| Companions & role-play | Character chat | Character.ai | Chatbots | [S18] (role-play share) **[examples unverified]** |

Enterprise context: healthcare is the largest vertical, with AI spend of about **$3.7B in 2026**, double legal's. Ambient scribing alone was about **$950M** [S44] **[secondary post citing Menlo]**.

---

## 4. Builder vocabulary (plain English)

| Term | Plain-English meaning | Map topic | Source |
|---|---|---|---|
| Harness | Everything around a model that turns it into an agent: the loop, tools, prompts, memory, checks. "Coding agent = AI model(s) + harness." | Agents | [S9][S8] |
| Context engineering | Choosing what goes into the model's limited context window at each step: instructions, files, tool results, memory | Agents / Prompting | [S7] |
| Prompt engineering | Writing instructions that get a model to behave well | Prompting | [S7] |
| RAG | Look up relevant documents first, then let the model answer using them | RAG | [S19] |
| Embeddings | Turning text or images into lists of numbers so similar things sit close together | Embeddings | [S20] |
| Vector database | A database that finds the stored embeddings closest to a query | RAG | [S19] |
| Tool calling / function calling | The model asks to run a function (search, calculator, API) and gets the result back | Tool use | [S21] |
| MCP | A shared "plug" standard for connecting tools and data to any model | Tool use | [S22] |
| A2A | A protocol for agents from different systems to talk to each other | Multi-agent systems | [S24][S26] |
| Structured outputs | Forcing the model to reply in an exact format (e.g. JSON matching a schema) | Structured outputs | [S25] |
| Agent loop | Think, act (call a tool), observe the result, repeat until done | Agents | [S9] |
| Subagents / multi-agent | Splitting work across several agents. Separating "doer" and "grader" agents beats self-grading | Multi-agent systems | [S9] |
| Long-running agents | Agents that work across many context windows and sessions, keeping notes so each fresh session can continue | Agents | [S8] |
| Sandbox | A locked-down computer where an agent can safely run code | Agents / AI safety | [S1][S21] |
| Computer use | An agent operating a real screen: clicking, typing, reading pixels | Computer use | [S21][S31] |
| Evals | Repeatable tests that score a model or agent on tasks you care about | Evals | [S28] |
| LLM-as-judge | Using a model to grade another model's answers | Evals | [S28] |
| Observability / tracing | Recording every step an AI app took so you can debug it | Evals / Monitoring | [S29] |
| Guardrails | Real-time filters that block unsafe or leaky inputs and outputs | AI safety | [S28] |
| Inference | Running a trained model to get answers (as opposed to training it) | Inference | [S4] |
| Tokens | The word-pieces models read and write; the unit of AI pricing | Tokenization | [S4] |
| KV cache / prefix caching | Saving the model's work on a prompt so repeated prompts are cheaper and faster | Inference | [S16] |
| Quantization | Storing model numbers in fewer bits so it runs on smaller hardware | Quantization | [S13][S17] |
| Model routing | Sending each request to the cheapest model that can handle it | Inference | [S18][S45] |
| AI gateway | A proxy in front of model calls that handles routing, fallbacks, budgets, logging and guardrails | Inference / AI safety | [S28] |
| Fine-tuning | Further training an existing model on your own examples | Fine-tuning | [S13] |
| LoRA / QLoRA | Cheap fine-tuning that trains small add-on weights (QLoRA: on a 4-bit compressed model) | Fine-tuning | [S13] |
| Reinforcement fine-tuning / GRPO | Improving a model by rewarding good attempts rather than copying examples | Reinforcement learning | [S12][S13] |
| RL environment | A simulated workplace (mock apps, tasks, graders) where models practise | Reinforcement learning | [S6] |
| Distillation | Training a small model to imitate a big one | Distillation | [S4] **[general]** |
| Small / on-device models | Models compact enough to run on a laptop or phone (often via llama.cpp, Ollama, MLX) | On-device AI | [S17] |
| Open-weight model | A model whose weights you can download and run yourself | Open-weight models | [S1] |
| Vibe coding | Building software by describing it to an AI and steering, rarely reading the code | Code generation | [S32] |
| Agentic inference | Model calls made by agents (not humans), now the bulk of traffic | Agents / Inference | [S18][S1] |
| Speech-to-speech | One model that hears audio and replies in audio, skipping text in between | Speech | [S33] |
| VLA model | Vision-language-action model: sees, reads instructions, outputs robot motions | Robotics | [S11][S38] |

---

## 5. 2026 trends with numbers

1. **Deployment beats training.** Enterprise AI deployment spend was **$177B** in 2026 vs **$33B** in 2025; frontier labs captured 69% of it [S1]. OpenAI and Anthropic's combined annualized revenue reached **$105B** by late summer 2026, up from ~$30B in January [S4].
2. **Agents became the default workload.** They made up **80%** of OpenRouter tokens. **74%** of builders use agents to run workflows (27% of startup deployments in 2025), and **32%** run multiple agents together [S1]. McKinsey: **40%** of large organisations are scaling agents, up from 27% [S5].
3. **Coding is where the money is.** $34B of coding spend, 70% of it on Claude Code and Codex; enterprise code activity up 5× YoY [S1]. Cursor at ~$4B, Cognition near $900M–1B run-rate [S2][S3].
4. **Cheaper per answer, pricier per task.** Fixed-score cost falls ~47% per quarter [S4]. Yet about 20% of McKinsey respondents say token costs constrained AI use [S5]. One ICONIQ builder saw a workflow budgeted at $0.10/run drift past $1.50 as agents retried [S45]. Two-thirds of ICONIQ respondents improved unit economics, partly through model routing [S45].
5. **The harness is a lever.** Tools, context and feedback alone lifted a model from 52.5% to 65.5% on SWE-bench Verified [S6]. Long-running harness design and context engineering are now published engineering disciplines [S7][S8][S9].
6. **Open weights: the long tail of usage, Chinese-led.** Open models had 19% of tokens but 4% of spend, and 89% of open-source spend went to Chinese models [S1]. Open-model token volume grew **22.5×** to ~2.9 quadrillion tokens/month [S1] *(as summarised from the Menlo page; check the exact scope before quoting)*.
7. **Benchmarks saturate fast.** Benchmarks "built to last for years are now saturating in months" [S6]; see also file 01 [S46].
8. **Tooling consolidates.** Frameworks are being archived or merged: AutoGen into Microsoft Agent Framework, and Flowise and LangServe archived [S25]. Observability startups are being acquired: Langfuse, Arize, Galileo, Traceloop [S30]. MCP and A2A now sit under neutral Linux Foundation governance [S22][S24].
9. **Physical AI is rising.** Open robot foundation models (GR00T, π0/openpi, SmolVLA) now train through shared open tooling (LeRobot) [S11][S38].

---

## 6. Notes for the map team

- Use **"Tools people use"** chips on each topic tile, drawn from `builders.draft.json` → `layers[].tools`. Use **"What people build"** chips from `productCategories[]`.
- Suggested home for the stack: put the "AI engineering" region (Inference, RAG, Evals) next to the "Agentic layer" (Agents, MCP, Harness, Computer use), with Code generation on the border between the agentic and applied regions. This follows the clustering rule in 03-map-structure-draft.md.
- Company and revenue numbers age within months. Show at most one headline number per tile, with a date.

---

## Sources

- [S1] Menlo Ventures, "2026: The State of Enterprise AI" (2026-11-03): https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/
- [S2] AI Business Weekly, "AI Coding Tools Statistics 2026" (citing JetBrains, Stack Overflow 2026 survey, Dealroom, Anthropic, Reuters): https://aibusinessweekly.net/p/ai-coding-tools-statistics ; JetBrains primary: https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/ ; Stack Overflow primary: https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/
- [S3] NewMarketPitch, "AI coding agents: which company is ahead?" (citing Forbes, SEC filing, Cognition): https://newmarketpitch.com/blogs/news/ai-code-assistant-who-is-ahead
- [S4] State of AI Report 2026, "AI inference is becoming a vast business": https://www.stateof.ai/2026-explore/business
- [S5] McKinsey, "The state of AI in 2026": https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai
- [S6] State of AI Report 2026 (home and PDF): https://www.stateof.ai/ ; https://stateofai-pdfs.airstreet.workers.dev/State-of-AI-Report-2026.pdf
- [S7] Anthropic, "Effective context engineering for AI agents": https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- [S8] Anthropic, "Effective harnesses for long-running agents": https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
- [S9] Addy Osmani, "Agent Harness Engineering": https://addyosmani.com/blog/agent-harness-engineering/
- [S10] Matt Turck, 2025 MAD Landscape: https://www.mattturck.com/mad2025 (as cited in 01-landscape-and-research-areas.md)
- [S11] NVIDIA, Isaac GR00T: https://www.nvidia.com/en-us/industries/robotics/isaac-groot/
- [S12] Adaption Labs, "8 Tools for LLM Fine-Tuning in 2026": https://adaptionlabs.ai/blog/llm-fine-tuning-tools
- [S13] Unsloth docs, "Fine-tuning LLMs Guide": https://unsloth.ai/docs/get-started/fine-tuning-llms-guide
- [S14] dev.to, "Fine-Tuning in 2026: Axolotl vs Unsloth vs TRL vs LLaMA-Factory": https://dev.to/ultraduneai/eval-003-fine-tuning-in-2026-axolotl-vs-unsloth-vs-trl-vs-llama-factory-2ohg
- [S15] Menlo Ventures, "2025: The State of Generative AI in the Enterprise": https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/
- [S16] LeetLLM, "LLM Inference Engines Compared" (links to official repos/docs): https://leetllm.com/blog/llm-inference-engine-comparison-2026
- [S17] Winder.ai, "vLLM vs Ollama vs SGLang: LLM Inference Compared 2026": https://winder.ai/vllm-vs-ollama-vs-sglang-llm-inference-comparison/
- [S18] OpenRouter & a16z, "State of AI: An Empirical 100 Trillion Token Study": https://openrouter.ai/state-of-ai ; https://a16z.com/state-of-ai/
- [S19] Firecrawl, "Best Vector Databases in 2026": https://www.firecrawl.dev/blog/best-vector-databases
- [S20] Cognee, "Best Vector Database in 2026": https://www.cognee.ai/best-vector-database
- [S21] AgentMail, "The 10 Best AI Agent Frameworks in 2026": https://www.agentmail.to/blog/best-ai-agent-frameworks-2026
- [S22] Redmond Mag, "Linux Foundation Launches Agentic AI Foundation" (2025-12-09): https://redmondmag.com/articles/2025/12/09/linux-foundation-launches-agentic-ai-foundation.aspx
- [S23] Techzine, "Newly launched Agentic AI Foundation to take charge of MCP's future": https://www.techzine.eu/news/infrastructure/137131/newly-launched-agentic-ai-foundation-to-take-charge-of-mcps-future/
- [S24] Blck Alpaca, "What the Linux Foundation and AAIF Mean for MCP": https://blckalpaca.at/en/knowledge-base/ai-agents/a2a-protocol-basics/linux-foundation-aaif-meaning
- [S25] Speakeasy, "Choosing an agent framework in 2026": https://www.speakeasy.com/blog/ai-agent-framework-comparison
- [S26] Morph, "AI Agent Frameworks (2026 Update)": https://www.morphllm.com/ai-agent-framework
- [S27] Diagrid, "AI Agent Frameworks in 2026: The 17 Best Compared": https://www.diagrid.io/blog/ai-agent-frameworks
- [S28] TrueFoundry, "Best LLM & Agent Evaluation Platforms in 2026": https://www.truefoundry.com/blog/best-llm-evaluation-platforms
- [S29] OpenLIT, "Top 10 LLM Observability Platforms in 2026": https://openlit.io/guides/best-llm-observability-tools
- [S30] Plavno, "Best LLM Observability and Evaluation Tools in 2026": https://plavno.io/blog/llm-observability-tools
- [S31] Coursiv, "Best AI Coding Agents in 2026" and Presenc, "AI Coding Tool Market Share 2026": https://coursiv.io/blog/best-ai-agents-for-coding-2026 ; https://presenc.ai/research/ai-coding-tool-market-share-statistics-2026
- [S32] SprintX, "Best AI App Builder in 2026": https://sprintx.net/blogs/best-ai-app-builder-2026
- [S33] Deepgram, "Top APIs for programmable voice agents" (2026-06-15): https://deepgram.com/blog/top-apis-programmable-voice-agents
- [S34] Gradium, "Best API to Build an AI Voice Agent in 2026": https://gradium.ai/content/best-api-build-ai-voice-agent-2026
- [S35] Shattered.io, "Best AI Video Generators: 5 Compared, Sora Gone [2026]": https://shattered.io/best-ai-video-generators-kling-4-veo-3-1-sora-shutdown-2026/
- [S36] Office1, "Best AI Image & Video Generators 2026": https://www.office1.cloud/en/guide/ai-image-video-generator-provider-comparison
- [S37] Humanoids Daily, "NVIDIA and Hugging Face Standardize Open-Source Robotics Pipeline via LeRobot": https://www.humanoidsdaily.com/news/nvidia-and-hugging-face-standardize-open-source-robotics-pipeline-via-lerobot
- [S38] We The Flywheel, "Best Robot Foundation Models": https://wetheflywheel.com/en/guides/best-robot-foundation-models/
- [S39] RoboCloud, "Physical AI Tech Stack 2026": https://robocloud-dashboard.vercel.app/learn/blog/physical-ai-tools-2026
- [S40] a16z consumer AI lists (via search snippet): https://a16z.com/state-of-ai/ **[consumer Top-100 list not fetched directly]**
- [S41] Fin (Intercom), "Sierra vs Decagon vs Ada": https://fin.ai/learn/sierra-vs-decagon-vs-ada
- [S42] The AI Agent Index, "Best AI Agents for Customer Support": https://theaiagentindex.com/resources/guides/best-ai-agents-for-customer-support
- [S43] NewMarketPitch, "Clinical documentation: which AI startup is ahead?": https://newmarketpitch.com/blogs/news/healthcare-ai-who-is-ahead-clinical-documentation
- [S44] LinkedIn post summarising Menlo "2026: The State of AI in Healthcare": https://www.linkedin.com/posts/janbeger_healthcare-is-ais-largest-vertical-market-activity-7531058684924223488-wpAD **[secondary]**
- [S45] ICONIQ, "2026 State of AI Report: The Builder's Economy": https://www.iconiq.com/growth/reports/state-of-ai-2026
- [S46] Stanford HAI, AI Index 2026: https://hai.stanford.edu/ai-index/2026-ai-index-report (as cited in 01-landscape-and-research-areas.md)

Official tool URLs (vLLM, SGLang, LangGraph etc.) are listed per tool in `data/builders.draft.json`.
