# 03 — Draft structure for the Map of AI

Built from [00](00-reference-map-design.md) (what makes the reference maps work), [01](01-landscape-and-research-areas.md) (existing maps, how researchers group the field, what's hot) and [02](02-roles-and-evolution.md) (jobs, how AI evolved). This is a draft to argue with, not a decision.

## The gap we fill

Nobody has drawn an illustrated, story-led map of the whole of AI. Domain of Science has no AI map; his 2017 Computer Science map gives AI one small corner and predates LLMs. Everything else covers one slice: company logo grids (MAD, CB Insights, a16z), career checklists (roadmap.sh), text outlines (Wikipedia), single diagrams (LLM family tree, Neural Network Zoo) or data reports (AI Index, State of AI, Epoch). See 01 §A.

**Our one-line pitch:** *a map of the ideas, the people and the machinery of AI, where every topic is a picture you can understand at a glance.*

## Update, 2026-11-30: revised by the user (this overrides the sections below)

**Draw things literally, not as metaphors.** No "data mines", "origins village", "Mountains of Thought" or "Old Kingdom". If the topic is infrastructure, draw servers, GPUs and data centres. Every icon shows the real thing, or the thing it is used for, the way the reference maps draw a car for "fuels". Regions get plain names (Infrastructure, Learning, Vision, Language…).

**The product has two parts:**
1. **The Map:** the illustrated overview of the whole field. Its world layout is still to be decided.
2. **The Timeline of inflection points:** only the events that changed the course of AI, not every milestone. For example: backprop popularised (1986), AlexNet (2012), AlphaGo (2016), "Attention Is All You Need" (2017), AlphaFold 2 cracking protein folding (2020), ChatGPT (2022), reasoning models (2024). The "idea waited for compute/data" stories become the explanation inside each inflection point. This replaces the railway layer.

A mind map connecting the topics is **not** in scope; it might be explored much later.

**Line style (user feedback on style tests #1–2):** lines are **not** wavy. Every line has **rounded ends and rounded joins**, so it never looks like a thin rectangle and never makes a sharp "L" corner. Boxes have rounded corners, circles are perfect circles, nothing jitters and nothing drifts apart. The Figma-generated icons (graphics card, server racks) are the benchmark for detail and finish. Known Figma weakness: hands on people look bad, so prompts should keep hands simple or out of view.

---

## Recommended layout: a world, not a poster grid (superseded by the update above)

The research lines up best with the **landscape** style of the Map of Engineering: each region sits where it acts on the world, and the jobs and the evolution story fit in naturally instead of being bolted on.

```
            ☁  FRONTIER SKY: AGI debates · AI doing AI research · what's next
   ┌──────────────────────────────────────────────────────────────────────────┐
   │  MOUNTAINS OF THOUGHT            WATCHTOWERS & WALLS                         │
   │  reasoning · RL · planning        alignment · interpretability · evals          │
   │  agents · multi-agent           security · fairness · policy capital          │
   │                                                                              │
   │  FRONTIER LANDS (robots)   ║   CITY OF WORDS        WORKSHOP OF CREATION      │
   │  manipulation · self-       ║   LLMs · translation   diffusion · GANs ·        │
   │  driving · world models     ║   RAG · dialogue       text-to-image/video       │
   │                            ║                                                 │
   │  VALLEY OF THE SENSES      ║ THE API RIVER ════════════════════════════      │
   │  vision · speech · 3D ·    ║   model-builders upstream │ product-builders      │
   │  multimodal                ║                            │ downstream            │
   │                                                                              │
   │  THE ENGINE ROOM (learning paradigms & architectures, centre of the map)      │
   │  supervised · self-supervised · CNN · RNN · Transformer · MoE · graphs        │
   │                                                                              │
   │  OLD KINGDOM (symbolic AI)  ❄ winter ruins      APPLICATIONS COAST & HARBOUR  │
   │  search · logic · expert systems · planning     health · science · code ·    │
   │                                                 climate · education · games │
   │  ORIGINS (bottom-left): 1943 neuron · Turing · Dartmouth · perceptron        │
   ├──────────────────────────────────────────────────────────────────────────┤
   │  BEDROCK, UNDERGROUND: maths & theory roots · data mines · GPU power plants   │
   │  · data centres · chips · frameworks                                           │
   └──────────────────────────────────────────────────────────────────────────┘
```

Why this order: you read it the way AI was built. The roots (maths, data, compute) are underground. Origins and the Old Kingdom sit bottom-left, where the story starts. The Engine Room in the middle powers everything. The senses, language and creation regions grow out of it. Reasoning and agents climb the mountains. Safety watches over the frontier. Products and applications line the coast, where AI meets ordinary life.

## Regions and roughly how many topics each holds

Region sizes follow arXiv's 2025 paper volume: vision, learning and language get the most space (01 §B). Target: **~100 topics** in total, which matches the density of the reference maps.

| Region | Map metaphor | ~Topics | Example icons |
|---|---|---|---|
| Bedrock: maths & theory | roots and rock layers | 8 | dice (probability), matrix tiles (linear algebra), a ball rolling downhill (optimisation) |
| Bedrock: data & compute | mines and power plants | 8 | GPU chip, data-centre building, cable bundles, ImageNet photo crate |
| Origins | a small old village | 6 | 1943 neuron sketch, Turing's teacup and typewriter, Dartmouth hall |
| Old Kingdom (symbolic AI) | a snowy castle, partly in ruins | 8 | chess knight (search), rule book (expert systems), maze (A*) |
| Engine Room (learning) | a factory, the centre of the map | 14 | conveyor of labelled boxes (supervised), Transformer as a switchboard |
| Valley of the Senses | eyes, ears and cameras | 10 | eye with bounding box, sound wave, 3D point-cloud bunny |
| City of Words | a library city | 10 | giant book tower (LLM), translator's two speech bubbles, search lamp (RAG) |
| Workshop of Creation | artist's studio | 8 | noise-to-picture easel (diffusion), counterfeiter and detective (GAN) |
| Mountains of Thought | peaks and paths | 10 | dog with treat (RL), thinking bubble with steps (reasoning), robot with toolbelt (agents) |
| Frontier Lands (robots) | an outpost | 7 | robot arm, self-driving car, humanoid learning from a video |
| Watchtowers & Walls | castle wall around the frontier | 10 | magnifying glass on a neuron (interpretability), leash (alignment), scales (fairness) |
| Applications Coast | harbour towns | 10 | protein ribbon, X-ray, code window, weather globe |
| Frontier Sky | clouds and question marks | 3 | AGI debate balloons, AI-builds-AI loop |

Full sub-topic lists: 01 §B7 (regions) and 01 §C (what's hot).

## The three layers you can switch on

### 1. Jobs: people standing where they work (02 Part A)
The **API river** (from swyx's "Rise of the AI Engineer") splits the map:
- **Upstream highlands, model builders:** research scientists, research engineers and safety researchers at the frontier labs. Infrastructure engineers run the power plants underneath. Annotation "farms" feed them.
- **Middle plains, classic ML towns** (older than LLMs): ML engineers, applied scientists, data scientists, data engineers and MLOps.
- **Downstream coast, product builders:** AI engineers in the biggest, fastest-growing city, plus AI product managers, forward-deployed engineers and solutions architects.
- **Prompt-engineer ghost town:** abandoned buildings with a sign "moved to context engineering".
- **Policy capital:** stands apart, with roads to everyone.
- **Bridges** over the river: people cross both ways.

Clicking a figure opens a card: what they do all day, core skills, what they produce, typical background, how the role differs from its neighbours, and job-market data.

### 2. Evolution: the AI railway (02 Part B)
Not a timeline but a **rail network**: a flowchart drawn as train lines across the map.
- **Three lines feed the network:** the **Compute line** (from the power plants), the **Data line** (from the mines) and the **Ideas line** (from Origins).
- **Stations** are the ~29 nodes (1943 neuron → … → reasoning models → agents).
- **Junctions** are where lines meet, and that's when breakthroughs happen: AlexNet 2012, Transformers plus scale 2017–20, ChatGPT 2022.
- **Waiting platforms**, your CNN insight: ideas sit on a platform with a date until the compute and data trains arrive (LeCun 1989 → AlexNet 2012; diffusion 2015 → 2020/22; mixture of experts 1991 → 2017; human feedback 2017 → 2022).
- **Snow-covered dead ends** are the AI winters: Perceptrons 1969, Lighthill 1973, the expert-system crash ~1987.
- **The punchline animation:** the waiting time shrinks from decades to years to months.

### 3. Hot right now (01 §C)
Topics glow by current activity: reasoning models and RL on checkable answers, agents and the tools around them, AI doing AI research, diffusion language models, interpretability, robot foundation models, AI for science, open-weight models, benchmarks that fill up within months. Kept in a separate data file so it can be updated every few months without redrawing the map.

## How the website works (first thoughts)

- **Zoomed out:** the whole illustrated poster, like the references.
- **Zoom in or click a region:** topics get bigger and labels sharper.
- **Click a topic:** a side card with a plain-English explanation, a tiny diagram, "came from / led to" links (from the railway data), the jobs that work on it, and 2–3 sources.
- **Layer toggles:** Topics / Jobs / Railway / Hot.
- **Shareable:** every topic has its own URL; there's a downloadable poster.

## Decisions made (2026-11-30)

- **Layout:** landscape world, as drawn above.
- **Illustrations:** hybrid. AI-generated concept art per region in one locked style, turned into clean, consistent SVG icons.
- **Audience:** curious learners. Plain English first, with depth and sources one click away.
- **v1 scope:** the illustrated base map with clickable topic cards, plus the evolution railway. The jobs and hot layers come next.

Still open: the tech stack, and the website's design and interaction details.

## The original questions

1. **Layout:** this landscape, left-to-right (closer to Maths/Chemistry), or radial?
2. **Illustration method** (the biggest quality risk):
   - hand-built SVG icons in one strict style (consistent, editable, animatable; slow; quality depends on the drawing);
   - AI-generated illustrations with a locked style (fast and rich, but keeping ~100 icons consistent is hard, and they're hard to edit later);
   - a hybrid: AI-generated concept art, redrawn or vectorised into SVG;
   - commissioning an illustrator for the hero art.
3. **Audience:** curious beginners, students choosing a career, or practitioners? This sets how technical the cards are.
4. **Scope of v1:** the whole map with all layers, or the base map first and then the layers?
5. **Tech:** a single zoomable SVG/canvas page, or a framework site (e.g. Next.js) with topic pages for SEO?

## Facts to verify before they go on the map

- Historical figures in 02 Part B (AlexNet error rates, the ~70× GPU speed-up, ImageNet size): the agent marked these as taken from standard references and not re-opened.
- ACM's machine-learning sub-branches, and the labels in the AI corner of the Computer Science map (01, marked [unverified]).
- NeurIPS 2026 best papers (11–12 Dec 2026), for the Hot layer.

## Coverage requirements for the full map (user, 2026-11-30)

The final map must cover **the whole of AI, end to end**, including how a model goes from research to a working product. Beyond the topic regions (vision, language, generative, infrastructure…), it must clearly show these stages and the jobs in each:

1. **Core research: creating the model.** Architectures, pretraining, data, scaling, theory.
2. **Shaping the model's behaviour.** Post-training, fine-tuning, RLHF, alignment, prompting, evals: turning a raw model into something like a chatbot.
3. **AI engineering: putting it into production.** Inference, serving, cloud deployment, APIs, latency/cost, RAG, context engineering, monitoring.
4. **The agentic layer.** Agents, tool use, the harness around a model, MCP, memory, multi-agent systems, computer use, coding agents.
5. **Applied AI.** Where all of it is used (health, science, code, education…).

**Every AI term should have a home on the map**, including practitioner vocabulary like *inference*, *harness*, *tokens*, *context window*, *fine-tuning* and *evals*. Nothing important should be missing.

**Clustering rule:** related topics sit next to each other, and topics that connect to a neighbouring region sit near that region's edge.

**Map shape (decided):** rounded-rectangle region tiles on the endless blue grid, diagonal view, region names on each tile's top corner. Not organic blobs.
