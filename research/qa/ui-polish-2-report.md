# UI Polish Round 2 Report

> Note: Per `research/briefs/ui-polish-2.md`, no shell commands or builds were executed; all changes were verified by code inspection.

## What Changed

### 1. Floating cards on mobile (`<= 640px`)
- **`web/src/styles/global.css`**: Updated `.sheet-backdrop`, `.sheet`, and `.sheet-body` so mobile sheets (`#rg-sheet`, `#more-sheet`, `#share-sheet`) render as floating cards (`position: fixed; left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px))`) with `border-radius: var(--r-panel)` on all corners, `max-height: 70vh` (`70dvh`), internal scrolling, and slide-out offset `translate3d(0, calc(100% + 24px), 0)`.
- **`web/src/pages/index.astro`**: Updated `@media (max-width:640px)` `.card` and `.card .pager` to float at `left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px))` with `border-radius: var(--r-panel)`, `max-height: 70vh` (`70dvh`), transparent `.pager` footer over the glass background, and `translate3d(0, calc(100% + 24px), 0)` when closed. Drag handle (`.card-handle` / `.sheet-handle`) and swipe-down-to-close (`web/src/scripts/chrome/sheet.ts`) remain unchanged.

### 2. Frosted glass restored on touch devices + `html.map-moving`
- **`web/src/scripts/map.ts`**: Added `isDragging` state alongside `isMoving` via `syncMapMoving()`, `setDragging()`, and `setMoving()` so `html.map-moving` is toggled on `<html>` whenever `#stage.drag` or `#stage.moving` is active (`pointerdown`, `pointermove`/camera motion, `pointerup`, `pointercancel`, `blur`).
- **`web/src/styles/global.css`**:
  - Changed `@media (pointer:coarse),(hover:none)` and `html.coarse-ui` `.glass` rules to `background-color: rgba(255,255,255,.62); backdrop-filter: blur(14px) saturate(160%); -webkit-backdrop-filter: blur(14px) saturate(160%)` (removing the opaque `.96` overrides on `.results`, `.sc-dialog`, `.share-pop`, `.sheet`).
  - Added `@supports not (backdrop-filter:blur(1px))` fallback after the coarse-UI rules.
  - Added `html.map-moving .top, html.map-moving .bottom, html.map-moving .card` to switch to `background-color: rgba(255,255,255,.88); backdrop-filter: none; -webkit-backdrop-filter: none`.
  - Added `transition: background-color .2s` to `.top` and `.sheet`.
- **`web/src/pages/index.astro`**:
  - Added `background-color .2s` transition on `.bottom`, `.card`, and `.card.open`.
  - Removed `.rg-menu, .st-menu` opaque `.96` override while preserving `.fl { animation: none }` and all existing map flicker fixes.

### 3. Real brand icons in Share
- **`web/src/scripts/chrome/share.ts`**: Replaced the X, LinkedIn, WhatsApp, and Reddit inline SVGs in `ICONS` with the Simple Icons `<path d="...">` data from `research/data/brand-icons/{x,linkedin,whatsapp,reddit}.svg` (`viewBox="0 0 24 24"`, `fill="currentColor"`). Kept Copy link, Email, and More… icons unchanged. Tagged the four brand links with `data-brand` and `--brand` (`#000` for X, `#0A66C2` for LinkedIn, `#25D366` for WhatsApp, `#FF4500` for Reddit).
- **`web/src/styles/global.css`**: Added `color .18s` transition on `.sh-circle` and `.sh-btn[data-brand]:hover .sh-circle` / `:focus-visible` styling to show `var(--brand)` on hover while keeping `var(--ink)` at rest.

### 4. Custom fire SVG icon (`FIRE_SVG`)
- **`web/src/scripts/hot.ts`**: Exported `FIRE_SVG` (18px `viewBox="0 0 24 24"`, `#1d1d1b` `1.6px` rounded outline, `#FF8A3D` outer flame, `#FFD23F` inner flame, no gradient) and used it in `#hot-toggle` instead of `\u{1F525}`.
- **`web/src/pages/topics.astro`**: Imported and reused `FIRE_SVG` inside `.tp-hot` badges (sized to `13px` via `.tp-hot svg`).

