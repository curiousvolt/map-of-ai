# Brief: fix the map flicker on tablets (hard bug)

You are a senior web graphics engineer. **Do not run shell commands**, because they are denied. Read the code, reason it through carefully, and edit the files. When you finish, write `research/qa/tablet-flicker-report.md` covering:
- the root causes you found
- what you changed
- how the user should verify the fix

## Symptom

On an Android tablet (a Samsung Note-class device, about 760px wide, in landscape and portrait), the map flickers after the user zooms in, and especially when they then drag even slightly. Phones are mostly fine. Desktop is fine.

## Already tried, and not enough

- The camera no longer re-fits on height-only resizes.
- Icons use 2D `translate()` with no `will-change`.
- Off-screen icons are set to `display:none`.
- The bob animation pauses while moving (`#stage.moving`).
- `touch-action:none` is set on html and body for the map page.

## Files

- `web/src/scripts/map.ts`: the engine.
  - `draw()` sets the floor matrix on the SVG groups `#gm` and `#gtitles`, and positions every `.it` icon with `translate(...) scale(z)`.
  - It also draws links into `#links` with innerHTML on every frame while focused.
  - It calls `spreadFocus()`, which uses getBoundingClientRect, on every frame.
- `web/src/pages/index.astro`: the map page structure and styles:
  - `#ground` and `#titlelayer` are full-screen SVGs
  - `#icons` is an HTML layer
  - `.card`, `.bottom` and `.top` are `.glass` panels with `backdrop-filter: blur(22px) saturate(180%)`
- `web/src/styles/global.css`: `.glass`.

## Suspects to investigate (verify each in the code and fix the real ones)

1. **Backdrop-filter over a moving scene.** Large blurred glass panels re-blur every frame while the map moves, and on Android Chrome this is a known flicker source. Fix: while the map is moving (`#stage.moving` or `.drag`), or always on coarse-pointer tablets, swap the blur for a near-opaque background. Use `@media (pointer:coarse)` or a class on html.
2. **Scaling icons by `scale(z)` every frame.** This forces raster at a new scale each frame, so the images flash or go blurry. Options:
   - quantise z to steps during a gesture and settle to the exact value at the end
   - or size the images with CSS width and height instead of scale
3. **Full-screen SVGs with a huge matrix transform at high zoom.** Raster tiles get invalidated. Consider:
   - putting `#ground` and `#titlelayer` on their own stable compositor layer (`transform: translateZ(0)` on the svg element, with the matrix applied to the inner `g`)
   - `contain: strict` on `#stage`
   - text-rendering and shape-rendering hints during motion
4. **Layout thrash.** `spreadFocus()` calls getBoundingClientRect on every frame and is interleaved with style writes, and `#links` is rebuilt with innerHTML on every frame. Read all values first, then write. Skip `spreadFocus` while a gesture is in progress, and recompute it once on gesture end.
5. **Pinch math.** Check that two-pointer pinch can't produce NaN or Infinity, or oscillate between frames. That means checking the zoom clamp and the centroid jump when a finger is lifted. Make sure there is exactly one `requestAnimationFrame` per frame and no direct `draw()` call from event handlers.
6. **The `.far` class toggling labels around z = 0.8** during a pinch. Add hysteresis.

## Constraints

Keep all existing features working:
- sticky selection
- the tap threshold
- nudge and rearrange (long-press)
- the settings panel
- inertia
- the wheel and trackpad behaviour
- the mobile layout

The code style is compact.
