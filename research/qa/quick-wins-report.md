# Quick Wins & Sharing — QA Report

Implemented the six learner quick wins and site-wide sharing features for the Astro site in `web/`.

## What Changed

### New files
- `web/src/scripts/chrome/progress.ts` — Shared `localStorage` state helpers (all wrapped in `try/catch`) for learned topic IDs (`mapofai:learned`) and recently viewed topic IDs (`mapofai:recent`, max 6), plus a `mapofai:learned` window event to keep all UI surfaces in sync.
- `web/src/scripts/chrome/shortcuts.ts` — Global `?` keyboard shortcuts glass dialog (`/` search, arrows pan, `+`/`−` zoom, `←`/`→` previous/next topic, `Esc` close, `?` this help) with focus management, Esc/✕/backdrop dismissal, and `openShortcuts()` export for touch users.
- `web/src/scripts/chrome/share.ts` — Site-wide sharing controller using `navigator.share({ title, text, url })` when available and falling back to a viewport-clamped glass popover with **Copy link** (`navigator.clipboard` + `"Link copied"` toast) and X/Twitter, LinkedIn, WhatsApp, Reddit, and Email links (`target="_blank" rel="noopener"`). Builds absolute URLs from `location.origin` with exact topic/home copy.

### Modified files
- `web/src/layouts/Base.astro` — Imported `scripts/chrome/shortcuts` and `scripts/chrome/share` on every page.
- `web/src/components/TopBar.astro` — Added the `#top-share` share icon button next to search on every page.
- `web/src/scripts/chrome/search.ts` — Shows up to 6 `"Recently viewed"` topics from `mapofai:recent` when the search field is focused and empty; indexes only `[role="option"]` items so keyboard navigation skips the heading.
- `web/src/scripts/map.ts` —
  - First-visit hint pill lifecycle backed by `mapofai:hinted`, dismissing on `✕`, first pan (drag, pinch, trackpad pan, arrow pan), or first tap.
  - Updates `mapofai:recent` on every `openTopic`.
  - Syncs `.learned` class on map icons and card progress on load and `mapofai:learned` events.
  - Wires card **Mark as learned**, **Share**, and **‹ Previous / Next ›** buttons (stepping through same-region topics in data order with wrap-around via `mapApi.openTopic`).
  - Handles `ArrowLeft` / `ArrowRight` topic stepping while the card is open and focus is not in an input.
  - Extends `window.mapApi` with `getRegionProgress`, `clearLearned`, and `getSelectedTopic`.
- `web/src/scripts/card.ts` — Renders `"<Region> · X of Y learned"` in `#creg`, syncs `#clearn` state, updates `#cprev` / `#cnext` metadata, and exports `updateCardProgress`.
- `web/src/scripts/chrome/bottombar.ts` — Displays live `"done/total"` progress beside each region in the Regions popover, adds `"Clear learned progress"` (with `confirm`) to the Settings popover, and adds a `"?"` button to the bottom bar to open the shortcuts overlay.
- `web/src/pages/index.astro` — Added `#hint` pill markup, card action row (`#clearn`, `#cshare`), card pager (`#cprev`, `#cnext`), and CSS for the hint pill, yellow `✓` learned badge on map icons, region progress counts, settings action, and `?` button.
- `web/src/pages/topic/[id].astro` — Added `"✓ Mark as learned"` toggle button, `"Share"` button, live region learned progress in the header, same-region Previous/Next links at the bottom (wrapping around in data order), and client script recording `mapofai:recent` on page load.
- `web/src/styles/global.css` — Added styles for the top-bar share button (mobile-safe at 375px), `"Recently viewed"` search header, shared `.act-row`/`.act-btn` and `.pager`/`.pager-btn` controls, shortcuts dialog, share popover, and `"Link copied"` toast (including reduced-motion and coarse-pointer fallbacks).

---

## How to Test Each Feature

### 1. First-visit hint (map page)
1. Clear `localStorage` (or remove `mapofai:hinted`) and load `/`.
2. Verify a glass pill appears above the bottom bar reading: `Drag to explore · Tap a topic · ⚙ to customise · ? for shortcuts` with a `✕` button.
3. Click `✕` → pill disappears and `localStorage.getItem('mapofai:hinted') === '1'`. Reload `/` and verify it stays hidden.
4. Remove `mapofai:hinted`, reload `/`, and drag/pan the map → pill disappears and stays dismissed on reload.
5. Remove `mapofai:hinted`, reload `/`, and tap/click any topic → pill disappears and stays dismissed on reload.
6. Check at 375px width that the pill wraps cleanly without clipping or overlapping the bottom bar.

