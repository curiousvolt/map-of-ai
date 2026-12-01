# 10 — Final build plan and delegation (2026-11-30)

## The goal (what every decision serves)
Someone who explores the map should come away knowing **what each AI term means, what it does, and how it shapes the field**, giving them a real overview of what is going on in AI today.

## Is the research complete?
**Yes, enough to build on.** We have:
- the topic atlas (14 regions, 160 topics, ~1,050 key terms, 483 connections)
- what builders use (stack layers, tools, product categories)
- jobs (20 roles from ~330 live postings)
- startups (~2,000 YC companies, funding by segment)
- research-paper counts per region
- 25 timeline turning points
- every design decision (05-website-plan.md)

**What's missing is writing and checking, not research:**
1. **Card content.** Topics have only a one-line definition. For the goal above, each needs: what it is (plain English) · what it does / in real life · how it works · why it matters (its impact on the field and research trend) · sources.
2. **Verification.** Every report lists unverified points; the timeline facts need checking against original sources.
3. **Small fixes:** trim the "hot" flags (77 → about 20); keep the noisy paper-count method documented as a first pass.

## Who does what

### Opus (main session): orchestrator and reviewer
- Hands out tasks, writes each brief, reviews every result before it's merged.
- Owns the map engine, the data pipeline (`research/scripts/build_map.py`) and design decisions.
- Runs the Figma icon generation (the Figma connector lives here) and checks each icon against the style guide.

### Sonnet subagents: the builders (run in parallel)
| # | Task | Output |
|---|---|---|
| S1–S4 | **Card content writers**, one per group of ~3–4 regions. For every topic: whatItIs, inRealLife, howItWorks (3 short steps), whyItMatters (impact + trend), 2–3 verified sources (Firecrawl). Plain English, for curious learners. | `research/data/content/<region>.json` |
| S5 | **Timeline fact-checker**: verify all 25 chapters against original sources, fix errors, add source links. | updated timeline data + change list |
| S6 | **Icon briefs**: a Figma prompt for each of the 160 topics, from each topic's icon idea + the 04 style guide, flagging hard ones. | `research/data/icon-briefs.json` |
| S7a–S7e | **Website code tasks**: see "Who writes the code" below. | code in `web/` |

