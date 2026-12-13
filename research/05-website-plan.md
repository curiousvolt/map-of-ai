# 05 — Website plan (draft, for discussion)

Builds on 03 (structure: **two parts, the Map and the Timeline of inflection points**) and 04 (icon style). Audience: curious learners, plain English first.

## 1. Pages

| URL | What it is |
|---|---|
| `/` | **The Map**: the full illustrated map, explorable. This is the home page, and the first thing people see is the poster. |
| `/timeline` | **The Timeline**: the ~12–15 inflection points that changed AI's course, told as a story. |
| `/topic/<name>` | One page per topic (e.g. `/topic/transformers`). It opens as a side card over the map, but also exists as its own URL for sharing and search engines. |
| `/moment/<name>` | One page per inflection point (e.g. `/moment/attention-is-all-you-need`). |
| `/about` | Sources, method, credits, how it's kept up to date. |

## 2. The Map experience

**Zoomed out:** the whole poster fits the screen, like the reference maps. Region titles and icons are visible; topic labels appear as you zoom in.

**Moving around:** scroll or pinch to zoom, drag to pan, plus a small "fit to screen" button. Clicking a region title zooms smoothly into that region.

**Clicking a topic** opens a card (a side panel on desktop, a bottom sheet on phones):
- the icon, big
- the name and a one-line "what it is"
- **plain-English explanation** (~80–120 words)
- **"In real life"**: where you meet it today (e.g. "Face ID unlocking your phone" for CNNs)
- **"How it works"**: one small diagram or a 3-step mini sequence
- **Born in / took off in**: the year it appeared, and the inflection point that made it take off, linked to the Timeline
- **Related topics**: 3–5 links that move the map to them
- **Who works on this**: the job roles that do this work (keeps the jobs research useful without a separate layer)
- **Go deeper**: 2–3 good sources (the original paper plus one friendly explainer)

**Search:** a box that finds any topic ("transformer", "self-driving") and flies the map to it.

**Accessibility:** every topic is also reachable through a plain list view (keyboard and screen-reader friendly), and every icon has alt text.

## 3. The Timeline experience

~12–15 inflection points, each its own "chapter". Draft list, to be checked and agreed:

