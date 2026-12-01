# Tablet Map Flicker — Root Cause Analysis & Fix Report

## Root Causes Found

Investigating `web/src/scripts/map.ts`, `web/src/pages/index.astro`, and `web/src/styles/global.css` revealed a cluster of compounding GPU-compositor, rasterisation, layout-thrash, and pinch-input issues that specifically manifest on high-DPR Android tablets (~760px wide, above the `640px` mobile breakpoint) once zoomed in and dragged:

1. **Per-frame `backdrop-filter` readbacks over a moving scene (`.glass`)**
   - `.top`, `.bottom`, `.card`, `.rg-menu`, `.st-menu`, and `.results` all use `backdrop-filter: blur(22px) saturate(180%)`.
   - At ~760px width (above the `640px` phone breakpoint), `.top` (up to 728px wide), the full desktop `.bottom` pill, and the 360px full-height `.card` cover a large fraction of the viewport. Even when closed, `.card` remained `visibility: visible` off-screen with its `backdrop-filter` layer.
   - On Android Chrome (Skia/Adreno/Mali), re-sampling multiple large `backdrop-filter` surfaces over a rapidly transforming scene every frame is a major source of render-pass drops and flicker.

2. **Per-icon GPU layer explosion from `.fl`'s `translate3d` bob animation**
   - Although `.it` itself avoided `will-change` and 3D transforms, every icon's `.fl` child ran `@keyframes bob` with `transform: translate3d(0, -3px, 0)`.
   - In Chromium, an active `transform` keyframe animation promotes every visible `.fl` to its own GPU compositor layer. Zoomed in on a high-DPR tablet, dozens of icons are still on-screen simultaneously, each rasterised at up to `1.4 × DPR`.
   - Toggling `#stage.moving` on every drag frame and removing it 220ms later repeatedly toggled `animation-play-state: paused` across all those layers.

3. **Unclipped full-screen SVGs with huge transformed bounds at high zoom**
   - `#ground` (containing a `17000×17000` `<rect fill="url(#sea)">`), `#links`, and `#titlelayer` (`z-index: 100000`, stroked cursive `<text>`) all used `overflow: visible` with no CSS containment or dedicated compositor layer.
   - At high zoom (`s` up to `1.6`), the transformed SVG bounds ballooned to ~47,000 CSS px while `#titlelayer` overlapped composited icon layers, forcing oversized composited SVG surfaces whose raster tiles were invalidated on every 1px drag.
   - `#stage` also lacked `contain: strict` and an opaque background, causing blending against `body`'s `background-attachment: fixed` radial gradient.

4. **Continuous `scale(z)` SVG image re-rasterisation**
   - Topic icons render `<img src="/icons/*.svg">` inside `.it`, and `draw()` wrote `scale(z.toFixed(3))` on every frame.
   - Varying the scale factor to 3 decimal places on every pinch/fly frame forced Skia to discard and re-rasterise every visible SVG `<img>` and label bitmap on every frame, producing blank flashes or blurriness on Android's async tile rasteriser.

