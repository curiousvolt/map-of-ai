# Brief: write Figma icon prompts for every topic (icon-brief agent)

The Map of AI shows every topic as a small illustrated icon. Icons are generated in Figma from a text prompt, then reviewed. Your job is to write one high-quality prompt per topic.

## Read first
- `research/04-icon-style-guide.md`: the look rules, palette, prompt recipe and review checklist. Follow it exactly (rounded line ends and corners, perfect circles, flat palette fills, literal objects, hands simple or hidden).
- `research/data/topics.draft.json`: all 160 topics; each has `name`, `oneLiner` and an `iconIdea`.

## For every topic, write
- **prompt**: a complete Figma prompt following the recipe in the style guide. Describe a **literal object or scene** that a learner would recognise in under 2 seconds at ~120 px, with the 2–4 details that make it recognisable and 2–3 palette colours. Improve the `iconIdea` if it's abstract or hard to draw.
- **kind**: "illustration" (default) or "icon" for very simple marks.
- **size**: "512x384" (wide) or "512x512" (square).
- **risk**: "low", "medium" or "high": how likely Figma is to get it wrong (people's hands, text, precise diagrams, abstract ideas = higher).
- **note**: one short line on what to check in review (e.g. "attention lines must connect words", "no text except '9'").

Keep icons across the same region visually related (shared colours/objects where it makes sense), and make neighbouring topics distinguishable from each other.

## Output
Write exactly **one file**: `research/data/icon-briefs.json`:
```json
{ "rag": { "prompt": "...", "kind": "illustration", "size": "512x384", "risk": "low", "note": "..." } }
```
All 160 topic ids must be present. 

**Do not create, edit or delete any other file.** Print a short summary at the end: count, and the ids you marked high risk.


## Important: tools
Do **not** run any shell or terminal commands (no python, no scripts). Use only your file-writing and web search/browse tools. The orchestrator validates your file afterwards.
