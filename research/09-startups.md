# 09: Startups on the Map of AI

Research date: 2026-11-30. Goal: each map topic can show "startups working here", and each region can show how busy it is with startups. The data file to go with this note is [data/startups.draft.json](data/startups.draft.json): 15 segments, each with map topics, a YC count, a funding line with its source, and example companies.

## The short version

- **Almost every new YC company is now an AI company.** In the 11 batches from Winter 2024 to Fall 2026, 1,641 of 2,007 companies (82%) describe an AI product. The share went from 78% (W24) to 88% (F26) [S1]. CB Insights counted 92% for Fall 2025 using its own method [S2].
- **The money is in the ground floor; the companies are on the coast.** Foundation-model labs took 41% of the record $225.8B that AI startups raised in 2025 [S3]. Most *startups*, though, build applications: agents for business, law, finance and healthcare make up the largest YC groups.
- **Hot right now (growing fast in YC 2026 batches):** robotics and physical AI, training data and RL environments, chips/inference/data centres, agent infrastructure.
- **Cooling in YC (share falling since 2024):** image/video generation, voice apps, coding tools (crowded, and the giants raise elsewhere), education.
- **Quiet for startups:** maths and theory, classical AI, architectures, reasoning research. These are lab and university work, with few companies.

## 1. Y Combinator: how many companies per AI area

### Method

- Source: the public YC directory [S1], read through Firecrawl's Alexandria `ycombinator-com` provider (`companies/batches` and `companies/search`, filtered by batch, every page).
- Batches: Winter 2024 to Fall 2026 (W24, S24, F24, W25, Spring 25, S25, F25, W26, Spring 26, S26, F26). YC lists 2,063 companies in these batches. I retrieved 2,007 (97%). The directory's paging moved between calls, so a few companies in S24, Spring 26, S26 and F26 were missed.
- Each company's one-liner, tags and industry were matched against keyword rules, one set per segment (for example "inference|GPU|chip|data centre" for compute; "RL environment|training data|data labeling" for training data). A company can count in more than one segment.
- I spot-checked 12 random companies per segment. Roughly 75–85% are clearly in the right place. The rest are near misses, for example a drone-defence company counted under robotics, or a GPU-hosting company counted under coding. **Treat counts as ±20% estimates, good for comparing areas, not as exact figures.**
- YC's own tags were not usable on their own. Only 148 of 238 F26 companies carry the "AI" tag, yet most of the rest are clearly AI products too.

### AI share per batch (keyword method)

| W24 | S24 | F24 | W25 | X25 | S25 | F25 | W26 | X26 | S26 | F26 |
|---|---|---|---|---|---|---|---|---|---|---|
| 78% | 79% | 80% | 81% | 87% | 87% | 86% | 76% | 75% | 84% | 88% |