### 5. Nunito body/UI font
- **`web/src/layouts/Base.astro`**: Added `Nunito:wght@400;600;700` to the Google Fonts `<link>` (`display=swap`), keeping `Patrick Hand` and `Patrick Hand SC`.
- **`web/src/styles/global.css`**: Updated `--ui` to `'Nunito',-apple-system,'Segoe UI',system-ui,sans-serif`, slightly tightened mobile `.seg a` horizontal padding (`10px` at `<=640px`), and widened the compact top-bar breakpoint from `380px` to `@media (max-width:400px)` (`brand: 15.5px`, `.seg a: 7px 8px; 12.5px`) so Nunito fits cleanly without overflow at `375px` and narrow phone widths.

### 6. List page on mobile (`web/src/pages/topics.astro` & `web/src/components/topics/TopicFilter.astro`)
- **`web/src/components/topics/TopicFilter.astro`**: Removed the `regions` prop, `.tf-chips` container ("All regions" + 14 region pills), and unused chip CSS; updated reset button text to `Clear search`.
- **`web/src/pages/topics.astro`**:
  - Removed `regions` prop from `<TopicFilter />`, `data-region` from `.tp-region`, and unused region chip filter JS.
  - Kept topic rows horizontal on mobile (`<=640px`) with `.tp-main` wrapping (`flex: 1 1 auto; min-width: 0`) and `.tp-map` right-aligned (`flex: none`).
  - Rendered `.tp-map` as a `36px` circular map-pin SVG button on mobile (`<=640px`) with `aria-label="See <name> on map"`, keeping the `"See on map"` text pill on desktop (`>640px`).

## How to Test

1. **Build & typecheck** (from `web/`):
   - Run `npm run build` (and `npx astro check` if configured) to confirm zero Astro/TypeScript/CSS errors.
2. **Mobile floating cards & swipe-down (`<= 640px`, e.g. 375x812)**:
   - Open `/` and tap a topic: verify the topic card floats with `12px` left/right/bottom margins, all four corners rounded (`28px`), `max-height: 70vh`, internal scrolling, and swipe-down/handle-tap dismissal.
   - Open **Regions** and **More** from the bottom bar: verify both panels float identically (`12px` inset, all corners rounded, `70vh` max-height, drag handle, swipe-down and backdrop tap close).
3. **Touch frosted glass & map-moving fallback**:
   - In Chrome DevTools device emulation (touch / `pointer: coarse`) and on a mobile device, check `.top`, `.bottom`, `.card`, `#rg-sheet`, and `#more-sheet` at rest: verify translucent frosted glass (`blur(14px) saturate(160%)`, `rgba(255,255,255,.62)`).
   - Drag or pinch the map: verify `html.map-moving` is added to `<html>` during drag/inertia/fly animations, panels smoothly switch to `rgba(255,255,255,.88)` without `backdrop-filter`, and `html.map-moving` clears once settled.
4. **Share icons**:
   - Open the Share popover (desktop) and Share section in More (mobile): verify X, LinkedIn, WhatsApp, and Reddit use the official brand silhouettes in `--ink` at rest and highlight in `#000`, `#0A66C2`, `#25D366`, and `#FF4500` on hover/focus.
5. **Custom fire icon**:
   - Check the **Hot right now** button in the bottom bar on `/` (desktop & mobile) and **Hot** badges on `/topics`: verify the illustrated orange/yellow flame SVG renders cleanly with no 🔥 emoji.
6. **Nunito font & 375px top bar**:
   - Inspect computed `font-family` on body/UI text (`Nunito`) and headings (`Patrick Hand SC`).
   - Check the top bar at `375px`, `390px`, and `340px` widths: verify "MAP OF AI", "Map / Timeline / List", search button, and share button stay on one line with no horizontal overflow or clipping.
7. **List page (`/topics`)**:
   - Verify the text search input filters topics and sections, and no region filter chips appear.
   - At `375px` mobile width, verify each row keeps the title/description on the left and a `36px` round map-pin icon button centered on the right, including on topics with long names.
   - At `> 640px` desktop width, verify the `"See on map"` text pill renders as before.
