# UI Polish Report

Completed all four sections from `research/briefs/ui-polish.md` without running shell commands.

> **Notes to follow up on**
> - **Placeholder URL:** `PORTFOLIO_URL` in `web/src/scripts/chrome/share.ts` is set to the placeholder `https://curiousworld.example` — replace it with the real portfolio URL before launch.
> - **Deleted module stub:** Because shell commands were disallowed and no file-deletion tool is available, `web/src/scripts/chrome/progress.ts` has been emptied to an `export {};` stub with zero imports anywhere in the repo. You can safely delete the file (`rm web/src/scripts/chrome/progress.ts`).
> - **Build check:** Run `npm run build` inside `web/` to verify the Astro build and TypeScript check.

---

## What changed

### 1. Removed "Mark as learned" completely (kept recently viewed)
- **`web/src/scripts/chrome/recent.ts`** *(new)*: Extracted `RECENT_KEY`, `getRecent()`, and `pushRecent()` so recently viewed topics continue working without touching or reading `mapofai:learned`.
- **`web/src/scripts/chrome/progress.ts`**: Emptied to a stub (`export {};`) with all imports removed across the codebase.
- **`web/src/scripts/chrome/search.ts`**: Switched import from `./progress` to `./recent`.
- **`web/src/scripts/card.ts`**: Removed `learned`, `regionDone`, and `regionTotal` from `CardMeta`, removed `updateCardProgress()`, and set `#creg` directly to the region name.
- **`web/src/scripts/map.ts`**: Removed `progress` imports (switched to `pushRecent` from `./chrome/recent`), `regionProgress()`, `syncLearned()`, the `#clearn` click listener, and `getRegionProgress` / `clearLearned` from `window.mapApi`.
- **`web/src/pages/index.astro`**: Removed the `#clearn` button in the topic card and removed `.it.learned .lift::after`, `.rg-item .rg-prog`, and `.st-danger` styles.
- **`web/src/pages/topic/[id].astro`**: Removed the `#tlearn` button, `· N of M learned` header count, `data-region-name` / `data-region-ids`, and all `progress` imports/listeners; kept `pushRecent`, Share, and Previous/Next.
- **`web/src/scripts/chrome/bottombar.ts`**: Removed `LEARNED_EVENT`, region `done/total` progress spans, and the "Clear learned progress" settings action.

### 2. Better-integrated mobile UI (`max-width: 640px`) + tablet check (`641–1024px`)
- **`web/src/scripts/chrome/sheet.ts`** *(new)*: Added a reusable bottom-sheet component (`createSheet`, `closeActiveSheet`) and swipe-down gesture helper (`attachSwipeToClose`) with rounded top corners (`24px`), drag handle, dimmed backdrop, and closing via handle tap, swipe down, backdrop tap, or `Esc`.
- **`web/src/scripts/chrome/shortcuts.ts`**: Exported `SHORTCUTS` and `buildShortcutsList()` so the desktop shortcuts dialog and mobile More sheet share one source of truth.
- **`web/src/scripts/chrome/bottombar.ts`**:
  - On phones (`<= 640px`), the bottom bar shows only `Regions ▾`, `⌖` (fit), `🔥` (hot), and `☰ More` (zoom `−`/`+`, scale note, `⚙`, and `?` are hidden on phones).
  - Tapping `Regions ▾` on phones opens a full-width Regions bottom sheet instead of a floating popover.
  - Tapping `☰ More` opens one scrollable bottom sheet with **Map** (all 5 settings toggles synced live with the desktop popover + Reset layout), **Help** (touch how-to note + shortcuts list), and **Share** (the shared Share panel component, including the Curious World credit link at the bottom).
  - Resizing across `640px` closes open popovers/sheets cleanly.
