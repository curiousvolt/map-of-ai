# Brief: compositor-only pan and zoom (definitive fix for the mobile and tablet flicker)

You are a senior browser-graphics engineer. **Do not run shell commands.** Edit:
- `web/src/scripts/map.ts`
- `web/src/pages/index.astro`
- `web/src/styles/global.css`

When you finish, write `research/qa/compositor-pan-report.md`.

## Measured facts (from a frame-by-frame trace)

- On every pan or pinch frame, `draw()` calls `setAttribute('transform', matrix(...))` on the SVG groups `#gm` and `#gtitles`. Those groups sit inside full-screen SVGs (`#ground` and `#titlelayer`).
- `#ground` contains a 17000×17000 rect filled with an SVG `<pattern id="sea">` (grid lines).
- `draw()` also rewrites `transform` on every visible `.it` icon.
- So each frame forces a **full re-raster** of the full-screen SVG layers, including the pattern, plus the icon layer. On phones and tablets the rasteriser falls behind and shows blank or stale tiles. The user sees this as whole-screen flicker after zooming in and dragging.
- `html.map-moving` swaps the glass panels between `backdrop-filter: blur` and solid white on every gesture start and end. That swap is itself a visible flash.

## Required design

Make panning, and the pinch gesture itself, **compositor-only**. No element should need re-rastering while the user drags.

1. **One world layer for the floor.**
   - Put the region tiles, the sea grid and the painted titles in floor coordinates inside one `<svg>` element.
   - Size that svg to the map's floor bounding box plus a margin, with a `viewBox` matching those floor coords.
   - Apply the camera as a **CSS** transform on that svg element: `style.transform = matrix(C*s, S*s, -C*s, S*s, ox', oy')`, adjusted for the box origin. Set `will-change: transform` on it.
   - The inner `<g>` no longer gets a per-frame transform attribute.
   - The title layer must still paint above the icons. Either keep it as a second svg with the same CSS transform and higher z-index, or use the same approach.
2. **Sea grid.**
   - Drop the 17000-unit pattern rect.
   - Either draw the grid lines as plain `<path>` lines covering only the map bounds plus a margin, inside the world svg,
   - or draw them as a CSS background on `#stage` that does not change during a pan.

   The look must stay the same: faint white lines on the blue sea, following the floor axes.
3. **Icons.**
   - Keep icons as a flat HTML layer (they must never skew).
   - During a **pan**, do not touch individual icons. Move the whole `#icons` container with one CSS `translate3d(dx, dy, 0)` equal to the camera offset change since the last full layout.
   - Recompute icon positions (a full layout) only when the scale changes, at the end of a gesture or fly, or when the culling margin is exceeded.
   - Culling: use a generous margin, about one screen, and only re-cull on a full layout, not every pan frame. That way icons don't pop in at the edges during small drags.
4. **Pinch.**
   - During a pinch, apply the scale change compositor-only: a CSS transform on the world svg and on the `#icons` container, scaled around the pinch centre.
   - When the pinch ends, do a single full layout at the final scale, so the vector content re-rasters crisply once.
   - Same for wheel zoom bursts and fly animations: one transform per frame, and a full layout when they end.
5. **Lines (`#links`).** They may stay as a separate screen-space svg, redrawn only when focus changes or on a full layout. During a pan, move it with the same container translate as `#icons`. A simple way to do this is to put `#links` inside a wrapper that moves together with `#icons`.
6. **Glass panels.**
   - Remove the `html.map-moving` blur and solid swap entirely.
   - Keep `backdrop-filter: blur(14px) saturate(160%)` constant on touch devices.
   - Give the panels their own layer (`transform: translateZ(0)`) so they don't invalidate the map.
7. **Keep every feature working:**
   - sticky selection, and hover focus on desktop
   - focus spread and nudge, and rearrange mode with saved layout
   - the settings panel, inertia, wheel and trackpad, keyboard
   - deep links `#t=`, `flyToRegion`, `fitAll`, the hot mode
   - the culling and label rules (the `.far` class with hysteresis)
   - the mobile sheets
   - `window.mapApi` and the `map:ready` event, unchanged
8. **Remove any dead code** left over from the old per-frame approach.

Explain in the report how a pan frame now touches only one or two CSS transforms.