(X = Spring batch. The W26/X26 dip comes from more hardware, defence, space and fintech companies whose one-liners don't mention AI.)

### Counts by segment, W24–F26

The 2024 batches hold 570 companies and the 2026 batches 818, so the last two columns use shares to compare fairly.

| Segment | Map topics | YC companies W24–F26 | Share of 2024 batches | Share of 2026 batches | Trend |
|---|---|---|---|---|---|
| Agents for sales, support & operations | Business & Enterprise AI, AI Agents | ~356 | 19.6% | 13.9% | big, steady |
| Vertical agents: law, finance, insurance | AI in Law, AI in Finance | ~312 | 16.3% | 15.8% | big, steady |
| Healthcare & clinical AI | Clinical & Health AI, Medical Imaging | ~221 | 14.2% | 9.8% | big, slowing |
| Robotics, drones & physical AI | Humanoid Robots, Robot Manipulation, VLAs, Autonomous Vehicles & Drones | ~162 | 3.7% | 12.6% | **fastest growing** |
| Coding assistants & agents | Coding Agents, Code Generation | ~107 | 6.5% | 4.0% | crowded, falling |
| Agent infrastructure | Sandboxes, Computer & Browser Use, Agent Memory, RAG, MCP | ~105 | 3.5% | 5.3% | growing |
| Image, video & music generation | Diffusion Models, Video Generation, Music & Audio Generation | ~104 | 7.9% | 3.2% | falling |
| AI for science & engineering design | AI for Science, Drug Discovery, Materials, Weather | ~101 | 5.6% | 4.6% | steady |
| Training data & RL environments | Training Data, Data Labelling, Post-training, RLVR | ~96 | 2.3% | 6.1% | **growing fast** |
| Voice & speech | Speech Recognition, Voice AI & Speech Synthesis | ~85 | 5.6% | 2.4% | falling |
| Chips, data centres & inference | Inference, GPUs, Custom Chips, Data Centres, Energy | ~80 | 2.8% | 5.3% | **growing fast** |
| Evals, observability & AI security | Evals, Benchmarks, Observability, Guardrails, AI Security | ~59 | 3.2% | 2.8% | steady |
| Foundation models & labs | Frontier Models & Labs, LLMs, Pretraining | ~54 | 1.8% | 2.1% | small but steady (mostly niche/vertical models) |
| Computer vision | Computer Vision, Video Understanding, OCR | ~39 | 1.8% | 2.3% | small |
| AI tutors & education | AI in Education | ~25 | 1.6% | 0.2% | nearly gone |

Per-batch counts for every segment are in the JSON (`ycCount.perBatch`).

### What YC says it wants (Requests for Startups)

The current list on YC's site is for Winter 2027 [S4]. It includes: LLMs That Write Well, Vertical Foundation Models (manufacturing, energy, biology), Own Your Intelligence (companies owning and customising their own models), AI for the Air-Gapped Economy (on-prem frontier AI), Data Center Supply Chain, Wall Street for the Physical Buildout (financing robots and data centres), Robots Made in America, The $15-an-Hour Expert, AI for City Hall, Plaid for Government Benefits, and Abundant Space Access.

Fall 2026 requests included Multiplayer AI, Compute at Sea, AI for the Aging Population, New Operating Systems for the Physical World, Data for the Real World and AI-Native Compliance Infrastructure (list mirrored from YC's RFS page by a third party [S5]).

The direction across 2026 is clear: **physical AI, compute supply chains, specialised or self-owned models, and AI in government and regulated industries.** This matches the counts above.

## 2. Funding by segment

Headline totals for 2025 (they differ because each source defines "AI company" differently):

- **CB Insights:** a record $225.8B to private AI companies, nearly double 2024. LLM developers took 41%, and OpenAI, Anthropic and xAI alone took $86.3B (38%). Robotics had the largest share of AI *deals* (11.4%), and digital health was second (8.3%) [S3].
- **Crunchbase:** $202.3B, close to 50% of all global venture money. About $80B (40%) went to foundation-model companies [S6].
- **Stanford AI Index 2026:** $344.7B global private AI investment, $170.9B of it generative AI, and 3,499 newly funded AI companies [S7].
- **2026 so far:** global venture reached a record $510B in H1 2026, and OpenAI and Anthropic took $217B (43%) of it [S8].

By segment. "Investment" means venture/private funding. "Spend" (Menlo) means what companies paid for AI products, which shows where the revenue is.

| Segment | Figure | Source |
|---|---|---|
| Foundation models | 41% of $225.8B in 2025; ~$80B per Crunchbase | [S3] [S6] |
| AI infrastructure, models, research (Stanford's catch-all bucket) | ~$142B in 2025 | [S7] |
| Data management & processing | ~$31.5B in 2025 | [S7] |
| Cloud computing / semiconductors / energy | ~$10B / ~$3.5B / ~$4B in 2025 | [S7] |
| Medical & healthcare | ~$11.5B in 2025; AI firms took 54% of $14.2B US digital-health funding | [S7] [S9] |
| Pharma + biotech (AI for science) | ~$10.5B + ~$4.5B in 2025; Isomorphic Labs $2.1B Series B (May 2026) | [S7] [S10] |
| AI agents | ~$8B in 2025 | [S7] |
| Robotics / autonomous vehicles / drones | ~$7.5B / ~$7.5B / ~$1.5B in 2025; $9.9B to robotics in Q3 2026 alone (vs $4.3B in Q3 2025) | [S7] [S11] |
| Cybersecurity & data protection | ~$8.5B in 2025 | [S7] |
| Fintech / legal tech / accounting | ~$6B / ~$3B / ~$2.5B in 2025 | [S7] |
| Voice AI | ~$5.7B in 2025 (derived); $9.5B by 11 Nov 2026 | [S12] |
| Creative, music & video | ~$3.5B in 2025 | [S7] |
| Ed tech | ~$1.5B in 2025 | [S7] |
| Coding (spend) | $4.0B enterprise spend in 2025, $34.0B in 2026; Cursor's $2.3B Series D (Nov 2025) | [S13] [S14] [S15] |
| Training data & services (spend) | $15.3B in 2026; training compute $87.2B | [S14] |
| Vertical AI apps (spend) | $3.5B in 2025, $10.1B in 2026 (healthcare $3.7B, legal $1.8B) | [S13] [S14] |
| Evals & observability | No clean total; 9 of the CB Insights AI 100 2026 sit in "observability & evaluation" | [S16] |

Caveat: the Stanford focus-area numbers are read off a bar chart in the Economy chapter, so they are rounded to about ±$0.5B.

## 3. Notable companies per segment

YC companies are marked (YC, batch). The others are well-known companies outside YC's recent batches. URLs are in the JSON.

- **Foundation models & labs:** OpenAI, Anthropic, xAI, Mistral AI, Thinking Machines Lab, Black Forest Labs (images). YC: Guide Labs (W24, interpretable models), Silurian (Earth/weather foundation models), Trim (physics model, W25), Paper Instruments (open models, X25).
- **Chips, data centres & inference:** Cerebras, Groq, Etched, Positron, Crusoe. YC: Starcloud (S24, data centres in space), Luminal (S25), Wafer (S25), Thunder Compute (S24), TensorPool (W25), RightNow (F26).
- **Training data & RL environments:** Scale AI, Surge AI, Mercor. YC: Datacurve (W24), HUD (W25), Sherpa Labs, AfterQuery, Halluminate, Klavis AI.
- **Agent infrastructure:** LangChain, E2B, LlamaIndex, Parallel. YC: Browser Use (W25), Mastra (W25), Zep (W24), Reducto (W24), Kernel, Freestyle, AgentMail, Dedalus Labs.
- **Coding:** Cursor (Anysphere), Cognition, Lovable, Reflection AI. YC: Greptile (W24), Momentic (W24), cubic, Tusk, Void, Emergent (S24), a0.dev, Firebender.
- **Evals, observability & AI security:** LMArena, Braintrust, Goodfire (interpretability), Virtue AI. YC: Raindrop (W24), Laminar (S24), Confident AI (W25), PromptArmor (W24), Bluejay, Roark.
- **Voice & speech:** ElevenLabs, Deepgram, Cartesia, Sesame. YC: Retell AI (W24), Aqua Voice (W24), Willow (X25), Uplift AI (S25), Kalpa Labs (F25).
- **Image, video & music generation:** Black Forest Labs, Runway, Suno, Moonvalley, Pika. YC: Magic Hour (W24), Argil (S24), Focal (W24), Lucid (W25, interactive video models), Mosaic.
- **Robotics & physical AI:** Figure, Physical Intelligence, Skild AI, Apptronik, Generalist AI. YC: K-Scale Labs (W24, open-source humanoids), Pivot Robotics (W24), Proception (W25), Mbodi AI (X25), Verne Robotics (S25), Red Barn Robotics (W25).
- **Computer vision:** Lumana, Roboflow. YC: Dragoneye (W24), EdgeTrace (W24), OnDeck AI (S25), Deepnight (W24, AI night vision).
- **Healthcare:** Abridge, OpenEvidence, Hippocratic AI, Assort Health. YC: Arini (W24), Mecha Health (W25, X-ray foundation models), Vera Health (S24), CareSwift (S25).
- **AI for science:** Isomorphic Labs, Periodic Labs, Chai Discovery, Boltz, CuspAI. YC: Tamarind Bio (W24), Yoneda Labs (W24), Anto Biosciences (F25), Conductor Quantum (S24), Godela (X25).
- **Law, finance & insurance agents:** Harvey, Hebbia, Rogo. YC: Legora (W24), FurtherAI (W24), Tergle (W25), Crimson (X25), Harper (W25).
- **Sales, support & operations agents:** Sierra, Decagon, Glean. YC: Artisan (W24), Open (W24), Duckie (W24), Gumloop (W24), Conduit (W24).
- **Education:** Speak, MagicSchool. YC: Mathos (W24), Edexia (W25), Alice.tech (W25), YouLearn (X25).

## 4. Hot and quiet map regions

Region ids follow `data/topics.draft.json`. "Startup heat" combines the YC counts with the funding figures.

| Region | Startup heat | Why |
|---|---|---|
| **applied** (applications) | Very hot, the most companies | Business, legal, finance and health agents are the three largest YC groups (~221–356 companies each, overlapping) |
| **agents** | Very hot | Agent infrastructure plus coding agents plus vertical agents. YC 2026 batches are full of sandboxes, browser agents and agent tooling |
| **infrastructure** | Hot, the most money | Chips, inference and data centres are growing fast in YC, and most of the big money goes here and to labs |
| **robotics** | Hot, fastest growth | 3.7% of 2024 YC companies, 12.6% of 2026; record robotics funding in 2025–26 |
| **pretraining** (data, LLMs, labs) | Hot money, few companies | A handful of labs raise tens of billions; YC adds training-data and RL-environment startups |
| **shaping** (post-training, RL) | Warm and rising | RL environments and post-training data are one of the 2025–26 YC trends |
| **engineering** (serving, RAG, observability) | Warm | Steady flow of evals, observability and RAG tools |
| **generation** | Warm but cooling in YC | Big model companies (Black Forest Labs, Runway, Suno) raise a lot, but fewer YC startups each batch |
| **perception** (vision, speech) | Warm | Voice AI money is surging in 2026, but YC voice startups are falling as a share; vision is small |
| **safety** | Mild | Evals and AI-security startups exist; alignment and interpretability are mostly lab work (Goodfire is an exception) |
| **reasoning** | Quiet for startups | Reasoning and test-time compute are done inside labs, though YC asks for inference-time compute ideas |
| **architectures** | Quiet | A few labs try new architectures; almost no startups |
| **foundations** (maths, theory) | Quiet | Academic |
| **classical** (search, logic, planning) | Quiet | Some formal-verification startups (for example Theorem, X25) touch it |

Suggested display: colour each region tile by startup heat (YC count per region plus a funding badge). On a topic card, show "N YC startups since 2024" and 3–5 example logos from `examples`.

## Caveats

- YC counts are estimates from keyword rules on one-liners, not hand labels. Precision is about 75–85% per segment, and segments overlap.
- YC is one accelerator with a US/software bias. It under-represents capital-heavy labs and chip companies, which raise elsewhere. That is why the funding section uses CB Insights, Crunchbase and Stanford.
- Funding sources define "AI" differently: 2025 totals range from $202B to $345B. Don't add figures from different sources together.
- Menlo figures are *enterprise spend* (revenue to vendors), not venture funding. They are labelled that way in the JSON.
- Stanford focus-area figures are read from a chart, so they are approximate.
- The voice 2025 figure is derived from a stated percentage, not a reported total.
- Fall 2026 RFS titles come from a third-party mirror of YC's page; the Winter 2027 list was read from YC's own page.

## Sources

- [S1] YC company directory (read via Firecrawl Alexandria `ycombinator-com` provider, 2026-11-30): https://www.ycombinator.com/companies
- [S2] CB Insights, How YC's Fall 2025 batch maps the next phase of AI: https://www.cbinsights.com/research/y-combinator-fall2025/
- [S3] CB Insights, State of AI 2025: https://www.cbinsights.com/research/report/ai-trends-2025/
- [S4] Y Combinator, Requests for Startups: https://www.ycombinator.com/rfs
- [S5] YC RFS Fall 2026 list (third-party mirror citing ycombinator.com/rfs): https://modelence.com/yc-rfs-fall-2026
- [S6] Crunchbase News, 6 Charts That Show The Big AI Funding Trends Of 2025: https://news.crunchbase.com/ai/big-funding-trends-charts-eoy-2025/
- [S7] Stanford HAI, AI Index 2026, Chapter 4 Economy: https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf
- [S8] Crunchbase News, Global startup investment hit record $510B in H1 2026: https://news.crunchbase.com/venture/global-startup-exits-ipo-ma-soar-ai-q2-h1-2026/
- [S9] Rock Health, 2025 year-end digital health funding overview: https://rockhealth.com/insights/2025-year-end-digital-health-funding-overview-a-tale-of-two-markets/ (and $14.2B total: https://www.fiercehealthcare.com/digital-health/jpm26-digital-health-funding-hit-142b-2025-ai-companies-taking-lions-share-dollars)
- [S10] Isomorphic Labs, $2.1B funding: https://www.isomorphiclabs.com/press/isomorphic-labs-funding
- [S11] Crunchbase News, Q3 robotics startup funding jumps 185%: https://news.crunchbase.com/venture/q3-2026-us-china-robotics-startup-funding-jumps-physical-ai-push/
- [S12] Crunchbase News, Sector Snapshot: Voice AI: https://news.crunchbase.com/venture/voice-ai-startup-funding-peaks-2026/
- [S13] Menlo Ventures, 2025: The State of Generative AI in the Enterprise: https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/
- [S14] Menlo Ventures, 2026: The State of Enterprise AI (published 2026-11-03): https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/
- [S15] Crunchbase News, Cursor's $2.3B financing: https://news.crunchbase.com/venture/cursor-financing-ai-coding-automation/
- [S16] CB Insights, AI 100 2026: https://www.cbinsights.com/research/report/artificial-intelligence-top-startups-2026/
- [S17] CB Insights, State of AI Q3'25 (agents led deals and M&A): https://www.cbinsights.com/research/report/ai-trends-q3-2025/
