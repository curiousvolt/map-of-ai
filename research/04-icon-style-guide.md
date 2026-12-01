# 04 — Icon style guide (locked 2026-11-30)

## Decision (updated): hybrid. Figma first, Claude where Figma fails

For every icon Claude writes a **brief for Figma**: what the object is, the details that must appear, the palette, and the known failure modes to avoid (hands, wrong concept details, too little detail). Figma generates it; Claude reviews it against the checklist. If Figma still fails after a retry or two (e.g. a precise diagram, or a detail it keeps getting wrong), Claude draws or fixes that icon in SVG, following the same look rules so it can't be told apart.

## Earlier decision: Figma generates the icons, Claude art-directs

After three hand-built tests and six Figma generations ([Figma file](https://www.figma.com/design/8fs2H6LXwo0XeMq2wLKnfa)), Figma's vector generator wins on detail and finish. It also got the two "concept" diagrams right: the CNN reading a handwritten 9 (it drew the feature maps as shrinking grids, which is more accurate than a plain stack) and attention between "the cat sat down".

**Roles:**
- **Figma** draws every icon and scene from a prompt built on the recipe below.
- **Claude** writes the prompts, reviews every result against the checklist, regenerates or fixes what fails, keeps colours consistent, and places the icons on the map.
- Hand-built SVG is used only for small fixes (a wrong colour, a label, a missing detail), never for whole icons.

## The look

- **Lines:** thick, even black outlines (#1d1d1b). **Rounded line ends and rounded joins everywhere.** No line should ever look like a thin rectangle, and no sharp "L" corners.
- **Shapes:** rounded corners on every box; **perfect circles**; no wobble, no jitter, no sketchy double lines.
- **Fills:** flat and bright; no gradients, shading, texture or shadows.
- **Detail level:** like the graphics card and server-rack tests. Enough detail to recognise the real object (fans, connector pins, status lights), never cluttered.
- **Literal:** draw the real thing, or the real thing it's used for. No metaphors.
- **People:** friendly, simple, varied. **Keep hands simple or out of view.** Generated hands look bad, so prefer poses with hands on a keyboard, behind an object, or as simple mitten shapes.
- **Text inside icons:** only short, legible words or digits ("9", "the cat sat down"). Labels go on the map, not inside the icon.

## Palette (match these in every prompt)

| Use | Colour |
|---|---|
| Outline | #1d1d1b |
| Yellow (highlights, title boxes) | #FFD23F |
| Red | #EE4B3E |
| Blue | #3FA7D6 |
| Green | #59CD90 |
| Orange | #FA8F3E |
| Pink | #F28C9B |
| Purple | #9B72CF |
| Machine grey | #B8C4CC / slate #4E5D6C |
| Paper background | #FFF6E0 |

## Prompt recipe

```
<WHAT: the literal object or scene, with the specific details that make it recognisable>.
Educational science-poster illustration: thick black outlines with rounded line ends and
rounded corners, perfect circles, flat bright fills (<2–3 palette colours>), no gradients,
no shading, no texture, simple friendly shapes, transparent background.
[If a person is in it:] hands simple or hidden.
```

Settings: `kind: illustration`, 512×384 for wide icons, 512×512 for square ones.

## Review checklist (every icon must pass)

1. Recognisable in under 2 seconds at map size (~120 px wide)?
2. Every line end and corner rounded; no sharp L corners or boxy line ends?
3. Circles perfectly round?
4. Only palette colours, flat, with no gradients?
5. Hands acceptable, or hidden?
6. Factually right for a learner (e.g. a CNN's layers really shrink, an attention line really links words)?
7. Same outline weight as its neighbours on the map?

## Test results

| Icon | Source | Verdict |
|---|---|---|
| Graphics card | Figma | ✅ Benchmark |
| Server racks | Figma | ✅ Benchmark |
| Protein ribbon | Figma | ✅ Good |
| Person chatting with an AI | Figma | ⚠️ Great detail, but the hands look bad |
| CNN reading a 9 | Figma | ✅ Accurate and clear |
| Attention, "the cat sat down" | Figma | ✅ Clean, words legible |
| 10 hand-built icons (style-test/) | Claude | Reference only; Figma's are better |

## Isometric 3D test (2026-11-30)

The user asked whether the map could look 3D, like a cube drawn on paper. That's **isometric** drawing: 3D objects at a fixed 30° angle on a flat page, so top, front and side faces all show. Three Figma tests (same file, nodes 5:13, 5:59, 5:162):

| Test | Verdict |
|---|---|
| Isometric graphics card | ✅ Clean; rounded corners and outline weight stay consistent |
| Infrastructure tile (raised square platform: data centre, racks, giant GPU, cooling towers, power lines, engineer) | ✅ Very strong; reads instantly as "where AI runs" |
| Language tile (book tower, tablet with chat bubbles, translation sign, "the cat sat" word blocks, person on laptop) | ✅ Strong; weak spot: the attention lines hide under the word blocks |

**What it means for the build if we adopt it:**
- **2.5D, not real 3D.** Flat vector art drawn at an isometric angle: crisp, light, works with zoom/pan, and Figma generates it well. True 3D (a rotatable 3D engine scene) would be heavy, slower on phones, and lose the illustrated look, so it's not recommended.
- **Each topic is a separate object**, so it can be clicked. Figma generates each topic as its own isometric object; Claude builds the ground (tiles, terrain, roads, water) as simple isometric shapes and places the objects on it. The full-scene tiles above are style references, not final art.
- **Labels stay flat** on top, drawn by the site in the hand-lettered font, not inside the generated art.
- **Consistency rules to add to every prompt:** "30-degree isometric angle, light from the top-left, top faces lightest, left faces medium, right faces darkest", plus the same object scale.
- **Prompt template addition:** `Isometric 3D illustration of <object>, viewed from a 30-degree isometric angle so the top, front and side faces are visible, … top face lightest and side faces slightly darker …`