1. 1943–1958: the artificial neuron and the perceptron (the idea is born)
2. 1986: backpropagation popularised (networks can learn)
3. 1989–1998: CNNs read handwriting, then wait for compute
4. 1997: Deep Blue beats Kasparov (search beats a world champion)
5. 2009–2012: ImageNet + GPUs → **AlexNet** (deep learning's big bang)
6. 2016: **AlphaGo** beats Lee Sedol
7. 2017: **"Attention Is All You Need"**: the Transformer
8. 2020: GPT-3 and scaling laws (bigger really is better)
9. 2020: **AlphaFold 2** solves protein structure prediction
10. 2022: diffusion models make images from text (Stable Diffusion, DALL·E 2)
11. Nov 2022: **ChatGPT** (AI goes mainstream)
12. 2024–25: reasoning models (thinking longer before answering)
13. 2025–26: agents that use tools and computers

Each chapter has:
- a big illustration (Figma-generated scene) and the date
- **Before / after:** what was impossible before, and what became possible after
- **Why then?** The "the idea was waiting for…" story: which compute, data or idea finally arrived
- **What it led to**: arrows to later chapters, and links into the Map (the topics it created)
- one key quote or number (e.g. AlexNet's 15.3% vs 26.2% error)

**Format options** (to decide, see §8): a horizontal scroll story, a vertical scroll story where the illustration stays pinned while text scrolls, or a simple vertical list of cards.

## 4. Look and feel

- **Paper background** (#FFF6E0), the palette and icon rules from 04.
- **Fonts:** a hand-lettered font for map labels, region titles and big headings (Patrick Hand / Patrick Hand SC, already tested). A clean, readable font for card and timeline text (e.g. Nunito or Inter), because long text in a hand font gets tiring.
- **UI chrome** (buttons, cards, search) in the same language: thick rounded outlines, flat colours, yellow highlights, soft corners. It should feel like part of the poster, not a generic app on top of it.
- **Motion:** gentle. Smooth zooms, cards sliding in, timeline illustrations fading in. Nothing bouncy.
- **Dark mode:** not in v1. The poster look depends on the paper colour.

## 5. Content model (what we write)

Each **topic**: id, name, region, map position, icon file, one-liner, explanation, in-real-life, how-it-works, year born, linked inflection point, related topics, job roles, sources, and a "hot right now" flag (for a later update).

Each **inflection point**: id, date, title, illustration, before, after, why-then, led-to (other moments), topics it created, key number/quote, sources.

Stored as plain content files in the repo (one file per topic and per moment), so editing a card never means touching code. Writing ~100 topic cards and ~13 chapters is the biggest single job after the icons.

## 6. Tech (recommendation)

- **Astro**: a static site generator that builds every topic and moment page as plain, fast HTML (great for sharing and search), with interactive "islands" only where needed: the map and the timeline.
- **The map:** one large SVG (the regions, with icons placed by position data), with pan/zoom from a small proven library (e.g. `panzoom` or `d3-zoom`). About 100 vector icons is light enough for SVG; no game engine needed.
- **Content:** Astro content collections (Markdown/MDX files with checked fields).
- **Hosting:** Vercel or Cloudflare Pages (free tier is enough).
- **Social sharing:** each topic and moment gets its own preview image (its icon on the paper background with the title) for links shared on X, Reddit, LinkedIn and WhatsApp.

## 7. Build order

1. **Map composition:** decide where every region and topic sits (a rough layout sketch). Still open from 03.
2. **Topic list:** lock ~100 topics, then write their cards.
3. **Icons:** a Figma brief per topic, then generate, review and fix (04).
4. **Map site:** zoom/pan, cards, search, list view.
5. **Timeline:** agree the inflection list, write the chapters, illustrate, build.
6. **Launch kit:** link previews, SEO, analytics. No downloadable poster: the map is shared by link only (see §9).

## 8. Decisions made (2026-11-30)

- **Map navigation:** free zoom & pan (drag, scroll/pinch, click a region to fly in, labels appear on zoom).
- **Timeline:** vertical scroll story with the illustration pinned while the before/after/why-then text scrolls.
- **Cards:** the full card from §2.
- **Launch:** the Map and the Timeline launch together.

Still open: the map composition (where each region and topic sits), and the final inflection-point list.

## The original questions

1. **Map navigation:** a free zoom/pan canvas, or a fixed poster where clicking a region opens a zoomed "region page"?
2. **Timeline format:** horizontal story, vertical scroll story, or a simple card list?
3. **Card depth:** the full card in §2, or a shorter v1 (one-liner + explanation + real-life example + sources)?
4. **Launch order:** Map first and Timeline second, or both together?

## 9. Sharing: link only (decided 2026-11-30)

There is **no download**: no poster PNG/PDF, and no high-resolution image file served by the site. People share the website link (or a deep link to a topic or moment), and the link preview image is a small crop, not the whole map.

To make copying the full map harder:
- The map is assembled in the browser from many separate icon files and region shapes, so there is no single "whole map" image to save.
- Right-click "save image" is disabled on the map. The full map is never available above screen resolution.
- Link-preview images show one topic or region, never the full map.

Honest limit: nothing stops a screenshot. These measures stop easy copying of a full, high-quality poster, not a determined person.

## 10. Map look: flat isometric base, floating 2D icons (decided 2026-11-30)

Compared in mini demos (`style-test/abc.html`): A flat poster, B isometric world, C 3D stage. True 3D (D) was ruled out.

**Chosen:** the map's ground is **flat** (regions are flat coloured shapes with no raised slabs or thickness), seen at an **isometric angle**. The **2D icons float above the ground**, standing upright and facing the viewer, each with a soft shadow beneath it and a gentle hover.
- Be precise when describing it: *the map is 3D (an angled flat ground); the elements are 2D (flat drawings standing up and floating)*.
- The icons stay the flat Figma style from 04 (not redrawn in isometric).
- **The angle never changes.** Zooming only scales the map in and out; it never tilts, flattens or distorts. Clean and predictable.
- **Icons respond, not the map:** pointing at an icon lifts it a little higher (its shadow shrinks), and it settles back down when you move away. Every icon is clickable and opens its card.
- Labels: hand-lettered, attached to each floating icon.

## 11. Overall website style (proposal, 2026-11-30)

**Idea: an illustrated atlas.** The map is the whole screen and the UI stays out of its way, like a beautiful printed atlas you can touch. It should feel friendly and curious, like a museum guide, not like a tech product.

**Avoid:** the usual "AI website" look (dark neon, purple gradients, glowing brains, glowing-eyed robots) and generic startup templates.

### Look
- **Background:** warm paper (#FFF6E0) around the map; the map regions use the pastel region colours.
- **Ink:** #1d1d1b for every outline and all text.
- **Accent:** yellow (#FFD23F) for primary buttons, the selected item and highlights. Each region's colour returns in its topic cards.
- **Fonts:**
  - *Hand-lettered* (Patrick Hand SC) for region names, icon labels, page titles and timeline years.
  - *Rounded and readable* (Nunito) for all longer text in cards and the timeline. Its round letters match the rounded lines.
- **Buttons, cards, search box:** *superseded by the glass update below.*

### Update (user decision): translucent glass interface over the map
The map stays fixed underneath; every piece of interface floats above it as **frosted, translucent glass** (Apple-style), so the illustrated map shows softly through. Polished and modern.
- **What is glass:** the top bar, search, Map | Timeline switch, zoom buttons, region legend, the topic card and the timeline's text panels.
- **The recipe:** a strong background blur (about 20–24px) with extra colour saturation, a white tint at roughly 55–65% (75–85% behind long text so it stays easy to read), a thin bright inner edge highlight, a soft wide shadow, and large rounded corners (pills for buttons, about 20px for panels).
- **Type in the interface:** a clean modern sans-serif (Inter, or the device's own system font such as SF Pro on Apple devices). The hand-lettered font stays **on the map only** (region names, icon labels) and for timeline years, so the illustration keeps its personality while the interface feels sleek.
- **Accent:** yellow for the selected state and primary action; the topic card gets a faint tint of its region's colour.
- **Fallback:** browsers that can't blur get a nearly solid white panel instead, so text is always readable.
- **Motion:** panels fade and slide in over a quarter of a second; glass buttons brighten slightly on hover and press.

### Layout (desktop)
```
┌──────────────────────────────────────────────────────────────┐
│ MAP OF AI          [ Map | Timeline ]               🔍 search │
│                                                              │
│              (the isometric map fills the screen)            │
│         floating icons · hand-lettered labels                │
│                                               ┌────────────┐ │
│                                               │ topic card │ │
│ [region legend]                    [+ − ⌖]    │ slides in  │ │
└───────────────────────────────────────────────┴────────────┴─┘
```
- **Top bar:** small wordmark on the left, a two-tab switch "Map | Timeline" in the middle, search on the right.
- **Bottom corners:** a region legend (click to fly there) and zoom buttons (+, −, fit).
- **First visit:** no marketing homepage. The map appears straight away, with one small speech bubble: "A map of AI. Point at anything." It disappears on first click.

### Topic card
Slides in from the right (a bottom sheet on phones) as a glass panel with a faint tint of the region's colour. The icon floats at the top, larger. Sections have small hand-lettered headings: What it is · In real life · How it works · Born / took off · Related · Who works on this · Go deeper.

### Timeline page
Vertical scroll story on the same paper background. One hand-drawn line runs down the page connecting the inflection points; each year sits in a yellow bubble on the line. Each chapter pins its big illustration on one side while the text scrolls on the other: **Before → After → Why then? → What it led to**. "See on the map" links fly back to the right spot on the map.

### Motion
- Icons bob very slightly (barely noticeable) so the map feels alive.
- Pointing at an icon lifts it higher and shrinks its shadow; clicking it centres the map on it and slides the card in.
- Smooth, short transitions (about a quarter to half a second), easing out, with no bouncing.
- People who turn on "reduce motion" get no bobbing and instant transitions.

### Phones
The map fills the screen; one finger pans and pinching zooms. Cards open as a bottom sheet. Map | Timeline becomes a bottom tab bar.

## 12. Mockup v2 decisions (2026-11-30, `style-test/glass.html`)

**Interface geometry: pills.** Every control is a pill: the floating top bar, the Map | Timeline switch, search, the bottom bar (region list + zoom). Panels (the topic card) use one shared large radius (28px), and everything inside them is a pill. One consistent shape family across the site.

**Icons never distort.** Icons are no longer inside the tilted map. The ground is drawn flat at the isometric angle, and each icon is placed on top of it in a separate flat layer, at the exact point where its spot on the ground lands on screen. Zooming moves icons and scales them evenly (slightly less than the ground, so they stay readable), so their shape never stretches. Zoom keeps the point under the cursor fixed.

**Smooth, stable hover.** Each icon has an invisible hover area that doesn't move; only the drawing inside lifts (and its shadow shrinks), so pointing at an icon can't make it jitter. Lift and bob use smooth hardware-accelerated movement only, and the bob is a tiny 4px drift. People who prefer reduced motion get no bob.

**How regions connect (three levels):**
1. **One landmass.** Regions are neighbours on a single continent, as on the reference maps, not separate islands. Region titles sit on the continent's outer edge, so they never cover icons.
2. **Bridges between regions**, each labelled with the real relationship: Infrastructure → "powers" Language and Generative; Vision ↔ Language "text + images" (multimodal); Vision ↔ Generative "images". In the full map, every bridge is a real, literal link (e.g. compute, data, a shared technique).
3. **Topic links on hover or click:** *superseded by §13.*

## 13. Mockup v3 decisions (2026-11-30)

- **Everything scales with zoom.** Icons, region titles and bridge labels shrink as you zoom out and grow as you zoom in, so nothing crowds together. Proportions stay fixed, and titles never drop below a readable minimum.
- **Focus effect, not flying arcs.** Pointing at a topic lifts it highest; the topics connected to it lift a little; everything else shrinks back and fades. You see at a glance what belongs together. The focus clears a moment after the pointer leaves, so moving between icons doesn't flicker. Clicking a topic keeps its focus while the card is open.
- **Connections drawn on the map itself.** Each link is a dotted line lying flat on the ground, like a route on a map, from the focused topic to each connected one. A small dark pill on the line names the relationship ("trained on", "extended to", "learned from photos"). The card lists the same links as "trained on · GPUs".
- **Content implication:** every topic needs its connections written as *relationship + topic* (e.g. Diffusion → "trained on" → GPUs), not just a list of related topics.

## 14. Mockup v4 decisions (2026-11-30)

- **Focus hides, not fades.** Pointing at a topic shows only that topic and its connections; every other icon disappears (and comes back when the pointer leaves). Bridge labels hide during focus too.
- **Labels:** each topic's **name sits above its icon**. When a topic is connected to the focused one, **the relationship appears below its icon** in a small dark pill (e.g. hover GPUs → under Data centres: "packed into"; under LLMs: "trains"). No labels floating in the middle of lines.
- **Organic landmass.** Regions are smooth, blobby shapes (not squares) that merge into one continent with a single outer coastline, soft white inner borders, and bridges where regions meet.
- **Region size = research activity** (recommended, see below). Area is proportional to the number of research papers per year, so the eye reads "where the work is" correctly.

### Which number should size the regions?

| Measure | Good | Problem |
|---|---|---|
| **Research papers per year** ✅ | Matches the map's purpose (what people research); public, free data (arXiv, OpenAlex); comparable across all regions, including ones with no companies (theory, safety) | Paper counts ≠ real-world impact; needs a careful topic-to-paper mapping |
| Market capitalisation | Shows where money sits | Belongs to companies, not ideas (NVIDIA's value is not "infrastructure research"); swings daily; most regions can't be measured |
| Revenue | Shows commercial maturity | Mostly private and not split by area; impossible to assign to theory, safety, robotics research |
| Funding / investment | Shows where bets are going | Reflects hype cycles; uneven data; again about companies |
| Job postings | Ties to the jobs research | Changes fast; data spread across paid sources |

**Recommendation:** size by **research papers per year (last 12 months)**, from arXiv / OpenAlex, mapped to our regions with a documented keyword/category method, refreshed once a year. Show the number in each region's card and on the About page. Money (investment) or jobs could be an optional second "view" later, not the default.

**Demo caveat:** in the mockup only Vision (cs.CV, 27.7k) and Language (cs.CL, 16.9k) use real arXiv 2025 counts; Generative and Infrastructure have no single arXiv category, so their sizes are placeholders until the mapping exists.

## 15. Mockup v5 decisions (2026-11-30)

- **Puzzle-piece regions, designed by hand.** One designed coastline, cut by a few designed border curves. Neighbouring regions share the *same* border, so they snap together exactly with no gaps or random wobble, in the spirit of the Domain of Science maps. In the full map every coastline point and border curve is placed deliberately.
- **Infrastructure along the bottom.** It's a band running under every other region (the foundation they all stand on), with its title at the bottom. That makes "infrastructure powers everything" visible, so no bridges are needed.
- **No bridges or dotted connectors between regions.** Shared borders show which regions touch; topic connections show on hover.
- **Region titles sit inside their regions** (yellow pills), not floating outside the coastline. This works on small screens too.
- **Ground view:** the poster is laid flat and tilted away from you (foreshortened), with a visible edge of thickness along the bottom and a soft shadow, so it reads as a 3D slab. This replaces the 45° diagonal view, so the map can be composed like a normal poster (top, bottom, left, right).
- **Overlapping icons:** icons lower on screen are drawn in front; each hit area is tight (drawing + name only); a short hover delay stops flicker when sweeping across icons; hidden icons can't catch the pointer.
- **Phones:** instead of shrinking the whole map, phones open zoomed in on one area (Language) at a readable size; you pan or pinch from there, and ⌖ shows the whole map. Pinch-to-zoom works.
- **Icon size follows the map's real scale** (not the screen's fit), so a small screen never shows full-size icons crammed onto a tiny map.
- **Metric name:** "Research papers" (shown as "size = research papers").
- **Real counts still pending.** arXiv's search service returned server errors, and OpenAlex now rate-limits anonymous searches. A free OpenAlex API key (the user creates the account) will unlock consistent counts for every region. Until then, Generative and Infrastructure sizes are placeholders.

## 16. Mockup v6: the map's shape (2026-11-30)

- **Back to the diagonal (isometric) view**, which the user found more interesting.
- **An island world instead of a slab.** One continent with a designed coastline (bays and headlands, not a square), small islets around it, ripple rings along every coast, and a solid edge plus shadow under each landmass so it reads like a diorama.
- **Endless sea.** The water fills the whole screen with a faint grid that keeps going as you pan, so the world feels infinite rather than a piece on a table. The islets can later hold frontier topics (e.g. AGI debates, AI for science outposts).
- **Puzzle-piece regions kept**, with shared borders; Infrastructure is the band along the bottom coast.
- **Region areas now follow real 2025 research papers** (below).

### Research papers per region (2025)

Source: OpenAlex API, works published in 2025, keyword match in **title and abstract** (full-text matching inflated the counts several times over, so it was not used). Retrieved 2026-11-30.

| Region | Papers (2025) | Keywords (any of) |
|---|---|---|
| Language | 126,425 | "language model", "natural language processing", "machine translation", "question answering" |
| Vision | 64,224 | "computer vision", "image classification", "object detection", "image segmentation", "visual recognition" |
| Generative | 27,615 | "diffusion model", "generative adversarial", "text-to-image", "image generation", "video generation" |
| Infrastructure | 7,882 | ("GPU" / "accelerator" / "distributed training" / "model serving" / "data center") AND ("deep learning" / "neural network" / "language model") |

Caveats: keyword matching is a first pass. "Language model" appears in papers from every field that *use* LLMs, which inflates Language; Infrastructure work is often published at systems venues with other wording, which deflates it. The full build needs a documented, tested query per region (ideally using OpenAlex topics plus keywords) and a yearly refresh. The OpenAlex API key belongs to the user and is not stored in the repo.

## 17. Mockup v7 and Timeline v1 (2026-11-30)

**Map (v7):** back to rounded-rectangle region tiles on the endless blue grid (diagonal view), each with a thickness edge and shadow. Region names sit on each tile's top corner. Related topics are clustered together, near the neighbouring region they link to (e.g. Multimodal sits on Language's edge next to Vision). The blob/island experiments (v4–v6) are dropped.

**Timeline v1 (`style-test/timeline.html`):**
- Same glass top bar; the Map | Timeline switch links the two pages.
- Intro: "The moments that changed AI", plus the theme "Ideas waited decades… then years… now months".
- Desktop: the illustration and year stay **pinned on the left** while chapters scroll on the right, along a dashed line with a year dot per chapter (the active one turns yellow). Phones: the illustration pins at the top and the text scrolls beneath.
- Each chapter: **Before / After** cards, a **"⏳ waited" badge** where an idea waited for compute or data (e.g. "Idea 1989 → breakthrough 2012 · 23 years"), **Why then?**, "↗ … on the map" links, and a source line.
- Draft list (9): 1958 perceptron · 1986 backpropagation · 2012 AlexNet · 2016 AlphaGo · 2017 Transformer · 2020 AlphaFold 2 · 2022 ChatGPT · 2024 reasoning models · 2025 agents. Facts follow research/02; still to spot-check before launch.

## 18. Map v7.1 and Timeline v2 (2026-11-30)

**Map:** tiles are single flat rounded rectangles: no thickness edge, shadow or ripple ring (the user found the 3D layering annoying). Portrait tablets open at a readable zoom centred on the map instead of a tiny fitted view.

**Timeline v2:** expanded from 9 to **25 turning points in 5 eras**, with a sticky era jump-bar that highlights the current era:
- *Beginnings:* 1943 artificial neuron · 1950 Turing's "Can machines think?" · 1956 Dartmouth names the field · 1958 perceptron
- *Winters and quiet progress:* 1973 first AI winter (setbacks are turning points too) · 1986 backprop · 1989 LeCun reads handwriting · 1997 Deep Blue
- *The deep learning boom:* 2009 ImageNet · 2012 AlexNet · 2014 GANs · 2016 AlphaGo (Move 37)
- *The transformer era:* 2017 Transformer · 2019 GPT-2 "too dangerous to release" · 2020 GPT-3 and scaling laws · 2020 AlphaFold 2 · 2022 text-to-image · 2022 ChatGPT
- *The frontier:* 2023 GPT-4 passes exams · 2023 open-weights wave (LLaMA) · 2024 AI Nobel Prizes · 2024 reasoning models · 2025 DeepSeek-R1 · 2025 agents and MCP · 2026 "the harness matters" and the inference era (from YC Paper Club)

Sources consulted for the list: YC Paper Club sessions (inference, harness, AI for biology, safety), Latent Space's 2025 AI Engineer Reading List, and research/02. Every fact still needs a spot-check against its original source before launch.

**Card overlap fix:** on tablets and phones the pinned illustration panel used to cover the top of the next card. Below 900px there's now no pinned panel; each card carries its own small illustration and year. Checked by measuring every card at 1280×800, 768×1024 and 375×812: no overlaps and no sideways scrolling. Before/After sit side by side down to 600px, then stack.

## 19. Map v7.2: tiles sized by research papers, straight links (2026-11-30)

- **Tile area ∝ 2025 research papers** (OpenAlex counts in §16), so each side = K × √papers: Language 560, Vision 399, Generative 262, Infrastructure 140 (map units). The counts are a first pass; the user will verify content and numbers later.
- **Mosaic packing:** Language is the big tile on one side; Vision sits beside it; Generative and Infrastructure are tucked under Vision, with a constant 30-unit gap. In the full map, a treemap-style packing will do this automatically for all regions.
- **Titles** sit just above each tile's top corner; a tile too small to hold its title (Infrastructure) gets it underneath instead.
- **Links are straight, solid lines** (thin dark line with a white halo), not dotted curves.
- Content (topic text, timeline facts) is assumed correct for now; the user will verify it against sources later.

## 20. Map v8: grid cells, grounded focus, dotted straight links (2026-11-30)

- **Grid of equal cells.** Every region is a whole number of equal cells in proportion to 2025 research papers (1 cell ≈ 8k papers): Language 16 (4×4), Vision 8 (2×4), Generative 4 (2×2), Infrastructure 1. Tiles snap together with one even gutter, like a grid.
- **Compact shape:** tiles are stacked down the diagonal (staircase), so the map is about as tall as it is wide on screen instead of very wide.
- **Thin outlines that follow zoom:** outline width shrinks as you zoom out (1–2.4px), so a zoomed-out map no longer looks heavy.
- **Icons sit low** (a small 3px drift) and are a little smaller. When you point at a topic, it and its connected topics **settle down onto the ground** (no drift, firmer shadow), and the connecting lines run on the ground *behind* them. Unrelated icons hide.
- **Links are dotted straight lines.**
- Each icon stays inside its own tile's space; titles sit inside each tile's top corner (the one-cell Infrastructure tile has its title underneath).

## 21. Map v8.1: names painted on the floor, tucked-in links (2026-11-30)

- **Region names are painted on the tiles.** They're drawn in the ground layer, so they take the same angle as the floor and read like writing on each section (yellow pill + hand-lettered name), not floating labels. They sit inside each section's top corner and dim while a topic is focused.
- **The one-cell Infrastructure tile** is too small for its name, so the name is painted on the open ground right beside it (never on a neighbouring section).
- **Link lines stop short of each icon** (about 30px on screen at any zoom), so they tuck in behind the drawings instead of poking out from the icon's centre point and crossing it. Lines are recomputed while zooming.

## 22. Map v8.2: names inside every block, sized by share (2026-11-30)

- **Every name stays inside its own block.** Font size follows the block's share of research papers (∝ √cells, i.e. the block's side): Language largest, then Vision, Generative, Infrastructure. If a name is still too wide, it shrinks further to fit.
- **One-cell blocks** (Infrastructure) carry their name along the block's bottom edge, and their icons stand above it, so the drawings never cover the name.
- **Pill:** the dark outline is removed; names sit on a soft, borderless yellow pill painted on the floor. Claude's view: the outlined pill read as a sticker stuck on top of the tile and clashed with the tile outline; the borderless version reads as part of the floor. An even quieter alternative is no pill at all, with the name in a darker shade of the tile's colour, like printed map lettering.

## 23. Section names: plain lettering (decided 2026-11-30)

No pill. Each section's name is painted directly on its block in a darker shade of that block's colour (Language #9A7410, Vision #2F7A69, Generative #A3416B, Infrastructure #4E5D6C), hand-lettered, slightly thickened for legibility, sized by the block's share (§22). It reads like printed map lettering on the floor.

## 24. Even dotted links (2026-11-30)

Links used to be drawn on the tilted floor layer, so the floor's tilt stretched the dot spacing differently by direction, and each line's dots started at a different point. Now links are drawn in a flat screen layer above the floor and below the icons: dots are perfectly round, the same size and the same spacing in every direction. Each line gets a whole number of gaps, so it always starts and ends exactly on a dot. Dot size and spacing scale gently with zoom, and lines stop short of each icon so they tuck in behind the drawings.

## 25. The real site, first build (2026-11-30)

**Project:** `web/` (Astro). Run locally with `npm --prefix web run dev` (or the "web" entry in `.claude/launch.json`); build with `npm --prefix web run build`.

**Pages:** `/` the map · `/timeline` the 25 turning points · `/topic/<id>` one static page per topic (160), so every topic has a shareable, search-friendly URL. The last build produced 162 pages with no errors.

**Map engine (`web/src/scripts/map.ts`)** is the v8 mockup made data-driven, plus:
- search in the top bar (arrow keys + Enter fly to the topic and open its card)
- clicking a region in the bottom bar flies to it
- deep links: `/#t=<topic-id>` opens a topic; `/?q=<name>` searches (used by the timeline's "on the map" links)
- topic names hide when zoomed far out and appear as you zoom in; Escape closes the card; reduced-motion respected
- the card shows key terms, who works on it, tools people use and startups here (whatever the data has)

**Data pipeline:** `research/scripts/build_map.py` turns the research into `web/src/data/map.json`:
- topics, sub-terms and connections from `research/data/topics.draft.json` (14 regions, 160 topics)
- region size from `research/data/region_counts.json` (2025 OpenAlex counts per region, produced by `research/scripts/region_counts.py`; the API key is read from the environment, never stored)
- size rule: cells = max(papers ÷ 8,000, topics ÷ 3), so size follows research papers but every region can hold its icons. **Infrastructure (8k papers, 12 topics) and Classical AI are bigger than papers alone would give.**
- regions are packed into the grid in story order (foundations → research → shaping → engineering → agents → perception → reasoning → robotics → safety → infrastructure → applied)
- tools (from the builders research) already attach to 40 topics; jobs and startups attach automatically once those files exist. Re-run the script after any research change.

**Icons:** placeholders until the Figma artwork; drop `public/icons/<topic-id>.svg` files and set `iconFile` to use them.

## 26. All four research parts merged (2026-11-30)

- **Topics:** research/06-topic-atlas.md, 14 regions, 160 topics, ~1,050 key terms, 483 connections.
- **Builders:** research/07-builders-stack.md, 15 stack layers, 126 tools, 17 product categories, glossary. Tools appear on 40 topic cards.
- **Jobs:** research/08-jobs.md, ~330 live postings (2026-11-30), 20 role profiles on the pipeline (create → shape → engineer → agents/products). Roles appear on 87 topic cards.
- **Startups:** research/09-startups.md, ~2,000 YC companies (W24–F26) in 15 segments, plus funding by segment. Startups appear on 67 topic cards.
- Every report lists its unverified or thin points; the user will verify content before launch.
