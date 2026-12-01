# Navigation, Selection, Scatter, Timeline & Favicon Fixes Report

## Changes Made

### 1. Sticky Selection & Reliable Click (`web/src/scripts/map.ts`)
- **Lines 108–120:** Separated `selected` from `hot` (`let hot: string | null = null, selected: string | null = null`), using `selected ?? hot` as the effective focus in `draw()`, `drawLinks()`, and `drawLines()`.
- **Lines 132–146:** Guarded `pointerover` and `pointerout` handlers so hovering over other icons does not change focus or connection lines while `selected` is set.
- **Lines 198–206, 235–236:** Reset `suppressClick = false` on every `pointerdown`, and only set `suppressClick = true` when `dragged` is true (`>= 8px` movement or multi-touch).
- **Lines 254–280:** Updated `openTopic()` to set `selected = t.id` and clear `hot` and hover timers; updated `closeTopic()` to clear `selected` and `hot`; moved click handling to `stage` so clicking an icon selects it and clicking empty map closes the card and clears `selected`.

### 2. Smoother Navigation (`web/src/scripts/map.ts`)
- **Lines 69–105, 161–168:** Unified camera updates (`flyTo`, drag `inertia`, and manual pan/zoom) into a single `requestAnimationFrame` loop (`frame()` / `req()`), ensuring at most one `draw()` per frame.
- **Lines 181–193:** Updated the `wheel` handler to normalize `deltaMode`, clamp large deltas (`[-120, 120]`), pan on trackpad two-finger scroll (no `ctrlKey`, `deltaMode === 0`, `deltaX !== 0`, small deltas), and zoom smoothly toward the cursor on mouse wheel or `ctrlKey`/pinch.
- **Lines 197–248:** Added velocity tracking on single-pointer drag and gentle ~400ms decaying inertia on `pointerup` (respecting `prefers-reduced-motion`), cancelled immediately on any new `pointerdown`, `wheel`, `resize`, `blur`, or keyboard navigation.
- **Lines 283–295:** Added keyboard navigation (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` to pan, `+`/`=` and `-`/`_` to zoom) when focus is not inside an `INPUT`, `TEXTAREA`, `SELECT`, or `contentEditable` element, while preserving `Escape` to close the card/selection.

### 3. Seeded Poisson-Disk Icon Scatter (`research/scripts/build_map.py`)
- **Lines 106–172:** Replaced the jittered sub-grid placement in `scatter(ts, cols, rows, rid)` with a seeded Poisson-disk style random scatter (`random.Random(rid)`).
  - Reserves the painted section name band plus at least `0.5` cell margin (keeping the 1-cell tile rule where the name sits at the bottom and icons stay above it).
  - Places icons randomly with a minimum distance `d_min` that gradually shrinks (`*= 0.88`) if a tile is crowded, falling back to max-min random sampling if needed.
  - Runs a 50-step repulsion relaxation pass clamped strictly inside `[x_min, x_max] x [y_min, y_max]` to even out spacing without forming rows/columns or entering the heading band.
  - Preserves the normalized `(u, v)` output used to compute each topic's `a`, `b` position.

### 4. Timeline Era Bar Mobile Scroll (`web/src/pages/timeline.astro`)
- **Line 140:** Added `touch-action:pan-x` and `white-space:nowrap` to `.eras` inside `@media (max-width:900px)` alongside the existing `overflow-x:auto`, `-webkit-overflow-scrolling:touch`, `flex-wrap:nowrap`, `overscroll-behavior-x:contain`, and hidden scrollbar rules, preserving `keepInView`.

### 5. Favicon (`web/public/favicon.svg`)
- **Lines 1–4:** Replaced `web/public/favicon.svg` with a `viewBox="0 0 64 64"` SVG featuring a soft sea blue (`#8fc7e2`) isometric diamond tile beside a yellow (`#FFD23F`) isometric diamond tile, with rounded corners, dark ink (`#1d1d1b`) `3.5`-unit rounded strokes, no text, and no gradients. `favicon.ico` was left untouched.

## Left Undone / Not Verified
- **Build & runtime verification:** Per brief instructions, no shell commands were run (`build_map.py` was not executed to regenerate `web/src/data/map.json`, and TypeScript/Astro build and browser checks were not run).
