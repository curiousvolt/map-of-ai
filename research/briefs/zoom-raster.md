# Brief: fix the missing map and icons and the flicker when zooming on tablets

You are a senior browser-graphics engineer. **Do not run shell commands.** Edit `web/src/scripts/map.ts` and `web/src/pages/index.astro`. When you finish, write `research/qa/zoom-raster-report.md`.

## Status

Compositor-only panning now works: panning no longer flickers. But on a real Android tablet:
- **A.** When zooming in or out, some icons go missing.
- **B.** When fully zoomed out, the **entire map disappears**.
- **C.** Zooming in and out flickers. Plain panning is fine.

## Root causes (confirmed in the code)

1. `#ground` and `#titlelayer` are given an intrinsic size of the full floor box in floor units (`ground.setAttribute('width', gw)` and the like; several thousand px). They also have a **permanent** `will-change: transform` in `index.astro` (line ~49). Chrome rasters a `will-change: transform` layer once, at a fixed scale, and does not re-raster on later scale changes. At a DPR of about 2.5, that is a texture many thousands of device px across. When zoomed out, the whole layer is visible, so every tile is needed. That exceeds the tablet's GPU memory and texture limits, so the tiles are dropped and the map vanishes (B). Re-rasterising these huge layers during zoom causes the flicker (C).
2. During a pinch or zoom, `#overlay` (icons) is just scaled. Culling was decided at the last full layout with a margin around the *old* viewport, so zooming out reveals icons that were `display:none` (A). Also check that a full layout runs after **every** zoom end: pinch end, wheel debounce end, +/- buttons, fly end, fitAll, and flyToRegion.

## Required fixes

1. **Bounded raster size for the world layers.**
   - Give `#ground` and `#titlelayer` an intrinsic CSS size equal to their **on-screen size at the current baked scale**: width = `gw * bakedS` (and likewise for height), with the viewBox unchanged.
   - The CSS transform then only carries the *relative* scale `s / bakedS` plus the translation.
   - On every full layout (gesture end), re-bake: `bakedS = s`, update width and height, and reset the relative scale to 1. Chrome then re-rasters crisply once, at the right size.
   - Clamp so that `gw * bakedS * devicePixelRatio` never exceeds about 8000 device px per side. If it would, cap `bakedS` there (slightly soft at extreme zoom-in is fine). Chrome tiles large layers, so only visible tiles cost memory.
2. **`will-change` only during gestures.**
   - Remove the permanent `will-change: transform` from `#ground`, `#titlelayer` and `#overlay`.
   - Add it via a class (for example `#stage.gesturing`) when a pan, pinch, wheel burst or fly starts.
   - Remove it on the next frame after the gesture-end full layout, so Chrome re-rasters at the new scale instead of keeping a stale one.
3. **Icons never missing during a zoom.**
   - When a zoom gesture starts (pinch, wheel or fly), make sure every icon that could become visible is laid out. Either skip culling for the duration of the zoom, or use a margin of the viewport divided by the minimum possible scale ratio.
   - Do a full layout with normal culling when the zoom ends.
   - Panning keeps the existing margin-based culling, but if a pan exposes the edge of the laid-out area, trigger a full layout on that frame.
4. **Full layout on every zoom end.** Audit every path: pinch end (including when one finger lifts), wheel bursts (debounce of about 120ms), the zoom buttons, fly and inertia end, fitAll, flyToRegion, resize, and focus changes.
5. **Fully zoomed out must always show the whole map** on a 760×1000 tablet at DPR 2.5. Explain the arithmetic in the report: the layer sizes in device px at the minimum zoom and at the maximum zoom.

Keep everything else working as it does now:
- compositor-only pan, with no per-frame icon or SVG writes during a pure pan
- selection, focus spread and nudge, rearrange, settings, deep links, the sheets
- the mapApi contract
