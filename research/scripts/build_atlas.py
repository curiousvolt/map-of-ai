import json, os, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas_data import REGIONS, TOPICS

ROOT = r"P:\Weekwnd Builds\mapofAI\research"
regions = [dict(id=i, name=n, stage=s, description=d) for i, n, s, d in REGIONS]
rid = {r["id"]: r for r in regions}
topics = []
for t in TOPICS:
    i, name, reg, one, subs, conns, yr, icon, hot, src = t
    topics.append(dict(id=i, name=name, region=reg, oneLiner=one, subTerms=subs,
                       connections=[dict(to=a, relation=b) for a, b in conns],
                       yearBorn=yr, iconIdea=icon, hot=hot, sources=src))
tid = {t["id"]: t for t in topics}

errs = []
if len(tid) != len(topics): errs.append("duplicate ids")
for t in topics:
    if t["region"] not in rid: errs.append(f"{t['id']}: bad region")
    if len(t["oneLiner"].split()) > 20: errs.append(f"{t['id']}: oneLiner {len(t['oneLiner'].split())} words")
    if not 1 <= len(t["connections"]) <= 5: errs.append(f"{t['id']}: {len(t['connections'])} connections")
    for c in t["connections"]:
        if c["to"] not in tid: errs.append(f"{t['id']} -> unknown {c['to']}")
        elif c["to"] == t["id"]: errs.append(f"{t['id']}: self link")
        if not c["relation"]: errs.append(f"{t['id']}: empty relation")
    if not t["sources"]: errs.append(f"{t['id']}: no source")
    if not any(tid.get(c["to"], {}).get("region") not in (None, t["region"]) for c in t["connections"]):
        errs.append(f"{t['id']}: no cross-region link (warning)")
for e in errs: print("ISSUE:", e)
if any("warning" not in e for e in errs): sys.exit(1)

os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
with open(os.path.join(ROOT, "data", "topics.draft.json"), "w", encoding="utf-8") as f:
    json.dump({"regions": regions, "topics": topics}, f, ensure_ascii=False, indent=1)

# ---------- markdown ----------
src_num = {}
def cite(u):
    if u not in src_num: src_num[u] = len(src_num) + 1
    return f"[{src_num[u]}]"

by_reg = collections.defaultdict(list)
for t in topics: by_reg[t["region"]].append(t)
incoming = collections.defaultdict(list)
for t in topics:
    for c in t["connections"]: incoming[c["to"]].append((t["id"], c["relation"]))

L = []
A = L.append
A("# 06 — Topic atlas: every topic on the Map of AI (late 2026)\n")
A("Research date: 2026-11-30. Builds on [01](01-landscape-and-research-areas.md) (field taxonomies, what's hot), "
  "[02](02-roles-and-evolution.md) (jobs, history) and [03](03-map-structure-draft.md) (coverage requirements). "
  "Machine-readable twin: [data/topics.draft.json](data/topics.draft.json); both files are generated from the same data, so they match exactly.\n")
A(f"**Size:** {len(regions)} regions, {len(topics)} topics (each a map icon), "
  f"{sum(len(t['subTerms']) for t in topics)} sub-terms, {sum(len(t['connections']) for t in topics)} connections. "
  f"{sum(t['hot'] for t in topics)} topics are flagged *hot* (for the Hot layer).\n")
A("## How to read this\n")
A("- **Region** = a rounded-rectangle tile on the map. **Topic** = one illustrated icon. **Sub-terms** = smaller words listed on the topic's card (not their own icon), so practitioner vocabulary always has a home; see the term index at the end.")
A("- **Connections** read as a sentence: *Transformer* **powers** *Large Language Models*. Most topics have at least one link into another region, so related things can sit near the shared edge (clustering rule in 03).")
A("- **Stage** maps each region onto the user's pipeline: foundations → research (creating the model) → shaping → engineering → agentic → applied, with perception, reasoning, embodied, safety and infrastructure alongside.")
A("- `yearBorn` is the approximate year the idea became recognisable (first key paper or system), useful for the timeline; treat it as ±a few years for broad fields.\n")
A("## Regions\n")
A("| # | Region | Stage | Topics | What it holds |")
A("|---|---|---|---|---|")
for n, r in enumerate(regions, 1):
    A(f"| {n} | **{r['name']}** (`{r['id']}`) | {r['stage']} | {len(by_reg[r['id']])} | {r['description']} |")
