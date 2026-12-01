# Zoom Raster & Culling Fix Report

## Summary of Changes

Two files were updated to resolve missing icons during zoom (**A**), map disappearance when fully zoomed out on high-DPR tablets (**B**), and zoom flicker (**C**), while preserving compositor-only panning and all existing features and `mapApi` contracts:

- `web/src/pages/index.astro`: removed permanent `will-change: transform` from `#ground`, `#titlelayer`, and `#overlay`, and gated it behind `#stage.gesturing`.
- `web/src/scripts/map.ts`:
  1. Added bounded baked-scale sizing (`bakeWorld`) for `#ground` and `#titlelayer` with relative-scale transforms in `syncWorld()`.
  2. Added `#stage.gesturing` lifecycle management (`setGesturing`, `scheduleClearGesturing`) so `will-change: transform` is active only during active gestures and removed on the frame after gesture-end `fullLayout()`.
  3. Added one-shot zoom icon un-culling (`unCullAllIcons` / `zoomUnculled`) at the start of every zoom or fly gesture, with normal 1-screen margin culling restored on gesture end, plus an improved `isPanMarginExceeded()` edge check for pure pans.
  4. Audited and wired `fullLayout()` settlement across every zoom/camera/focus/resize exit path (including lifting one finger from a two-finger pinch).

---

## Root Causes & Fixes

### 1. Bounded Raster Size for `#ground` and `#titlelayer` (Fixes B & C)

- **Before**: `#ground` was sized to the full floor grid box (`7080 × 6600` CSS px) and `#titlelayer` to `2866 × 2314` CSS px permanently. With permanent `will-change: transform`, Chrome rasterized `#ground` as a fixed-scale layer at `17,700 × 16,500` device px on a DPR 2.5 tablet (~292 MP, >1.1 GB RGBA). Zooming out brought the whole layer into view, exhausting the tablet GPU tile budget and causing tiles to drop (entire map vanished).
- **After**:
  - Both SVGs keep their original `viewBox` (`${gx} ${gy} ${gw} ${gh}` and `${tx0} ${ty0} ${tw0} ${th0}`), so SVG user coordinates and `stroke-width: var(--tw)` remain unchanged.
  - `bakeWorld(targetS)` sets intrinsic `width`/`height` to the current baked on-screen size:
    - `bakedGroundS = min(targetS, 8000 / (max(gw, gh) * dpr))`
    - `bakedTitleS = min(targetS, 8000 / (max(tw0, th0) * dpr))`
    - `ground` `width = gw * bakedGroundS`, `height = gh * bakedGroundS`
    - `titleSvg` `width = tw0 * bakedTitleS`, `height = th0 * bakedTitleS`
  - Initial `width`/`height` before `start()` use a small bounded `0.25` factor so `tx.getBBox()` never creates an oversized initial layout box; `start()` immediately calls `fullLayout()` -> `bakeWorld(s)` before first paint.
  - `syncWorld()` applies the relative isometric matrix (`C * (s / bakedS)`, `S * (s / bakedS)`) while keeping the world translation exact (`ox + (gx - gy) * C * s`, `oy + (gx + gy) * S * s`).
  - During a pure pan, `s` does not change, so `bakeWorld()` is a no-op (no SVG attribute writes or re-rasters). On zoom end, `fullLayout()` re-bakes `width`/`height` once and resets the relative scale to `1` (or `s / cap` when capped).

### 2. Gesture-Scoped `will-change: transform` (Fixes B & C)

- **Before**: `#ground`, `#titlelayer`, and `#overlay` carried permanent `will-change: transform` in `web/src/pages/index.astro`, locking Chrome into a stale raster scale across zoom levels and keeping massive backing layers pinned in GPU memory.
- **After**:
  - Removed permanent `will-change: transform` from `#ground,#titlelayer` and `#overlay`.
  - Added `#stage.gesturing #ground,#stage.gesturing #titlelayer,#stage.gesturing #overlay{will-change:transform}`.
  - `startGesture()` / `startZoomGesture()` adds `.gesturing` when a pan, pinch, wheel burst, inertia glide, keyboard pan/zoom, or animated `flyTo` begins (never on simple taps).
  - After a gesture-end `fullLayout()` commits (`settling === true`), `scheduleClearGesturing()` removes `.gesturing` on the next `requestAnimationFrame` (unless a new gesture or settle timer has started), allowing Chrome to re-raster crisply once at the newly baked scale.

### 3. Icons Never Missing During Zoom & Edge-Safe Panning (Fix A)