- **`web/src/pages/index.astro` & `web/src/scripts/map.ts`**:
  - Updated the mobile topic card (`#card`) to match the bottom-sheet style: full width at the bottom edge, `24px` top corners, drag handle (`#card-handle`), swipe-down-to-close (`attachSwipeToClose`), scrollable `#card-scroll` body, and Previous/Next as a sticky footer row (`.pager`).
  - Adjusted the hint pill (`#hint`) on phones to sit above the bottom bar (`bottom: calc(70px + env(safe-area-inset-bottom, 0px))`) with touch-appropriate copy so it never overlaps the bar.
  - On tablets (`641px–900px`), hid the scale note and one separator so the desktop bottom bar stays single-row without wrapping, and right-aligned `.st-menu` so it never clips past the right viewport edge.

### 3. Scrollbars kept inside rounded shapes
- **`web/src/styles/global.css`**:
  - Scoped `::-webkit-scrollbar-track` margins to each rounded scroll container so the thumb stays on the straight edge and never pokes past curved corners:
    - `.card`, `.sc-dialog`: `margin-block: 24px`
    - `.results`, `.rg-menu`, `.st-menu`: `margin-block: 20px`
    - `.share-pop`: `margin-block: 18px`
    - `.sheet-body`, `.card-scroll`: `margin-block: 8px 14px`
    - `.eras`: `margin-inline: 22px`
  - Used a `12px` scrollbar track with `border: 3px solid transparent; background-clip: content-box` on the thumb plus `8px` inner padding on `.results`, `.rg-menu`, and `.st-menu` so the thumb never touches container edges.
  - Preserved `.is-scrolling` auto-hide behavior and added all scroll containers (`.card-scroll`, `.sheet-body`, `.sc-dialog`, `.share-pop`, `.eras`, etc.) to Firefox's `scrollbar-width: thin` / `scrollbar-color` auto-hide rules.
- **`web/src/pages/timeline.astro`**: Removed `scrollbar-width: none` and `.eras::-webkit-scrollbar { display: none }` so `.eras` uses the auto-hiding thin scrollbar inset by `margin-inline: 22px`.

### 4. Redesigned Share component & Curious World portfolio links
- **`web/src/scripts/chrome/share.ts`**:
  - Exported `PORTFOLIO_URL = 'https://curiousworld.example'` at the top of the file (guarded browser init with `typeof window !== 'undefined'` so Astro pages can import it during build).
  - Built reusable `buildSharePanel()` used by the desktop popover, mobile Share fallback sheet, and mobile More sheet:
    - 4-column grid of `44px` circular buttons with `20px` monochrome inline SVG glyphs and labels underneath: **Copy link**, **X**, **LinkedIn**, **WhatsApp**, **Reddit**, **Email**, and **More…** (only shown when `navigator.share` is available). Uses a `var(--yellow)` hover/focus tint instead of brand colours.
    - Read-only truncated URL input + **Copy** button showing the `"Link copied"` toast.
    - Thin divider followed by `"Made by Curious World →"` opening `PORTFOLIO_URL` in a new tab with `rel="noopener"`.
  - On phones (`<= 640px`), clicking Share calls `navigator.share` directly when available, otherwise opens the redesigned Share panel as a bottom sheet. On desktop/tablet (`> 640px`), opens the redesigned glass popover.
- **`web/src/components/TopBar.astro`**: Updated `#top-share` `aria-haspopup` to `"dialog"`.
- **`web/src/pages/topic/[id].astro`**: Added a `"Made by Curious World →"` credit footer below the topic card linking to `PORTFOLIO_URL` (`target="_blank" rel="noopener"`), and updated `#tshare` `aria-haspopup` to `"dialog"`.
- **`web/src/styles/global.css`**: Added styles for `.share-pop`, `.sh-panel`, `.sh-grid`, `.sh-btn`, `.sh-circle`, `.sh-link`, `.sh-url`, `.sh-copy-btn`, `.sh-credit`, and mobile `.sheet-*` components (including `prefers-reduced-motion` and `coarse-ui` rules).

---

## How to test

1. **Build & delete stub**
   - Delete `web/src/scripts/chrome/progress.ts`.
   - Run `npm run build` and `npm run preview` (or `npm run dev`) inside `web/`.