A("")
A("**Suggested neighbours (for tile placement):** Foundations ↔ Classical ↔ Reasoning; Foundations ↔ Architectures ↔ Pretraining ↔ Shaping ↔ Engineering ↔ Agents ↔ Applied (the model-to-product pipeline); "
  "Perception ↔ Generation ↔ Robotics (world models, VLAs); Infrastructure under Pretraining and Engineering; Safety bordering Shaping, Agents and Applied.\n")

for r in regions:
    A(f"## {r['name']}\n")
    A(f"*Stage: {r['stage']}.* {r['description']}\n")
    for t in by_reg[r["id"]]:
        flag = " 🔥" if False else ""
        hot = " · **hot**" if t["hot"] else ""
        A(f"### {t['name']}  `{t['id']}`")
        A(f"{t['oneLiner']} *(since ~{t['yearBorn']}{hot})*  ")
        A(f"**Sub-terms:** {', '.join(t['subTerms'])}  ")
        cs = "; ".join(f"{c['relation']} → {tid[c['to']]['name']}" for c in t["connections"])
        A(f"**Connections:** {cs}  ")
        inc = incoming.get(t["id"], [])
        if inc:
            A(f"**Linked from:** {', '.join(sorted({tid[a]['name'] for a, _ in inc}))}  ")
        A(f"**Icon idea:** {t['iconIdea']}  ")
        A(f"**Sources:** {' '.join(cite(u) for u in t['sources'])}\n")

A("## Coverage check against the user's 11 requirements\n")
cov = [
 ("1. Core research / creating models", "Foundations (maths, learning theory, optimisation), Architectures (CNN, RNN/LSTM, Transformer, MoE, SSMs, autoencoders, GNNs, diffusion LMs), Pretraining (data, tokens, pretraining, scaling laws, synthetic data)"),
 ("2. Shaping behaviour", "Post-training region: post-training, fine-tuning, LoRA, RLHF, RLAIF/Constitutional AI, DPO, RLVR, prompting, sampling (temperature), distillation, evals, benchmarks, hallucination; alignment in Safety"),
 ("3. AI engineering / production", "Engineering region: inference, serving (batching, speculative decoding), KV cache, quantisation, model APIs (latency/cost/pricing), cloud deployment, context window, context engineering, RAG, vector DBs, observability, guardrails, MLOps, chat assistants"),
 ("4. Agentic layer", "Agents region: agents, tool use / function calling, harness, MCP, memory, planning, multi-agent (A2A), computer use, coding agents, sandboxes, agent skills, frameworks, research agents"),
 ("5. Perception & generation", "Perception (vision, detection, ViT, OCR, video, 3D, speech, voice, multimodal, NLP, translation, faces) and Generation (GANs, diffusion, image, video, 3D, music, world models)"),
 ("6. Reasoning & RL", "Reasoning region: RL, deep RL, reasoning models, chain of thought, test-time compute, MCTS, game playing, reward models (RLVR sits in Shaping)"),
 ("7. Robotics & embodied", "Robotics region: basics, manipulation, locomotion, humanoids, autonomous vehicles, SLAM, imitation learning, sim-to-real, VLAs"),
 ("8. Safety, security, fairness, privacy, governance", "Safety region: alignment, interpretability, control, frontier safety evals, security, fairness, privacy, governance, copyright, deepfakes, society, human-AI interaction, AGI risk"),
 ("9. Infrastructure", "Infrastructure region: GPUs, TPUs/accelerators, chip supply chain, data centres, energy, networking, distributed training, frameworks, kernels, model hubs, open-weight models, local AI"),
 ("10. Applied AI", "Applied region: proteins, drugs, materials, maths, weather, science, medical imaging, clinical AI, code, education, finance, law, creative work, recommenders, enterprise, cybersecurity, AI search"),
 ("11. Classical / symbolic & history", "Classical region: history & philosophy, search, logic & KR, expert systems, planning, solvers, theorem proving, evolutionary computation, game theory; classic ML (SVMs, trees) in Foundations"),
]
A("| Requirement | Where it lives |")
A("|---|---|")
for a, b in cov: A(f"| {a} | {b} |")
A("")

