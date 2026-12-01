# Brief: navigation, selection, scatter, timeline and favicon

You are editing an Astro site in `web/`. **Do not run any shell commands**, because they are denied. Only read and edit files.

When you finish, write a report to `research/qa/nav-fixes-report.md`. List what you changed, with file and line, and anything left undone.

Key files:
- `web/src/scripts/map.ts`: map engine. It handles hover focus (`hot`, `pointerover` and `pointerout` around line 107), `openTopic`, the card, and pointer pan and zoom (around lines 155–215).
- `web/src/pages/index.astro`: map page styles.
- `web/src/pages/timeline.astro`: timeline page. The era bar is `nav.eras`, fixed at the bottom.
- `research/scripts/build_map.py`: `scatter()` places icons inside each region tile. The painted section name sits in a protected band.
- `web/public/favicon.svg`: the favicon. Base.astro already links it.

## 1. Selection must be sticky (most important)

When the user clicks or taps an icon, that topic becomes **selected**. Its card opens, and it and its connections stay in focus.

While a topic is selected:
- Hovering over other icons must **not** change the focus or the lines.
- Hover focus only works when nothing is selected.
- Clicking another icon selects that one instead.
- Clicking empty map, pressing Escape, or closing the card clears the selection. Hover then works again.

Keep a `selected` id separate from `hot`. The effective focus is `selected ?? hot`. Also make sure a desktop mouse click on an icon reliably opens it:
- the 8px drag threshold must not swallow normal clicks
- `suppressClick` must reset on every `pointerdown`
- a click with less than 8px of movement always counts as a click

## 2. Smoother navigation on PC and mobile

Panning and zooming should feel smooth.

- **Mouse wheel and trackpad:**
  - zoom toward the cursor
  - smooth and proportional (use `deltaY` with an exponential factor, and clamp large deltas)
  - trackpad two-finger scroll (wheel without `ctrlKey`, small deltas, `deltaX` present) should **pan**
  - `ctrlKey` wheel or pinch should zoom
- **Drag:**
  - add gentle inertia after release: momentum that decays over about 400ms
  - a new `pointerdown` stops it immediately
- **Rendering:** apply camera updates in a single `requestAnimationFrame` per frame, and don't redraw more than once per frame.
- **Keyboard:** arrow keys pan and `+`/`-` zoom, but only when focus isn't in an input.

## 3. Icon scatter: spaced and random, never a grid

In `scatter()`, replace the current placement with a seeded Poisson-disk style random scatter. Seed by region id so it is stable between builds.

- First reserve the heading band. This is the area of the painted section name plus a margin of at least half a cell. Nothing may go in it.
- Then place icons randomly in the remaining area, with a minimum distance between icons that is as large as the space allows.
- If a tile is too crowded, reduce the minimum distance gradually. Never let icons enter the heading band.
- Avoid visible rows or columns. Add a small relaxation pass to even out the spacing.
- Keep the existing output fields: each topic's `a`, `b` position.
- Keep the one-cell-tile rule: the name sits at the bottom and icons stay above it.

## 4. Timeline era bar must scroll sideways on mobile

On phones you can't swipe the bottom era bar (`nav.eras`) left and right. Fix it:
- `overflow-x:auto`
- `touch-action:pan-x`
- `-webkit-overflow-scrolling:touch`
- `white-space:nowrap`
- `flex-wrap:nowrap`
- `overscroll-behavior-x:contain`

Make sure no parent or script blocks the touch (no `preventDefault` on touchmove, no `pointer-events:none`). Keep the scrollbar hidden on this bar, and keep the existing `keepInView` behaviour.

## 5. Favicon

Replace `web/public/favicon.svg` with a new design that matches the site:
- a small isometric diamond tile in a soft sea blue (`#8fc7e2`) with a yellow (`#FFD23F`) tile beside it
- dark ink (`#1d1d1b`) rounded outlines
- reads clearly at 16px
- viewBox `0 0 64 64`
- rounded corners, no text, no gradients

Keep `favicon.ico` as it is.