2. **Learning tracking removed**
   - In DevTools Application → Local Storage, leave an existing `mapofai:learned` entry (e.g. `["transformers"]`) and reload `/`:
     - Verify `mapofai:learned` is still untouched in storage.
     - Confirm no `✓` badges appear on map icons.
     - Open a topic card and a `/topic/<id>` page: confirm there is no "Mark as learned" button and no `· N of M learned` count in the header; confirm Previous/Next and Share still work.
     - Open **Regions**: confirm no `3/12` progress counts appear.
     - Open **Settings** (`⚙` on desktop, **More → Map** on mobile): confirm "Clear learned progress" is gone while the 5 toggles and "Reset layout" remain.
     - Visit a topic, then focus the top search input while empty: confirm **Recently viewed** still populates.

3. **Mobile UI (`<= 640px`, e.g. 375×812 and 320×568)**
   - Confirm bottom bar shows only `Regions ▾`, `⌖`, `🔥`, and `☰ More` (no `−`, `+`, `⚙`, `?`, or scale note).
   - Confirm the first-visit hint pill (clear `mapofai:hinted` to re-trigger) sits cleanly above the bottom bar without overlapping it.
   - Tap `Regions ▾`: verify it slides up as a full-width bottom sheet with `24px` rounded top corners, drag handle, and dimmed backdrop. Test closing via handle tap, swipe down, backdrop tap, and `Esc`, and tapping a region to fly to it.
   - Tap `☰ More`: verify one scrollable bottom sheet with **Map** (5 toggles + Reset layout), **Help** (touch note + shortcuts), and **Share** (icon grid + link field + `Made by Curious World →`). Verify toggling settings updates the map immediately.
   - Tap a topic icon: verify the topic card opens as a bottom sheet with matching radius and drag handle, a sticky Previous/Next footer row while scrolling the body, and closes cleanly on swipe down (from handle or top of scrolled content), handle tap, `✕`, map tap, or `Esc`.

4. **Desktop (`> 1024px`) & Tablet (`641px–1024px`, e.g. 768×1024 and 680×900)**
   - On desktop, confirm the full bottom bar (`−`, `+`, `⌖`, paper scale note, `Regions ▾`, `⚙`, `?`, `🔥 Hot right now`) and floating popovers work as before (minus learned items).
   - On 641–900px tablets, confirm the bottom bar stays single-row with no overflow, `.st-menu` stays within the right viewport edge, and the hint pill doesn't overlap the bar.

5. **Rounded scrollbars (Chromium/WebKit & Firefox)**
   - Scroll inside: desktop `.card`, mobile `.card-scroll`, `.results` (search dropdown), `.rg-menu`, `.st-menu`, `.sheet-body` (More & Regions sheets), and `.eras` on `/timeline` at `<= 900px`.
   - Confirm scrollbars are hidden at rest, appear while scrolling (`.is-scrolling`), fade out after ~900ms, never poke into curved corners, and have breathing room from container edges.

6. **Share & portfolio links**
   - **Desktop (`> 640px`):** Click Share in top bar, topic card, and `/topic/<id>`. Verify the popover shows round `44px` monochrome icon buttons (`Copy link`, `X`, `LinkedIn`, `WhatsApp`, `Reddit`, `Email`, plus `More…` only when `navigator.share` exists) with yellow hover tint, truncated read-only URL + `Copy` button + `"Link copied"` toast, and divider + `"Made by Curious World →"` opening `https://curiousworld.example` in a new tab (`rel="noopener"`).
   - **Phone (`<= 640px`):**
     - When `navigator.share` is available, tapping top-bar Share invokes the native share sheet directly.
     - When `navigator.share` is unavailable (e.g. DevTools desktop emulation with `navigator.share` undefined), tapping Share opens the Share panel as a bottom sheet.
   - Confirm the `"Made by Curious World →"` link also appears at the bottom of the More sheet and at the bottom of `/topic/<id>` pages.