- **Before**: During pinch, wheel zoom, or fly, `#overlay` was scaled while icons outside the pre-zoom 1-screen margin remained `display: none`. Zooming out revealed gaps where icons were culled.
- **After**:
  - `startZoomGesture()` calls `unCullAllIcons()` once at the start of a pinch (on 2nd-finger `pointerdown` and 2-finger `pointermove`), wheel zoom, keyboard `+`/`-`, or animated `flyTo`.
  - `unCullAllIcons()` places only previously culled icons (`r.off === true`) in the current overlay coordinate space `(layS, layOx, layOy)` and sets `zoomUnculled = true`. Subsequent frames of the zoom remain 100% compositor-only (zero per-frame icon or SVG writes).
  - When the zoom ends, `fullLayout()` resets `zoomUnculled = false` and restores normal 1-screen margin culling around the new viewport.
  - Pure panning keeps margin-based culling; `isPanMarginExceeded()` checks all four edges against both `0.75 * margin` and `margin - 140px` (accounting for any live `innerWidth`/`innerHeight` growth, e.g. mobile address bar hiding) and triggers a `fullLayout()` on that frame before any laid-out edge can enter the viewport.

---

## Audit of All Zoom & Camera End Paths

| Path | Gesture start | End / settle behavior |
| --- | --- | --- |
| **Pinch end (all fingers lift)** | 2nd-finger `pointerdown` / 2-finger `pointermove` -> `startZoomGesture()` | `up()` sees `pts.size === 0` and `pinched \|\| isGesturing \|\| zoomUnculled \|\| needsFullLayout()` -> `requestSettle()` -> `fullLayout()` + next-frame `.gesturing` clear. |
| **Pinch end (one finger lifts, one remains)** | Same as above | `up()` detects `prevPtsSize >= 2 && pts.size === 1` -> sets `wantPinchSettle = true; req()` -> `frame()` runs `fullLayout()` (`pinchSettling = true`) to re-bake world layers, reset overlay scale to 1, and restore pan culling while keeping `.gesturing` active for any continued 1-finger pan; lifting the last finger settles and clears `.gesturing`. |
| **Wheel bursts (zoom & trackpad pan)** | `wheel` -> `startZoomGesture()` (zoom) or `startGesture()` (pan) | Debounced via `scheduleSettle(WHEEL_SETTLE_MS)` (`120ms`), including when wheel events hit min/max zoom while already gesturing -> `requestSettle()` -> `fullLayout()` + next-frame `.gesturing` clear. |
| **Zoom buttons (`+` / `-`)** | Discrete step (`mapApi.zoomIn` / `mapApi.zoomOut`) | Cancels any running `fly`/`inertia`, calls `zoomAt(...)`, and calls `requestSettle()` -> `fullLayout()` on next frame (+ `.gesturing` clear if active). |
| **Keyboard `+`/`-` and arrow keys** | `keydown` -> `startZoomGesture()` / `startGesture()` | Debounced via `scheduleSettle(120)` -> `requestSettle()` -> `fullLayout()` + next-frame `.gesturing` clear. |
| **`fly` end (`flyTo`, `openTopic(id, true)`)** | `flyTo()` -> `startZoomGesture()` (or immediate `requestSettle()` under `reduceMotion`) | `frame()` sets `justEnded = true` at `p >= 1` -> `settling = true` -> `fullLayout()` + next-frame `.gesturing` clear. |
| **`inertia` end** | `up()` -> `startGesture()` | `frame()` sets `justEnded = true` at `elapsed >= 400ms` -> `settling = true` -> `fullLayout()` + next-frame `.gesturing` clear. |
| **`fitAll`** | Discrete step | Cancels `fly`/`inertia`, calls `setFitAll()`, calls `requestSettle()` -> `fullLayout()` + next-frame `.gesturing` clear. |
| **`flyToRegion`** | Calls `flyTo(...)` | Handled identically to `fly` (and immediate `requestSettle()` under `reduceMotion`). |
| **`resize`** | Width change `> 40px` or height/small resize | Width change calls `start()` -> `fullLayout()` + `scheduleClearGesturing()`. Height/small resize calls `scheduleSettle(120)` when idle; `needsFullLayout()` also checks `layW !== innerWidth \|\| layH !== innerHeight` so resizes mid-gesture settle on gesture end. |
| **Focus changes (`openTopic`, `closeTopic`, hover)** | `drawLinks()`, `openTopic()`, `closeTopic()` | `drawLinks()` runs `fullLayout()` + `scheduleClearGesturing()` if idle and layout/unculling is stale; `closeTopic()` also calls `requestSettle()` to re-cull any off-screen previously connected icons. |
| **`pointercancel` / window `blur`** | Any interrupted gesture | `pointercancel` routes through `up()`; `blur` clears pointers/inertia and calls `requestSettle()` whenever `isMoving \|\| isGesturing \|\| zoomUnculled \|\| needsFullLayout() \|\| spreadDirty`. |

