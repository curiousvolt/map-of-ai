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


---

## Part 2

### 1. Automatic Screen-Space Focus Spread (`web/src/pages/index.astro`, `web/src/scripts/map.ts`)
- **`web/src/pages/index.astro` (lines 35–36, 99):** Added `translate: 0px 0px; transition: translate .4s var(--ease)` on `.it` (separate from `transform` so pan/zoom stays immediate), `.it.nudging { transition: none }` for 1:1 dragging, and included `.it` in `@media (prefers-reduced-motion: reduce)`.
- **`web/src/scripts/map.ts` (`spreadFocus`, `applyOffsets`, `draw`, `drawLinks`, `drawLines`):**
  - When a topic is focused (`selected ?? hot`), `spreadFocus()` computes screen-space bounding boxes for only the focus set (the focused icon + its linked icons), including `.sz`, `.lbl`, and `.cl` (for `.linked` items) scaled by `zoomFactor()` with `6px` padding.
  - Runs up to 8 pairwise separation passes along the minimum-penetration axis, clamping each automatic offset (`autoOff`) to `60px`.
  - Applies combined offsets (`autoOff + userOff`) via `e.style.translate` and updates `drawLines()` to use `pos(t)` so dotted lines follow displaced positions.
  - Recomputes at most once per frame inside `draw()` during pan/zoom, and resets `autoOff` when focus clears so icons animate smoothly back to `0px 0px`.

### 2. Manual Nudge of Focused Icons (`web/src/scripts/map.ts`)
- **Pointer handling (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `blur`):**
  - When `selected` is set and a pointer starts on a visible focused icon (`.it.focus` or `.it.linked`):
    - **Mouse:** Transitions into icon-nudge mode (`activateNudge`) once movement reaches the `8px` threshold; movements `< 8px` still trigger `click` to select.
    - **Touch:** Starts a `350ms` long-press timer (`LONG_PRESS_MS`). Lifting before `350ms` with `< 8px` movement still selects; moving `>= 8px` before `350ms` cancels the timer and pans the map normally with inertia; holding for `350ms` activates icon-nudge mode (`dragged = true`, `.nudging` class) so subsequent drags move only that icon's `userOff` (clamped to `120px`) without panning or triggering inertia on release.
    - **Pinch zoom (`pts.size === 2`):** Immediately cancels any pending long-press timer or active nudge so two-finger pinch zoom works uninterrupted.
  - **Lifecycle:** `userOff` is reset when `selected` changes or clears (`openTopic` / `closeTopic`), and is never persisted.

### 3. Logical Verification (No Shell Commands Run)
- **375px mobile scenario:** Selecting a topic whose connected topic sits adjacent triggers `spreadFocus()` over both icons' label + caption boxes, separating them along the minimum-penetration axis (up to `60px` each) so both `.lbl` labels and `.cl` captions remain readable. Long-pressing (`350ms`) and dragging one focused icon updates only that icon's `userOff` (pinned in `spreadFocus()`), while `drawLines()` tracks its displaced coordinates.
- **Not run:** Per brief instructions, no shell commands, builds, or live browser tests were executed.

---

## Part 3

### 1. Map Settings Popover (`web/src/scripts/chrome/bottombar.ts`, `web/src/pages/index.astro`, `web/src/styles/global.css`)
- **`web/src/scripts/chrome/bottombar.ts` (`wirePopover`, `build`):**
  - Extracted shared `wirePopover()` helper for both the Regions menu (`.rg-menu`) and the new Map settings menu (`.st-menu`) so opening one closes the other, both move to `document.body` on `(max-width: 640px)`, and both support `ArrowUp`/`ArrowDown`/`Home`/`End`/`Tab`/`Escape` and outside `pointerdown` dismissal.
  - Added the `⚙` (`&#9881;`, `aria-label="Map settings"`) button `.st-btn.zb` after Regions in `#bottom`, opening `.st-menu.glass` with 5 `menuitemcheckbox` toggles and a `Reset layout` `menuitem` button (`confirm()` prompt before calling `api.resetLayout()`).
- **`web/src/pages/index.astro` & `web/src/styles/global.css`:**
  - Styled `.st-wrap`, `.st-menu`, `.st-item`, `.st-sw`, and `.st-reset` alongside `.rg-wrap`/`.rg-menu`, including mobile `position:fixed; left:12px; right:12px; bottom:62px` and `.st-menu` custom scrollbar support.
  - Added `.hide-labels`, `.hide-titles`, `.rearrange` (subtle dashed outline on `.sz`), and `html.reduce-motion` rules (stopping `.fl` bob animation and UI transitions).

### 2. Learner Settings, Persistent Floor-Unit Layout & Map API (`web/src/scripts/map.ts`)
- **Settings persistence (`mapofai:settings`):** Added `loadSettings()` and `saveSettings()` wrapped in `try/catch`, defaulting `showTopicNames: true`, `showSectionNames: true`, `rearrangeIcons: false`, `spreadFocus: true`, and `reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches`.
- **Show topic names / Show section names / Spread focus / Reduce motion:**
  - `applySettingsClasses()` toggles `.hide-labels`, `.hide-titles`, `.rearrange` on `#stage` and `.reduce-motion` on `document.documentElement`.
  - `spreadFocus()` exits early after clearing `autoOff` when `settings.spreadFocus` is false.
  - `flyTo()` and drag `inertia` check `settings.reduceMotion`.
- **Rearrange icons (`mapofai:layout`) & Reset layout:**
  - Added `layoutOff` (`Map<string, [number, number]>`) with `loadLayout()` / `saveLayout()` in `try/catch`, `basePos(t)` adding floor-unit offsets `[da, db]` to `(t.a, t.b)`, and `screenToFloor(dx, dy)` converting screen drag deltas to floor units so rearranged positions survive zoom and pan and connections (`drawLines()`) follow automatically.
  - Updated `pointerdown`, `pointermove`, `activateNudge`, and `endNudge` so when `rearrangeIcons` is on, any visible icon (`!dim`) can be dragged (mouse drag on desktop, 350ms long-press then drag on touch) regardless of selection, while preserving temporary `userOff` nudge behaviour when `rearrangeIcons` is off.
  - Exposed `getSettings()`, `setSetting()`, and `resetLayout()` on `window.mapApi`.

### 3. Verification (No Shell Commands Run)
- **Not run:** Per brief instructions, no shell commands, type-checks, builds, or browser tests were executed.
