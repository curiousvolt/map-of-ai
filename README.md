<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/map-of-ai-banner-dark.svg">
    <img alt="Map of AI: an illustrated, explorable map of the whole AI field" src=".github/assets/map-of-ai-banner-light.svg" width="560">
  </picture>
</p>

<p align="center">
  <img alt="Astro 7" src="https://img.shields.io/badge/astro-7-ff5d01">
  <img alt="165 topics" src="https://img.shields.io/badge/topics-165-8fc7e2">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2ea44f"></a>
  <img alt="31 turning points" src="https://img.shields.io/badge/timeline-31%20turning%20points-555">
  <a href="https://map-of-ai.curiousvolt.workers.dev"><img alt="Website" src="https://img.shields.io/badge/website-map--of--ai.curiousvolt.workers.dev-FFD23F"></a>
</p>

<p align="center">
  <a href="https://map-of-ai.curiousvolt.workers.dev"><b>Website</b></a> ·
  <a href="#whats-inside"><b>What's inside</b></a> ·
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#research--data"><b>Research &amp; data</b></a> ·
  <a href="#contribute--build-on-it"><b>Contribute</b></a>
</p>

---

**Map of AI** is an open, illustrated, explorable map of the whole artificial intelligence field, written in plain
English. Pan and zoom across isometric regions, click any topic to see how it connects to the rest of the field, or
walk through the turning points that shaped AI from the first artificial neuron to modern agents.

- **165 topics across 14 regions.** Each topic has its own SVG icon, plain-English summary, key terms, hand-checked
  tools and startups, and primary source citations.
- **Built to show connections.** Hovering or selecting a topic highlights its links across the map with dotted lines,
  automatic label-spread so nearby icons stay readable, and drag-to-nudge when you want a clearer view.
- **Multiple ways to explore.** Start on the interactive isometric canvas (`/`), search and scan the full topic index
  (`/topics`), share any single topic page (`/topic/<id>`), or read the 31-chapter history (`/timeline`).
- **Open and research-backed.** Every design note, taxonomy draft, topic entry, icon brief, and citation lives in the
  repository so anyone can verify the sources, contribute updates, or build on top of it.

## What's inside

| Page | Path | What it does |
|---|---|---|
| **Interactive map** | `/` | Pan-and-zoom isometric canvas with 165 illustrated topics, sticky selection, connection lines, region jump menu, "What's hot" glow toggle, and map settings |
| **Topic list** | `/topics` | Full plain-text directory of every topic grouped by region, with instant search and "See on map" links |
| **Topic pages** | `/topic/<id>` | Dedicated, shareable page for each of the 165 topics with definitions, connections, tools, and primary sources |
| **Timeline** | `/timeline` | 31 turning points in AI history with custom illustrations, swipeable era bar, multi-source citations, and links into the map |
| **Link previews** | `/og/<id>.png` | 1200×630 Open Graph PNGs generated at build time with Satori and Resvg for the home page, timeline, and every topic |

The 165 topics are organised into 14 regions: Foundations, Classical AI, Architectures, Pretraining, Shaping,
Reasoning, Perception, Generation, Agents, Robotics, Infrastructure, Engineering, Safety, and Applied AI.

## Quick start

You need **Node.js 22+** (and **Python 3** if you want to edit the source research data and regenerate the map layout).

```sh
git clone https://github.com/curiousvolt/map-of-ai
cd map-of-ai/web
npm install
npm run dev
```

This starts the local dev server. To produce the static build in `web/dist/`:

```sh
npm run build
```

## Navigation & controls

| Input | Controls |
|---|---|
| **Mouse & trackpad** | Drag to pan (with inertia), scroll wheel or pinch to zoom toward the cursor, two-finger trackpad scroll to pan, hover to preview links, click to select, drag a focused icon to nudge it apart |
| **Touch & mobile** | Drag to pan, pinch to zoom, tap an icon to open its floating card, long-press and drag to nudge focused icons, swipe the timeline era bar sideways |
| **Keyboard** | Arrow keys to pan, `+` / `-` to zoom, `/` to search, `Esc` to clear selection, `?` to view shortcuts |

## Research & data

The site is built directly from the research files in `research/`. That folder keeps the full trail of how the map
was scoped and assembled—from initial landscape notes, role taxonomies, and icon style guides (`00-*.md` through
`10-*.md`) to the structured JSON datasets.

```
research/
  00-*.md..10-*.md      landscape notes, taxonomy, icon style guide, website and build plans
  data/
    content/            per-region topic copy and primary citations (14 regions + additions)
    topics.draft.json   master topic graph and connections
    topic-extras.json   hand-checked tools and startups per topic
    icon-briefs.json    illustration briefs for every topic icon
  scripts/
    build_map.py        packs regions, scatters icons, and writes web/src/data/map.json
    build_atlas.py      compiles the written topic atlas
web/
  src/
    pages/              index.astro, topics.astro, timeline.astro, topic/[id].astro, og/[id].png.ts
    components/         TopBar.astro and topic view components
    scripts/            map.ts (pan/zoom engine), card.ts, hot.ts, chrome/ (search, share, shortcuts, sheets)
    data/               map.json, timeline.json, hot.json, icons.ts, timeline-art.ts
    styles/             global.css
  public/
    icons/              165 hand-crafted topic SVGs
    favicon.svg         isometric diamond tile mark
style-test/             standalone HTML visual prototypes
```

## Contribute & build on it

Map of AI is an open project—feel free to open an issue or pull request to fix an inaccuracy, strengthen a citation,
propose a new topic or timeline moment, or fork the research and map engine to build your own interactive map.

To edit an existing topic or add a new one:

1. Edit or add the topic copy and primary sources in `research/data/content/<region>.json` (and update
   `research/data/topics.draft.json` if adding a topic or connection).
2. Add or update its hand-checked tools and startups in `research/data/topic-extras.json`.
3. Add a matching SVG icon in `web/public/icons/<id>.svg` (see `research/04-icon-style-guide.md` for the visual style).
4. Regenerate `web/src/data/map.json` and verify the build locally:

```sh
python research/scripts/build_map.py
cd web && npm run build
```

For timeline updates, edit `web/src/data/timeline.json` (and `web/src/data/timeline-art.ts` if adding a new chapter
illustration).

## License

[MIT](LICENSE). Use it, change it, add to it, or build your own project on top of it. The bundled Patrick Hand fonts
keep their own [SIL Open Font License](web/src/assets/fonts/OFL-patrick-hand.txt).
