# Content review: agents region (task A2)

Reviewer: Claude. Writer: Gemini. File reviewed: research/data/content/agents.json (13 topics). Corrections are in agents.json beside this file (only changed fields; sources are full replacement lists).

Method: scraped or searched primary sources for the key numbers in every card (Menlo Ventures 2026 report, State of AI Report 2026 agents and safety pages, Stanford AI Index 2026, Anthropic multi-agent post, Linux Foundation and Anthropic MCP posts, E2B, Firecracker, Microsoft Agent Framework 1.0, Intercom Fin docs, Anthropic harness post). All 29 distinct URLs returned HTTP 200 (some redirect, noted below). All five fields exist for every topic; all howItWorks arrays have 3 steps of 20 words or fewer; whatItIs and whyItMatters are 2-3 sentences throughout.

Totals: 2 ok, 11 edited, 0 problems.

## Per topic

| Topic | Verdict | Notes |
|---|---|---|
| ai-agent | ✏️ edited | Menlo's 80% is of tokens on OpenRouter only, and counts agent-driven API traffic; reworded to say so and explained "tokens". METR "doubling every seven months" confirmed (arXiv 2503.14499). "Most agents keep a human in the loop" is an unsupported generalisation; changed to "Many agents pause...". Intercom Fin refund example verified (Intercom docs). |
| tool-use | ✏️ edited | Facts fine (Toolformer is Meta, 2023, arXiv 2302.04761). "Spreadsheets ... use function calling" was vague and unverifiable; replaced with data-analysis features running Python. docs.anthropic.com URL now redirects; replaced with the current platform.claude.com URL. |
| agent-harness | ✏️ edited | The 52.5% to 65.5% result is real but the card hid its context: it is one open model (GLM-5.1), 100 SWE-bench Verified tasks, from a May 2026 study reported by State of AI. Stated that, and explained "weights". The cited source (stateof.ai/2026-explore/) is only a landing page that does not contain the claim; replaced with the /agents page that does. "Initializer-and-worker" is not Anthropic's wording; it is "initializer agent" plus "coding agent". |
| mcp | ✏️ edited | Co-founders (Anthropic, Block, OpenAI), 10,000 servers and 97M monthly SDK downloads all verified, but the 97M figure is in Anthropic's donation post, not the Linux Foundation release cited. Added that post to sources; explained "SDK"; gave the month of introduction (November 2024). |
| agent-memory | ✅ ok | Generative Agents, MemGPT and LongMemEval arXiv IDs all correct and relevant. No changes. (Minor: "tokens" is unexplained, see general notes.) |
| agent-planning | ✏️ edited | Content accurate. Third source (METR time-horizons paper) does not support anything in the card; replaced with Anthropic's Building Effective Agents, which discusses planning and orchestration patterns. |
| multi-agent | ✏️ edited | 90.2% and "about 15x more tokens than chat" confirmed in Anthropic's post, but the 90.2% is on an internal research eval; added that, plus explained tokens. "Claude or Gemini" deep research spawning subagents: only Claude's is documented, so inRealLife now names Claude's Research feature. |
| computer-use | ✏️ edited | OSWorld numbers were vague ("approaching human-level"). Stanford AI Index 2026: 12% to 66.3%, human baseline about 72%. Gave the numbers and cited the Index. inRealLife was generic; named ChatGPT agent mode and Claude in Chrome. Replaced os-world.github.io (redirects to the v1 site) and the docs.anthropic.com link (redirects). |
| coding-agents | ✏️ edited | Menlo's $34.0B is annualized run-rate for coding apps as of Sept 2026; clarified. The "75%-79% SWE-bench Verified" range is not supported: the AI Index technical chapter has top models in the low-to-mid 70s (best about 76.8%), while its headline page says "near 100%" in a different framing. Replaced with a safer "roughly three in four", attributed to the AI Index. Replaced the jargon "contaminated benchmarks". Sources fine. Stanford's two framings conflict, worth a re-check if the figure is used elsewhere. |
| sandboxes | ✏️ edited | Cited source stateof.ai/2026-explore/safety is about the OpenAI/Hugging Face incident and says nothing about sandboxes; replaced with the Menlo report, which has a real number (code-sandbox adoption 11% to 40%). E2B does build on Firecracker (E2B site confirms). The "125-150 ms" figure was unverifiable; Firecracker's published target is about 125 ms, so I wrote "about 125 milliseconds". |
| agent-skills | ✏️ edited | Facts hold. Added a concrete security number from State of AI Report 2026 (26.1% of 31,132 marketplace skills had vulnerabilities) and the source for it. Only two sources before; now three. |
| agent-frameworks | ✅ ok | Microsoft Agent Framework 1.0 on 3 April 2026, merging AutoGen and Semantic Kernel, verified. Anthropic guide, LangGraph and OpenAI Agents SDK links all live and relevant. |
| deep-research | ✏️ edited | AI Scientist "under $15 per paper" is right but the card said "under $15 in compute", which reads as total; made it per paper and added the honest caveat that quality was uneven. Co-scientist and OpenAI Deep Research claims match their sources. |

## General notes for the writer (apply to the other regions)

1. Cite the page that actually holds the claim. Two cards linked a site landing page (stateof.ai/2026-explore/) or an unrelated page (the safety page for a sandbox claim). Link the exact subpage, and drop a source if nothing in the card depends on it.
2. Say what a statistic measures. "80% of tokens" is 80% on OpenRouter; "52.5% to 65.5%" is one model on 100 tasks; "90.2% better" is on an internal eval. State the scope and the unit in the same sentence, and date market numbers ("annualized, Sept 2026").
3. Don't invent a precise range. "75%-79%" and "125-150 ms" looked authoritative but matched no source. If a source gives one number, use that number or a rounded version, and attribute it.
4. Explain "tokens", "weights", "SDK", "benchmark contamination" and similar the first time they appear. Several cards define the hard concept but leave a smaller jargon word bare.
5. Replace stale doc links: docs.anthropic.com and os-world.github.io both redirect now. Use the final URL so links do not break later.
6. Keep example products honest. Name a product only if its documentation shows the behaviour (Intercom Fin refunds: yes; "Gemini spins up subagents": not verified). Prefer fewer, true examples over a list.
7. Style: em dashes are overused (often 2-3 per card). The brief asks for short sentences; swap most dashes for full stops or commas. Lengths and the 3-step structure were all fine.
