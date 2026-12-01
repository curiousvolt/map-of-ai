# Compositor-Only Pan & Zoom Report

## Root Causes Eliminated

Previously, every pan or pinch `requestAnimationFrame` tick triggered full main-thread repaints and GPU tile re-rasterisation:

1. `draw()` mutated the SVG `transform` attribute on `#gm` and `#gtitles` inside full-screen `<svg>` layers (`#ground` and `#titlelayer`), forcing full-screen vector re-rasterisation on every frame.
2. `#ground` contained a `17000×17000` `<rect>` filled with `<pattern id="sea">`, amplifying raster cost on phones and tablets.
3. `draw()` looped over every `.it` icon and rewrote `style.transform` on every pan frame, plus updated `--tw` on `#ground` and toggled `shape-rendering: optimizeSpeed` / `text-rendering: optimizeSpeed` on gesture start/end.
4. `html.map-moving` toggled `backdrop-filter: blur(...)` off and swapped `.top`, `.bottom`, and `.card` to opaque white on every gesture start/end, producing a visible flash.

---

## Architecture Implemented

### 1. World-Space Floor & Title SVGs (`#ground`, `#titlelayer`)
- **Files:** `web/src/pages/index.astro`, `web/src/scripts/map.ts`
- `#ground` is sized in floor units to the region bounding box plus a `2160`-unit margin (aligned to the `120`-unit grid step), with matching `viewBox`, `width`, and `height` attributes (`~7080×6600`, staying below the common 8192px mobile texture limit while covering all viewport corners at `fitAll()`).
- `#titlelayer` is sized tightly to the region bounding box plus a `60`-unit margin (`~2866×2314`) and sits above `#overlay` (`z-index: 3`) so region titles still paint above icons.
- Both SVGs have `position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; overflow: visible; pointer-events: none;`.
- Neither inner `<g>` (`#gm`, `#gtitles`) ever receives a `transform` attribute.
- Camera projection is applied solely as a CSS transform on the `<svg>` elements:
  - `a = C * s`, `b = S * s`
  - `tx = ox + (boxX - boxY) * a`, `ty = oy + (boxX + boxY) * b`
  - `style.transform = matrix(a, b, -a, b, tx, ty)`

### 2. Sea Grid Without `<pattern>`
- **File:** `web/src/scripts/map.ts`
- Dropped `<defs><pattern id="sea">...</pattern></defs>` and the `17000×17000` `<rect>`.
- Replaced with a single plain `<path>` inside `#gm` drawing horizontal and vertical floor-axis lines every `120` units across the `#ground` bounding box (`stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"`), preserving the exact visual look.
- Removed `vector-effect="non-scaling-stroke"` from `.tile` rects; `--tw` is computed in floor units (`screenTw / (C * s)`) and updated only on `fullLayout()`, never during an active gesture.

### 3. Screen-Space Overlay Wrapper (`#overlay` = `#links` + `#icons`)
- **Files:** `web/src/pages/index.astro`, `web/src/scripts/map.ts`
- Added `<div id="overlay">` wrapping both `#links` (`z-index: 0`, `overflow: visible`) and `#icons` (`z-index: 1`, `contain: layout style`) with `transform-origin: 0 0; will-change: transform; z-index: 2;`.
- Track two camera states: live camera `(s, ox, oy)` and layout-anchor camera `(layS, layOx, layOy)` at which `.it` icons and `#links` lines were last placed.
- During any gesture, `#overlay` moves icons and focus lines together with a single CSS transform:
  - `k = s / layS`, `tx = ox - layOx * k`, `ty = oy - layOy * k`
  - Pure pan (`k === 1`): `translate3d(dx, dy, 0)` where `dx = ox - layOx`, `dy = oy - layOy`.
  - Pinch / wheel zoom / fly (`k !== 1`): `translate3d(tx, ty, 0) scale(k)`, which is mathematically exact for scaling around any pinch/cursor centre combined with simultaneous panning, without skewing icons.

### 4. How a Pan Frame Touches Only CSS Transforms
On every steady-state pan frame (`pointermove` drag or 400ms inertia):
1. `frame()` updates `ox`, `oy` and calls `draw(false)`.
2. `hasLayout` is `true`, `settling` is `false`, and `panMarginExceeded` is `false` (until cumulative drag exceeds 75% of a full screen width or height).
3. `draw(false)` takes the compositor-only fast path and runs only `syncWorld()` and `syncOverlay()`:
   - **Floor transform (`syncWorld`):** updates `ground.style.transform` and `titleSvg.style.transform` with the same `matrix(a, b, -a, b, tx, ty)` where `a, b` are unchanged and only the translation components shift — so the compositor shifts already-rasterised GPU tiles without re-rastering. (When section titles are hidden via settings, `#titlelayer` is `display: none` so only `#ground` and `#overlay` composite.)
   - **Screen-layer transform (`syncOverlay`):** updates `overlay.style.transform` to `translate3d(dx, dy, 0)`, moving `#icons` and `#links` together as one promoted layer.