### Antigravity (Gemini, via the `agy` CLI): independent tester and second opinion
Used for **testing and checking**, not artwork (Figma's icons are best).
| # | Task |
|---|---|
| A1 | **Click-through testing** of the running site on desktop, tablet and phone sizes: map, search, region fly-to, deep links, cards, timeline, topic pages. Report bugs with steps. |
| A2 | **Second-opinion content review**: check the Sonnet-written cards for errors, jargon and missing context (a different model catches different mistakes). |
| A3 | **Link check**: every source URL loads and supports its claim. |
| A4 | **Accessibility and speed audit** (Lighthouse-style) with a fix list. |
| A5 | **Data checks**: no broken connections, duplicate topics or empty fields after each merge. |

### The user
- Final content verification (facts, sources, timeline).
- Approves icon style batches and launch.

## Models and roles (decided 2026-12-01)

Available: Claude Code (this session: Opus 5.5, can launch Sonnet 5.5 subagents with git-worktree isolation and the Firecrawl/Figma connectors) and Antigravity via `mgy` with three accounts (aman, tinker, volt). Antigravity offers Gemini 4 Neon / Carbon / Hydrogen (low→xhigh effort), Orchestrator (Neon / Carbon / Argon) and Claude Opus/Sonnet 5.5.

**Principle:** Claude does the work that needs precision, sources or code review; Gemini (on Antigravity) carries the high-volume work and the independent checking, so the load is spread over two providers and three accounts, and every important output is checked by a *different* model family than the one that wrote it.

| Track | Orchestrator | Executors | Why |
|---|---|---|---|
| **Overall plan, core code, merges, Figma icons** | **Claude Opus 5.5 (this session)** | n/a | Owns decisions, the map engine and data pipeline, reviews every result; the Figma connector lives here. |
| **Website code** (S7a–S7e) | Opus | **Claude Sonnet 5.5** subagents, each in its own git worktree | Code needs consistency with the engine and reviewable diffs; Claude Code's worktrees stop agents colliding. |
| **Timeline fact-check** (S5) | Opus | **Claude Sonnet 5.5** subagent with Firecrawl | Needs primary sources and precision. |
| **Card content** (S1–S4, 160 topics) | Opus (writes briefs, spot-checks) | **Gemini 4 Neon (High)** on Antigravity, run in parallel across the aman, tinker and volt accounts (`mgy <profile> -p …`; `mgy auto` switches accounts on quota) | Highest-volume writing; spreads load off the Claude quota. |
| **Card content review** (A2) | Opus | **Claude Sonnet 5.5** subagent | A different model family reviews Gemini's writing for errors and jargon. |
| **Icon briefs** (S6) | Opus | **Gemini 4 Hydrogen (Medium)** on Antigravity | Simple, templated, high-count task: the fast tier is enough. |
| **Testing & QA** (A1, A3, A4, A5) | **Antigravity Orchestrator (Neon)** | its own Gemini workers (Hydrogen for link checks and data checks, Carbon for test scripts and the accessibility audit) | A self-contained test track an orchestrator can split up; reports come back to Opus. |

**Pilot first:** before the full content run, one region is written by Gemini Neon and reviewed by Sonnet. If quality or sourcing falls short, content writing moves to Sonnet subagents and Gemini keeps testing and briefs.

## Who writes the code (no ambiguity)

**Principle: every code file has exactly one owner.** Opus writes the core and reviews everything. Sonnet writes defined, separate features. Antigravity writes no website code, only tests and reports. Content agents (S1–S6) write data files only, never code.

### Step 0: Opus prepares the codebase (before anyone else starts)
- Set up git for the project (local only, nothing pushed), so every change is a reviewable diff.
- Split the topic card out of the map engine into its own file (`web/src/scripts/card.ts`), so two agents never edit the same file.
- Add the new content fields (whatItIs, inRealLife, howItWorks, whyItMatters, sources) to the data format and to `build_map.py`.

### File ownership
| Owner | Writes and owns | Never touches |
|---|---|---|
| **Opus** | Map engine `web/src/scripts/map.ts` · data pipeline `research/scripts/*.py` · data format `web/src/data/map.json` · design tokens `web/src/styles/global.css` · layout and top bar `web/src/layouts/`, `web/src/components/TopBar.astro` · map page `web/src/pages/index.astro` · merging all content and icons | (owns the core) |
| **S7a: card & topic pages** (Sonnet) | `web/src/scripts/card.ts` · `web/src/pages/topic/[id].astro`: show what it is / in real life / how it works / why it matters / roles / tools / startups / sources | map.ts, map.json |
| **S7b: accessible list view** (Sonnet) | `web/src/pages/topics.astro` (every topic by region, searchable, keyboard- and screen-reader-friendly) | everything else |
| **S7c: sharing & SEO** (Sonnet) | link-preview image generation `web/src/pages/og/`, sitemap, page meta tags, `robots.txt` (`astro.config.mjs` change reviewed by Opus) | map.ts, card.ts |
| **S7d: timeline** (Sonnet) | move timeline content into `web/src/data/timeline.json`; `web/src/pages/timeline.astro` reads it (applies S5's fact-check fixes) | map files |
| **S7e: hot layer & analytics** (Sonnet) | `web/src/scripts/hot.ts` (highlight ~20 trimmed hot topics, switchable) · privacy-friendly analytics snippet | map.ts (Opus wires the hook in) |
| **Antigravity** | test scripts only, in `web/tests/` (e.g. Playwright click-through) · written reports in `research/qa/` | all website code |
| **Content agents S1–S6** | `research/data/content/*.json`, `research/data/icon-briefs.json`, timeline fix list | all code |

### How a code change gets in
1. The Sonnet agent works only in its own files, on its own branch.
2. Done means: `npm run build` passes, no console errors, checked at desktop, tablet and phone sizes.
3. Opus reviews the diff and merges it, or sends it back with fixes.
4. Antigravity tests the merged site; bugs go back to the file's owner.

## Order of work
0. **Prepare**: Opus does step 0 (git, card split, new data fields).
1. **Write**: S1–S4 card content, S5 timeline check, S6 icon briefs (all in parallel, data only).
2. **Build**: S7a–S7e code in parallel (separate files); Opus merges content into the map data and generates icons in Figma in batches (about 20 per batch, reviewed).
3. **Test**: A1–A5 run on the built site; Sonnet fixes what they find; Opus reviews.
4. **Verify**: the user checks content and facts.
5. **Launch**: link previews, SEO, launch plan (marketing skills already installed).

## Rules for every delegate
- Read `research/05-website-plan.md` and this file first.
- Don't change files outside your task's output.
- Cite sources; mark anything unverified.
- Never store API keys in files.