---

## Raster Size Arithmetic (760 × 1000 Tablet, DPR = 2.5)

### World Box Constants (from `web/src/data/map.json`)

- `CELL = 170`, `GUT = 14`, `GRID = 120`, `GRID_PAD = 2160`, `TITLE_PAD = 60`
- Region floor extents: `x ∈ [0, 2746]` (cols 0..15), `y ∈ [0, 2194]` (rows 0..12)
- `#ground` viewBox: `gx = -2160`, `gy = -2160`, `gx2 = 4920`, `gy2 = 4440` -> **`gw = 7080`, `gh = 6600`** (`maxSide = 7080`)
- `#titlelayer` viewBox: `tx0 = -60`, `ty0 = -60` -> **`tw0 = 2866`, `th0 = 2314`** (`maxSide = 2866`)

### Camera Bounds & Zoom Limits on `760 × 1000`

- Isometric extents (`C = cos 30° ≈ 0.866025`, `S = sin 30° = 0.5`):
  - `u0 = (736 - 2194) * C ≈ -1262.67`, `u1 = 2746 * C ≈ 2378.11` -> `u1 - u0 ≈ 3640.77`
  - `v0 = (0 + 184) * 0.5 - 120 = -28`, `v1 = (2746 + 1826) * 0.5 + 50 = 2336` -> `v1 - v0 = 2364`
- `fitS = max(0.08, min((760 - 64) / 3640.77, (1000 - 170) / 2364)) = min(0.19117, 0.35110) ≈ 0.1912`
- **Minimum zoom**: `minS = max(0.05, fitS * 0.7) ≈ 0.1338`
- **Maximum zoom**: `maxS = 1.6`
- **Baked scale caps (`MAX_RASTER_PX = 8000`, `DPR = 2.5`)**:
  - `#ground` cap: `8000 / (7080 * 2.5) = 8000 / 17700 ≈ 0.4520`
  - `#titlelayer` cap: `8000 / (2866 * 2.5) = 8000 / 7165 ≈ 1.1165`

### Layer Dimensions in Device Pixels (`DPR = 2.5`)

| Zoom state | Scale `s` | Layer | `bakedS` | Relative scale `s / bakedS` | Intrinsic CSS size (px) | Raster size in device px (`× 2.5`) | Uncompressed RGBA (full layer) |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| **Previous (buggy)** | any | `#ground` | `1.0000` | `s` | `7080 × 6600` | **`17,700 × 16,500`** | ~1,168 MB (tiles dropped at min zoom) |
| **Previous (buggy)** | any | `#titlelayer` | `1.0000` | `s` | `2866 × 2314` | **`7,165 × 5,785`** | ~166 MB |
| **Minimum zoom (`minS`)** | `0.1338` | `#ground` | `0.1338` | `1.000` | `947.4 × 883.2` | **`2,369 × 2,208`** | ~20.9 MB |
| **Minimum zoom (`minS`)** | `0.1338` | `#titlelayer` | `0.1338` | `1.000` | `383.5 × 309.7` | **`959 × 774`** | ~3.0 MB |
| **Fit all (`fitS`)** | `0.1912` | `#ground` | `0.1912` | `1.000` | `1353.5 × 1261.7` | **`3,384 × 3,154`** | ~42.7 MB |
| **Fit all (`fitS`)** | `0.1912` | `#titlelayer` | `0.1912` | `1.000` | `547.9 × 442.4` | **`1,370 × 1,106`** | ~6.1 MB |
| **Maximum zoom (`maxS`)** | `1.6000` | `#ground` | `0.4520` (capped) | `3.540` | `3200.0 × 2983.1` | **`8,000 × 7,458`** | Tiled; only visible `1900 × 2500` viewport tiles rasterized |
| **Maximum zoom (`maxS`)** | `1.6000` | `#titlelayer` | `1.1165` (capped) | `1.433` | `3200.0 × 2583.7` | **`8,000 × 6,459`** | Tiled; only visible `1900 × 2500` viewport tiles rasterized |

At minimum zoom (`s = 0.1338`), the entire `#ground` + `#titlelayer` footprint drops from **~334 MP (~1,334 MB)** to **~6.0 MP (~24 MB)** (~56× smaller), with both layers at relative scale `1.000` and well under 4096 device px per side—guaranteeing the whole map remains visible and crisp on a `760 × 1000` DPR 2.5 tablet. At maximum zoom (`s = 1.6`), both layers are strictly capped at `8000` device px on their longest side, and because only a small fraction of the map intersects the `1900 × 2500` device-px viewport, Chrome's tiled compositor only rasterizes visible tiles.
