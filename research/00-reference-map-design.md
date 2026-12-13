# What makes the reference maps work

Source: the four maps the user shared (Domain of Science / Dominic Walliman's Map of Mathematics, Map of Engineering, Map of Chemistry, and a Map of Mechanical Engineering in the same style). We copy the *principles*, not the art, layout or characters — the Map of AI needs its own drawings and its own story.

## The visual language

| Element | How the reference maps do it |
|---|---|
| **Regions** | Large blobs of flat colour with soft, organic borders. One colour family per region (Maths: purple = pure, blue = applied; Chemistry: green = rules, yellow = areas). |
| **Region titles** | Upper-case words in a rectangle with a thick black outline and a bright fill (yellow/green). Two levels: the big region name, then sub-section boxes. |
| **Topics** | One small icon plus a short upper-case hand-lettered label. The icon is a *visual pun or object* (Chaos Theory = butterfly, Kinetics = fizzing bottle, Fuels = car), not an abstract symbol. |
| **Drawing style** | Thick, slightly wobbly black outlines; flat saturated fills; almost no shading or gradients; simple shapes. Small enough to read at a glance. |
| **Decoration that teaches** | Tiny equations, mini diagrams and arrows sit next to icons (`dy/dx`, the pH scale, the periodic table). They show what the topic looks like *in practice*. |
| **Humans** | Small figures doing things (cavemen smelting, people playing chess for game theory). They make it a story, not a list. |
| **Edges point outward** | "Physics this way →", "Molecular biology this way →". The map admits it borders other fields. |
| **Density** | 60–120 topics per poster. Every bit of space is used, but each topic has room around it. |

## Four ways the maps tell their story

1. **Origins → theory → applications, left to right** (Mathematics, Chemistry). Origins sit in a corner, the rules or foundations take one half, the applied areas the other.
2. **Radial, from a central origin** (Mechanical Engineering). A circle in the middle holds the origins; the sub-fields fan out like wedges.
3. **A landscape where each field lives where it acts on the world** (Engineering). Civil engineering is in the mountains and bridges, marine at the sea, aerospace in the sky, computer engineering in a corner of the city.
4. **Arrows between topics** show flow, e.g. the mixtures → phases → matter chain in Chemistry.

## What this means for a Map of AI

- Every node needs **an object-like icon and at most four words**. If a concept has no object (e.g. "regularisation"), it's probably a detail for the click-through card, not the map.
- Pick **one main story** for the layout. The other ideas (jobs, evolution) become overlays or layers, so the poster doesn't get cluttered.
- A website can do what a poster can't: zoom levels (regions → topics → detail cards), switchable layers, and animated flows. The poster look is the zoomed-out view.

## Candidate layouts for AI (to decide together)

**A. Left to right, "Foundations → Methods → Applications"** (like Mathematics/Chemistry)
Origins and maths (bottom-left) → learning paradigms and architectures (middle) → applied areas (right), with the frontier (agents, AGI, safety) at the top-right edge. Familiar, easy to read, and closest to the references.

**B. A landscape / AI factory story** (like Engineering)
Raw data is mined in the hills → shipped to compute (data-centre "power plants") → models are forged in the lab district → products live in the city (health, cars, coding, art) → a frontier sky of agents, robots and safety towers. Every job role can then be shown *standing where they work* (data engineers at the mines, ML engineers at the forge, AI engineers in the city). This tells "how it works" best, but is the hardest to draw well.

**C. Radial, from an origin hub** (like Mechanical Engineering)
The centre is "Learning from data"; wedges are perception, language, generation, reasoning/agents, robotics, science and safety. Evolution runs from the inside (old ideas) outwards (new). Neat, but the jobs story fits it less naturally.

## Layers the website could switch on top of the base map

1. **Topics** (default): the illustrated regions.
2. **Evolution flow**: arrows of "idea → blocked by → unlocked by" across the map (e.g. CNN 1989 ⟶ waiting for GPUs + ImageNet ⟶ AlexNet 2012).
3. **Jobs**: little figures placed where each role works, plus a side panel comparing roles.
4. **Hot right now**: research areas glowing by current activity.