5. **Per-frame layout thrash, style invalidation, and layer-tree re-sorting in `draw()`**
   - `stage.style.setProperty('--tw', ...)` ran on `#stage` on **every frame** (even during pure pans when `s` was unchanged), invalidating styles across the entire `#stage` subtree (~800+ nodes).
   - `e.style.zIndex = String(Math.round(y + dy))` used screen-space `y` (which includes camera `oy`), mutating `z-index` on every visible icon during any vertical pan and forcing Blink to re-sort stacking/compositor layers every frame.
   - `spreadFocus()` ran on every frame while focused, calling `querySelector` and reading `offsetWidth`/`offsetHeight` immediately after style/attribute writes (classic write→read→write forced synchronous layout).
   - `drawLines()` rebuilt `#links` with `innerHTML` on every frame while focused, thrashing SVG DOM nodes.
   - Off-screen culling had no hysteresis and used `H + m * 0.5` at the bottom edge (less than an icon's visual height at `z = 1.4`), causing icons near the edge to pop `display: none` ↔ `''` during small drags.

6. **`.far` label class oscillation around `z = 0.8`**
   - `stage.classList.toggle('far', z < 0.8)` had no deadband. Pinching near `z = 0.8` toggled `.far` back and forth, restarting 100+ simultaneous `.lbl` opacity transitions.

7. **Pinch math edge cases and finger-lift jumps**
   - Two-pointer pinch had no minimum finger distance guard (`dist` near 0 could blow up `dist / last`), no `Number.isFinite` / `s > 0` guard in `zoomAt`, no per-event ratio clamp, and no two-finger centroid pan tracking.
   - Lifting one finger after a pinch left stale velocity/timestamp state and could misinterpret the second finger's release wobble as a 1-finger fling with inertia.

---

## What Changed

### `web/src/styles/global.css`
- Added `@media (pointer: coarse), (hover: none)` and `html.coarse-ui` rules that disable `backdrop-filter` on `.glass` and swap `background-color` (preserving `.card`'s `background-image` gradient tint) to near-opaque `rgba(255,255,255,.92)` (`rgba(255,255,255,.96)` on `.results`). Desktop mouse/trackpad users retain full frosted glass.

### `web/src/pages/index.astro`
- Added `contain: strict`, `overflow: hidden`, and the matching sea `radial-gradient` background directly on `#stage` so the map stage is opaque and layout/paint-isolated.
- Clipped `#ground`, `#links`, and `#titlelayer` to the viewport with `overflow: hidden; contain: strict`, promoted `#ground` and `#titlelayer` onto their own stable compositor layers (`transform: translateZ(0)` on the `<svg>` while the floor matrix stays on the inner `<g>`), and added `contain: layout style` on `#icons`.
- Added motion rendering hints during `#stage.drag` / `#stage.moving`: `shape-rendering: optimizeSpeed` on `#ground` and `text-rendering: optimizeSpeed` on `#titlelayer`.
- Changed `.fl` bob keyframes and focused `.lift` from `translate3d(...)` to 2D `translateY(...)`, paused `.hot` glow animation while moving/dragging, and disabled `.fl` bob animation on `@media (pointer: coarse), (hover: none)` and `html.coarse-ui` to eliminate per-icon GPU layer promotion on tablets/phones.
- Set `visibility: hidden; pointer-events: none` on closed `.card` (and `visibility: visible; pointer-events: auto` on `.card.open`) so off-screen closed cards do not hold compositor layers.
- Raised `.rg-menu` / `.st-menu` `background-color` to `rgba(255,255,255,.96)` on coarse/touch devices.

### `web/src/scripts/map.ts`
- **Coarse/touch detection for hybrid tablets (e.g. Samsung Note S-Pen):** adds `html.coarse-ui` on the first `touch` or `pen` `pointerdown`.
- **Quantised icon scaling:** during continuous zoom gestures (`pts.size >= 2`, `fly`, or rapid wheel bursts), icon `scale()` is quantised to `1/8` steps (`0.125`) and settled cleanly once to exact `z` (`toFixed(2)`) when the gesture/animation ends. Pure pans leave `scale()` untouched (zero re-rasterisation).
- **Eliminated layout thrash & redundant style writes:**
  - Cached per-icon DOM refs (`.lbl`, `.cl`), measured label widths (invalidated once on `document.fonts.ready`), and last-written `display`/`transform`/`translate`/`zIndex` values so unchanged styles are never rewritten.
  - Scoped `--tw` updates to `#ground` (instead of `#stage`) and only wrote when `s` actually changes the value.
  - Switched icon `zIndex` from screen-space `y` to pan/zoom-invariant floor depth `(a + b) * 0.5 + 1000 + dy / s`, eliminating per-frame layer re-sorting during pans.
  - Batched all layout reads before writes in `spreadFocus()`, skipped `spreadFocus()` during active gestures/animations, and recomputed it once on settle (and on focus/nudge completion).
  - Replaced `linkSvg.innerHTML = ...` in `drawLines()` with a reusable pool of persistent `<line>` SVG elements whose attributes are updated in place.
  - Widened off-screen culling margins with hysteresis (`mIn = 180 * z`, `mOut = 220 * z`, symmetric bottom margin `H + m`) to stop edge popping.
- **`.far` hysteresis:** enters `.far` below `z = 0.76` and exits above `z = 0.84` (initialising at `z < 0.8`), preventing label transition flutter during pinch.
- **Hardened pinch math & single-rAF rendering:**
  - Guarded `zoomAt` against non-finite inputs, `<= 0` scale, and no-op clamped updates; floored `fitS` at `0.08`.
  - Enforced `MIN_PINCH = 16px`, clamped per-event pinch ratios to `[0.5, 2]`, tracked two-finger midpoint panning smoothly, reset pointer velocity cleanly when transitioning from 2→1 fingers, and suppressed spurious fling inertia on pinch release.
  - Kept all `draw()` calls strictly inside the single `requestAnimationFrame` loop (`req()`).

---

## How to Verify the Fix

Test on the Samsung Note-class Android tablet (~760px wide) in both **portrait** and **landscape** orientations, plus a quick sanity check on phone and desktop:

1. **Primary repro (zoom in + slight drag):**
   - Open the map, pinch-zoom in past `1×` (all the way to max zoom), release, then drag slowly by small amounts (a few pixels and medium pans) in every direction.
   - **Expected:** Zero white/blank tile flashes, zero icon blinking/blurring, smooth ground and region titles.
2. **Pinch stress test:**
   - Repeatedly pinch in and out across the label threshold (`z ≈ 0.8`), pinch very close together, pinch past max/min zoom, and lift one finger slightly before the other.
   - **Expected:** Labels fade in/out cleanly without flickering back and forth; icons stay crisp and settle smoothly on release; lifting fingers from a pinch never causes a jump or unwanted fling.
3. **Focused topic + card + links while zoomed in:**
   - Tap a topic to open the card and show dotted links, then pinch-zoom and drag around with the card open.
   - **Expected:** Glass panels (`.top`, `.bottom`, `.card`, Regions/Settings popovers) render with a clean near-opaque white finish and zero flicker; dotted lines track smoothly; connected icons spread cleanly once the gesture finishes without stuttering during drag.
4. **Regression check on existing features:**
   - **Sticky selection & tap threshold:** tapping an icon selects it; tapping empty ground closes it; small <8px tap still selects without dragging.
   - **Nudge & rearrange:** long-press (350ms) a focused/linked icon to nudge it; enable *Rearrange icons* in Settings, long-press and move icons, verify persistence after reload and *Reset layout*.
   - **Inertia:** quick 1-finger flick pans with smooth 400ms decay; respects *Reduce motion* toggle.
   - **Hot right now & Settings toggles:** toggle *Hot right now*, *Show topic names*, *Show section names*, *Spread connected topics*, and *Reduce motion* — all work normally.
   - **Desktop & mobile:** verify desktop still has full frosted `backdrop-filter` glass, idle icon bob, wheel zoom, and trackpad two-finger pan; verify `<640px` phone layout (compact bottom bar, bottom-sheet card, Regions/Settings sheets) is intact.