4. **Zero other DOM/style work per frame:** no icon loop, no `setAttribute('transform', ...)`, no `#links` redraw, no `--tw` write, no `spreadFocus()` layout reads, no class toggles (after frame 1).

### 5. Pinch, Wheel Bursts, Fly Animations & Full Layout
- **During pinch, wheel bursts, keyboard repeats, and `flyTo`:** every frame takes the exact same compositor-only path (`syncWorld()` + `syncOverlay()`).
- **Single crisp `fullLayout()` on settle:** runs once when:
  - a pan/inertia or pinch ends (`pointerup` / `pointercancel` / inertia completion),
  - a wheel or keyboard burst settles (`160ms` debounce),
  - a `flyTo` animation finishes (or immediately with `reduceMotion`),
  - a continuous pure pan exceeds 75% of the generous 1-screen culling margin (`Math.max(viewport, 400)`),
  - discrete actions occur (`start`, width `resize`, `fitAll`, `zoomIn`/`zoomOut`, `resetLayout`, `setSetting`).
- On `fullLayout()`, `(layS, layOx, layOy)` snaps to `(s, ox, oy)`, `#overlay` resets to `translate3d(0px,0px,0)`, `--tw` and `.far` (with `0.8 / 0.84 / 0.76` hysteresis) update once, `spreadFocus()` runs if needed, icons re-cull with a 1-screen margin (never culling focused/linked topics), and `#links` redraws crisply once at the final scale.

### 6. Glass Panels (No Blur/Solid Flash)
- **Files:** `web/src/styles/global.css`, `web/src/pages/index.astro`, `web/src/scripts/map.ts`
- Removed `html.map-moving` completely from CSS (`global.css`) and JS (`syncMapMoving` removed from `map.ts`), along with the `background-color .2s` transition used for the old solid swap.
- Kept `backdrop-filter: blur(14px) saturate(160%)` constant on touch devices (`@media (pointer:coarse),(hover:none)` and `html.coarse-ui`).
- Promoted glass panels onto their own compositor layers (`transform: translateZ(0)` on `.glass`, `translate3d(-50%, 0, 0)` on `.top`, `.bottom`, `.hint`, and `translate3d(0, 0, 0)` on `.card.open`) so they do not invalidate the map layers.

### 7. Dead Code Removed
- `web/src/scripts/map.ts`: removed `NS` (`vector-effect="non-scaling-stroke"`), `<pattern id="sea">` and `17000×17000` rect, `syncMapMoving`, `drawnS/drawnOx/drawnOy`, `P/basePos/pos` duplicates, and the old per-frame scale-quantisation workaround (`iconZ`, `iconZQuant`, `quantZ`, `exactZ`, `lastWheelZoom`, `wheelZoomBurst`, `isZoomingNow`).
- `web/src/pages/index.astro`: removed `#stage.drag #ground/#stage.moving #ground { shape-rendering: optimizeSpeed }` and `#titlelayer { text-rendering: optimizeSpeed }` (which previously forced SVG repaints on drag start/end).
- `web/src/styles/global.css`: removed `html.map-moving` override rule and redundant `background-color` transitions.

---

## Feature Preservation Audit

- **Sticky selection & desktop hover focus:** preserved (`drawLinks()` places any culled focused/linked icons before `spreadFocus()`, and `#links` draws in `(layS, layOx, layOy)` space so lines always stay locked to icons).
- **Focus spread, nudge & rearrange mode with saved layout:** preserved (`activateNudge` flushes layout if offset, per-frame nudge updates only the single dragged icon via `updateSingleIcon` + `drawLines()`, and `saveLayout()` / `resetLayout()` remain intact).
- **Settings, inertia, wheel/trackpad, keyboard, deep links `#t=`, `flyToRegion`, `fitAll`, hot mode, `.far` hysteresis, mobile sheets, `window.mapApi` & `map:ready`:** all preserved with unchanged API signatures.

## Verification Note

Per the brief instructions, no shell commands were executed. All three edited files (`web/src/scripts/map.ts`, `web/src/pages/index.astro`, `web/src/styles/global.css`) were read back in full and statically verified for coordinate math, CSS cascade/stacking contexts, TypeScript types, and initialization order.
