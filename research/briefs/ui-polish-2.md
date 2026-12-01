# Brief: UI polish round 2

You are editing the Astro site in `web/`. **Do not run shell commands.** When you finish, write `research/qa/ui-polish-2-report.md` covering:
- what changed, with files
- how to test it

Keep the code compact and in the existing style.

## 1. Floating cards on mobile (not edge-to-edge sheets)

The last change turned the mobile topic card, the More panel and the Regions panel into full-width bottom sheets stuck to the screen edges. The user prefers the earlier **floating card** look. On screens of 640px and narrower:
- All three panels float: `left:12px; right:12px; bottom:12px` (above the bottom bar where relevant).
- All corners are fully rounded, using `var(--r-panel)`.
- They keep the drag handle and swipe-down-to-close.
- `max-height` is about 70vh, with internal scroll.

The code is in `web/src/scripts/chrome/sheet.ts`, `web/src/pages/index.astro` and `web/src/styles/global.css`.

## 2. Bring back the frosted glass on mobile

A flicker fix replaced `backdrop-filter` with solid white on touch devices. That rule is in `global.css` (`@media (pointer: coarse), (hover: none)` and `html.coarse-ui`). Restore the frosted look on touch devices, but make it cheaper:
- `backdrop-filter: blur(14px) saturate(160%)` with background `rgba(255,255,255,.62)`.
- Only while the map is actively being dragged or pinched (`#stage.drag` or `#stage.moving`), add a class on `<html>` from `map.ts`, such as `html.map-moving`. Under that class, the `.top`, `.bottom` and `.card` panels switch to `backdrop-filter:none; background:rgba(255,255,255,.88)`.
- Add a short `transition: background-color .2s` so the switch isn't jarring.

Keep every other flicker fix in place.

## 3. Real brand icons in Share

In `web/src/scripts/chrome/share.ts`, replace the X, LinkedIn, WhatsApp and Reddit glyphs with the official Simple Icons paths (CC0) saved in `research/data/brand-icons/{x,linkedin,whatsapp,reddit}.svg`:
- Copy each `<path d>` inline (viewBox `0 0 24 24`, `fill="currentColor"`).
- Keep the ink colour, and on hover show the brand colour: WhatsApp `#25D366`, Reddit `#FF4500`, LinkedIn `#0A66C2`, X `#000`.
- Keep the Copy link, Email and More… icons as they are.

## 4. Custom fire icon instead of the 🔥 emoji

Wherever 🔥 is used, replace it with an inline SVG flame that matches the illustrated icon style:
- an ink `#1d1d1b` rounded outline, about 1.6px stroke, round joins
- an orange `#FF8A3D` outer flame and a yellow `#FFD23F` inner flame, no gradient
- an 18px viewBox `0 0 24 24`

This covers the Hot button (`web/src/scripts/hot.ts`) and any "HOT" badge spots on the map, list and topic pages that use the emoji. Put the SVG in one exported constant, `FIRE_SVG`, in `hot.ts`, and reuse it.

## 5. A body font that matches the hand-drawn style

Headings stay Patrick Hand SC. The plain system sans-serif (`--ui`) feels off next to them, so switch the UI and body font to **Nunito**, a rounded, friendly and very legible font:
- Add it to the Google Fonts link in `web/src/layouts/Base.astro` (weights 400, 600, 700; `display=swap`).
- Set `--ui: 'Nunito', -apple-system, 'Segoe UI', system-ui, sans-serif` in `global.css`.
- Adjust any sizes that now look too small or large: Nunito runs slightly wide, so check the top bar at 375px for overflow.
- The OG image generator (`web/src/pages/og/[id].png.ts`) can keep its current font.

## 6. List page on mobile (`web/src/pages/topics.astro`)

- **Remove the region filter chips entirely**, including "All regions" and the 14 region pills. They take a whole screen on mobile. Keep the text search field, and the region section headings in the list itself.
- **Make each topic row on mobile match the desktop layout:** the name and one-liner on the left, and the "See on map" action as a compact element on the right of the row, vertically centred.
  - On mobile, use a small round 36px icon button with a map-pin or ⌖ glyph and `aria-label="See <name> on map"`, instead of wrapping the text pill under the description.
  - On desktop, keep the "See on map" pill.
- Make sure the row stays tidy with long names: the name wraps, and the button stays right-aligned.
- Remove any now-unused filter JS.