A("## Term index: where every sub-term lives\n")
A("Alphabetical list of sub-terms and the topic card they appear on. Use it to check that a word has a home before adding a new icon.\n")
idx = collections.defaultdict(set)
for t in topics:
    for s in t["subTerms"]: idx[s].add(t["name"])
    idx[t["name"]].add("(own icon)")
for k in sorted(idx, key=lambda x: x.lower()):
    A(f"- **{k}**: {', '.join(sorted(idx[k]))}")
A("")

A("## Notes, judgement calls and things not verified\n")
A("- **RLVR** is placed in *Post-training* (the user listed it under shaping) but links strongly to *Reasoning models*; it could sit on the shared edge.")
A("- **Context window** is placed in *Engineering* (next to context engineering and KV cache) rather than Pretraining, because that is where practitioners meet it.")
A("- **Chat assistants** sits in *Engineering* as the product end of the pipeline; **AI search** and **enterprise AI** sit in *Applied*.")
A("- **Classic NLP** shares the *Perception & Language Understanding* tile with vision and speech; LLMs live in *Pretraining*. If the map wants a standalone Language tile, move `nlp`, `machine-translation` and `large-language-model` together.")
A("- Small terms folded into parents rather than given icons: bandits (in RL), time series (in classic ML), human-robot interaction (in robotics basics), neurosymbolic AI (in logic), red teaming (in security and frontier safety), speculative decoding (in serving), cloud GPU providers (in data centres).")
A("- `yearBorn` values for broad fields (e.g. probability, robotics, NLP) are conventional anchors, not precise origins.")
A("- Current-events details were checked this session: State of AI 2026 themes (agents, robotics 'GPT-2 moment', AI drug discovery in Phase 3, agents attacking real systems), EU AI Act status after the Digital Omnibus (high-risk rules moved to 2 Dec 2027 / 2 Aug 2028; GPAI enforcement from 2 Aug 2026), Agent Skills as an open standard, Genie 3, Gemini Robotics VLA, vLLM features. Not re-verified this session: specific model names in sub-terms (e.g. GB300, gpt-oss) and the claim that hundreds of FDA-cleared AI devices exist (the FDA list page is cited but was not scraped).")
A("- MCP/A2A governance: secondary sources (Ars Technica, Dec 2025) report MCP moved to the Linux Foundation's Agentic AI Foundation and A2A to the Linux Foundation; the primary announcement pages were not opened.\n")

A("## Sources\n")
for u, n in sorted(src_num.items(), key=lambda x: x[1]):
    A(f"{n}. {u}")
A("\nAdditional context sources consulted: Latent Space, The 2025 AI Engineer Reading List (sections: frontier LLMs, benchmarks & evals, prompting/ICL/CoT, RAG, agents, code generation, vision, voice, image/video diffusion, fine-tuning): https://latent.space/p/2025-papers/ ; "
  "Ars Technica on the Agentic AI Foundation: https://arstechnica.com/ai/2025/12/big-tech-joins-forces-with-linux-foundation-to-standardize-ai-agents/ ; "
  "EU AI Act timeline after the omnibus: https://www.winstontaylor.com/insights/ai-act-rules-on-high-risk-ai-delayed-as-ai-digital-omnibus-agreed ; plus all sources in 01 and 02.")
with open(os.path.join(ROOT, "06-topic-atlas.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(L) + "\n")
print("regions", len(regions), "topics", len(topics), "subterms", sum(len(t['subTerms']) for t in topics),
      "connections", sum(len(t['connections']) for t in topics), "hot", sum(t['hot'] for t in topics))
print(collections.Counter(t["region"] for t in topics))
