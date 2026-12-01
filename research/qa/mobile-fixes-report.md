# Mobile and map polish fixes report

## What changed

- `web/src/scripts/map.ts`:
  - Lines 75–76: scaled `--tw` tile stroke width to `0.9px–1.35px` when `innerWidth <= 640` (desktop `1px–2.4px` unchanged).
  - Lines 158–193 & 211–214: allowed `pointerdown` to start panning even on `.sz` icons, added an 8px drag threshold (`dragged` / `suppressClick`) so drags pan and taps (`< 8px`) still open cards, added `blur` state cleanup and `dblclick`/`dragstart` `preventDefault()` so double-tap-drag never selects text, zooms the page, or gets stuck.
- `web/src/pages/index.astro`:
  - Line 27: added `user-select:none;-webkit-user-select:none;-webkit-touch-callout:none` on `#stage`.
  - Line 37: added `touch-action:none` on `.sz`.
  - Lines 68–80: updated `.rg-menu .rg-item` selector with button base styles; under `@media (max-width:640px)`, made `.bottom` a non-wrapping single row with `34px` buttons, icon-only `.hot-toggle`, subtle hairline/shadow instead of white border, and made `.rg-menu` `position:fixed; left:12px; right:12px; bottom:62px; max-height:55vh`.
  - Line 96: reduced `.card` shadow, padding, and side gutters on `@media (max-width:640px)`.
- `web/src/scripts/chrome/bottombar.ts`:
  - Lines 52–81: added `syncMenuParent()` to move `#rg-menu` to `document.body` on `<= 640px` so `position:fixed` is relative to the viewport (not trapped by `.bottom`'s `transform`/`backdrop-filter`), and updated the `pointerdown` outside-click check to include `menu`.
- `web/src/scripts/hot.ts`:
  - Lines 43–44: wrapped `"Hot right now"` in `<span class="hot-lbl">` and added `aria-label="Hot right now"` so the label can be hidden on mobile.
- `web/src/styles/global.css`:
  - Line 64: reduced `.glass` border opacity and box-shadow under `@media (max-width:640px)`.
- `research/scripts/build_map.py`:
  - Lines 108–140: updated `scatter()` to compute the protected heading band from `map.ts` (`#gtitles`) geometry plus a clear margin (`>= 0.5` cells for multi-cell top headings, bottom clearance for 1-cell tiles), initialize points within `[m, W - m] x [y_min, y_max]`, and shrink `r0` spacing based on usable area in crowded tiles.

## What could not be done

- Shell commands were not permitted by the brief, so:
  - `python -I research/scripts/build_map.py` was not run to regenerate `web/src/data/map.json`.
  - Typechecking, Astro build (`npm run build`), and mobile/desktop browser verification were not run.
