# Brief: write topic cards for the Map of AI (content agent)

You are writing the explanation cards for an illustrated, explorable "Map of AI" website. Readers are **curious learners**: students, career-switchers, people who use AI but don't know how it works. After reading a card, they should know **what the term means, what it does, and how it is shaping the field of AI right now**.

## Your assignment
The region id is given in the line `REGION:` at the bottom of this file, or in your prompt. Work only on topics whose `"region"` equals that id in `research/data/topics.draft.json`.

## Read first
- `research/data/topics.draft.json`: your topics (name, oneLiner, subTerms, connections, yearBorn, sources).
- `research/06-topic-atlas.md`: the human-readable atlas (context).
- Optional context: `research/07-builders-stack.md` (tools and products), `research/08-jobs.md` (roles), `research/09-startups.md`.

## Write, for every topic in your region
- **whatItIs**: 2–3 sentences in plain English. Define it without jargon; if a technical word is unavoidable, explain it in the same sentence.
- **inRealLife**: 1–2 sentences: where a normal person meets this today (a product, an everyday situation). Concrete, not generic.
- **howItWorks**: 3 short steps (an array of 3 strings, each ≤ 20 words), describing the mechanism simply.
- **whyItMatters**: 2–3 sentences: its impact on the field and where research is heading in 2025–2026 (a trend, a recent breakthrough, an open problem). Be specific; include a number or named result where you have a source.
- **sources**: 2–3 reliable URLs that support what you wrote (the original paper, official docs, a respected explainer, or a 2025–2026 report). Use your web search/browse tools to find and check them. Never invent a URL. If you can't verify a claim, leave it out.

## Style
- Friendly, clear, confident; no hype ("revolutionary", "game-changing"), no filler.
- Short sentences. British or American spelling is fine, but be consistent within a card.
- Don't repeat the oneLiner word for word.
- Facts must be accurate. Prefer leaving something out to guessing.

## Output
Write exactly **one file**: `research/data/content/<REGION>.json`, a JSON object keyed by topic id:
```json
{
  "rag": {
    "whatItIs": "...",
    "inRealLife": "...",
    "howItWorks": ["...", "...", "..."],
    "whyItMatters": "...",
    "sources": ["https://...", "https://..."]
  }
}
```
Every topic in your region must appear, with all five fields. The JSON must be valid.

**Do not create, edit or delete any other file.** When finished, print a short summary: number of topics written, and any claims you left out because you couldn't verify them.


## Important: tools
Do **not** run any shell or terminal commands (no python, no scripts). Use only your file-writing and web search/browse tools. The orchestrator validates your file afterwards.

## Lessons from review (apply to every card)
1. Cite the exact page that holds the claim, not a landing page or a loosely related page. Drop a source if nothing in the card depends on it.
2. Say what a statistic measures (which platform, how many tasks, internal eval or public benchmark) and date market figures.
3. Never produce precise ranges or timings that no source gives; use the sourced number or a rounded version.
4. Explain small jargon words on first use (tokens, weights, SDK, benchmark…), not just the main concept.
5. Use the final URL, not one that redirects or is out of date.
6. Name example products only where the product's own docs show the behaviour.
7. Use few em dashes (at most one per card); prefer full stops and commas.