### 2. Previous / Next in the card & on `/topic/[id]`
1. On `/`, click any topic to open its card. Scroll to the bottom and verify `‹ Previous` and `Next ›` buttons are shown.
2. Click `Next ›` repeatedly through all topics in that region: verify order matches `map.json` for that region, the camera flies to each topic, and clicking `Next ›` on the last topic wraps to the first.
3. Click `‹ Previous` on the first topic in a region and verify it wraps to the last topic in that region.
4. With the card open (and focus outside any input), press `ArrowRight` and `ArrowLeft` → verify it steps through topics in the same region and moves the camera. Close the card and verify `ArrowLeft`/`ArrowRight` pan the map again.
5. Open a full topic page (e.g. `/topic/transformers`), scroll to the bottom, and test the `‹ Previous` and `Next ›` links across the region boundary to confirm wrap-around.

### 3. Mark as learned
1. Open a topic card on `/` and click `✓ Mark as learned`:
   - Button updates to `✓ Learned` with yellow highlight (`aria-pressed="true"`).
   - Card header updates to `<Region> · 1 of N learned`.
   - The topic's icon on the map shows a small yellow `✓` badge.
   - `localStorage.getItem('mapofai:learned')` contains the topic ID.
2. Open the **Regions** popover in the bottom bar → verify `1/N` appears beside that region and `0/M` beside others.
3. Reload `/` → verify the yellow `✓` badge, card state, and Regions counts persist.
4. Open `/topic/<id>` for that topic → verify the button shows `✓ Learned` and toggling it off updates `localStorage` and the header progress count. Navigate back to `/` and verify the badge is removed.
5. Mark a few topics as learned, open the `⚙` Settings popover, click **Clear learned progress**, cancel the confirm dialog (verify nothing clears), then click again and accept confirm → verify all badges clear, Regions popover shows `0/N`, and an open card updates immediately.

### 4. Recently viewed in search
1. Clear `mapofai:recent` and focus the search input (`/` or click) → verify no empty dropdown opens.
2. Open 3 topics on `/` and visit 4 different `/topic/<id>` pages (7 total).
3. Focus the empty search box on `/`, `/timeline`, `/topics`, and `/topic/<id>`:
   - Verify `"Recently viewed"` appears with the 6 most recently opened topics in reverse chronological order (no duplicates).
   - Use `ArrowDown` / `ArrowUp` and `Enter` to select a recent topic (opens card on `/`, navigates to `/topic/<id>` on other pages).
   - Type a query and verify normal search results replace the recent list; clear the input and verify `"Recently viewed"` returns.

### 5. "?" shortcuts overlay
1. On `/`, `/timeline`, `/topics`, and `/topic/<id>`, press `?` (Shift+`/` on US keyboards) when not focused in an input → verify the glass dialog opens listing all 6 shortcuts (`/`, arrows, `+`/`−`, `←`/`→`, `Esc`, `?`).
2. Focus the search input and type `?` → verify the dialog does NOT open.
3. Close the dialog via `Esc`, via `✕`, and by clicking the backdrop; verify focus returns to the previous element and pressing `Esc` does NOT also close an open topic card underneath.
4. On `/` (including at 375px mobile width), tap the `?` button in the bottom bar → verify the dialog opens cleanly.

### 6. Share
1. Check that the share icon button appears next to search in the top bar on `/`, `/timeline`, `/topics`, and `/topic/<id>`, and fits cleanly on one row at 375px (and hides while mobile search is expanded).
2. On a desktop browser (where `navigator.share` is unavailable):
   - Click the top-bar share button on `/` with no topic open → verify popover opens; click **Copy link** → verify `"Link copied"` toast appears and clipboard holds `<origin>/`. Inspect share links for X/Twitter, LinkedIn, WhatsApp, Reddit, and Email: verify all have `target="_blank" rel="noopener"` and include `"Map of AI — an illustrated map of the whole AI field"`.
   - Open a topic card on `/` and click the top-bar share button OR the card's **Share** button → verify shared URL is `<origin>/topic/<id>` and text is `"<Topic name>: <one-liner> — explore it on Map of AI"`.
   - Open `/topic/<id>` and test both the top-bar share button and the page's **Share** button → verify URL is `<origin>/topic/<id>` and text matches the topic format.
   - Test keyboard navigation (`ArrowDown`/`ArrowUp`/`Esc`) in the share popover and verify popover stays within viewport bounds at 375px.
3. On a mobile device / browser supporting `navigator.share`, tap any share button and verify the native share sheet opens with the expected `title`, `text`, and `url` (and cancelling it does not open the fallback popover).
