# Brief: mobile and map polish fixes

You are editing an Astro site. Code is in `web/`. **Do not run any shell commands**, because they will be denied. Only read and edit files. When you finish, append a short report to `research/qa/mobile-fixes-report.md` covering:
- what you changed, with file and line
- anything you could not do

Key files:
- `web/src/scripts/map.ts`: the map engine. Pointer handling is around lines 155–170. Note that `pointerdown` returns early when the press starts on an icon (`.sz`).
- `web/src/pages/index.astro`: the map page styles: `.bottom` bar, `.rg-menu` regions popover, `.card`, `.tile`.
- `web/src/scripts/chrome/bottombar.ts`: builds the bottom bar and the Regions popover.
- `web/src/styles/global.css`: the `.glass` style and shared tokens.
- `research/scripts/build_map.py`: `scatter()` (around line 108) places topic icons inside each region tile. It keeps `v >= 0.66` clear for the painted section name.

## Fixes

1. **Panning on mobile**
   - A one-finger drag must always pan the whole map, even when the finger starts on an icon. Only treat it as a tap (open the topic) if the finger moved less than about 8px.
   - Double-tap then drag must also pan the map. It must not select text, zoom the browser page, or get stuck.
   - Two-finger pinch still zooms.
   - Make sure `touch-action:none` and `user-select:none` are set on the stage, and that clicks on icons still open cards on desktop.

2. **Icons must never sit on or near a section heading**
   - In some regions the icons overlap or touch the painted section name.
   - In `scatter()`, make the protected band for the name bigger and apply it to every tile shape. This covers one-cell tiles, where the name sits at the bottom, and tall or wide tiles.
   - Also keep a clear margin around the name: at least about half a cell of empty space between the heading and any icon, including the icon's label.
   - If a tile is too crowded, shrink the spacing between icons rather than letting them invade the heading.
   - The heading text and position are set in `map.ts` (title layer, `#gtitles`). Check that both files use the same band.

3. **Bottom bar on mobile**
   - The thick white outline and the wide wrapped pill look bad.
   - Make a slimmer, more compact version for screens of 640px and below:
     - a single row that never wraps
     - no white border (a very subtle hairline or a shadow only)
     - smaller buttons, about 34px
     - the 🔥 Hot button shown as just the icon on mobile
   - It must fit at 360px width with a 12px side gutter.
   - Keep the desktop look unchanged.

4. **Regions popover goes off screen on mobile**
   - On narrow screens the `.rg-menu` dropdown overflows the viewport.
   - Make it fixed-positioned above the bottom bar, spanning `left:12px; right:12px`, with `max-height` of about 55vh and internal scroll.
   - It must never cross the screen edges.
   - Keep the desktop version as it is.

5. **Borders too heavy on mobile**
   - Region tile strokes (`--tw`, set in `map.ts` line ~75) and the glass panel borders look too thick on phones.
   - Scale the tile stroke thinner on small screens (about 1–1.4px max under 640px).
   - Reduce glass borders and shadows on mobile in `global.css` and `index.astro`.

Keep changes minimal and in the existing code style. Do not change the content data or the icons.
