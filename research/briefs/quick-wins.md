# Brief: learner quick wins and sharing

You are editing the Astro site in `web/`. **Do not run shell commands.** When you finish, write `research/qa/quick-wins-report.md` with:
- what changed, with files
- how to test each feature

## Files
- `web/src/scripts/map.ts`: engine. Uses `window.mapApi` and `openTopic(id)`; deep links use `#t=<id>`.
- `web/src/scripts/card.ts`: `fillCard()` fills the side card.
- `web/src/pages/index.astro`: card markup (`#card`) and styles.
- `web/src/scripts/chrome/search.ts`: site-wide search in the top bar.
- `web/src/scripts/chrome/bottombar.ts`: bottom bar, Regions and settings popovers.
- `web/src/pages/topic/[id].astro`: full topic pages.
- `web/src/components/TopBar.astro`, `web/src/layouts/Base.astro`, `web/src/styles/global.css`.
- Data: `web/src/data/map.json` (`regions`, `topics`; each topic has `id`, `name`, `region`).

## Style rules
- Keep the look: glass pills, Patrick Hand headings (`var(--hand)`), UI font (`var(--ui)`), yellow `var(--yellow)` accents.
- Make everything keyboard accessible and mobile-safe at 375px.
- Wrap all `localStorage` access in try/catch.
- Keep code compact.

## Features

### 1. First-visit hint (map page)
- Show a small glass pill once, near the bottom bar: "Drag to explore · Tap a topic · ⚙ to customise · ? for shortcuts", with a ✕.
- It dismisses on ✕, or on the first pan or tap.
- Remember the dismissal in `mapofai:hinted`.

### 2. Previous / Next in the card
In the map card, add "‹ Previous" and "Next ›" buttons at the bottom.
- They step through topics of the **same region**, in data order, and wrap around.
- They call `mapApi.openTopic(id)`, so the camera follows.
- On the map page, ArrowLeft and ArrowRight do the same while the card is open and focus is not in an input.
- Add the same previous/next links on `/topic/[id]` pages.

### 3. Mark as learned
- Add a "✓ Mark as learned" toggle button in the card and on topic pages.
- Store learned ids in `mapofai:learned`.
- Learned topics show a small yellow ✓ badge on their map icon.
- Show progress per region:
  - in the Regions popover, "3/12" beside each region
  - in the card header, "Region · 3 of 12 learned"
- Add "Clear learned progress" to the settings popover, with a confirm.

### 4. Recently viewed in search
- When the search field is focused and empty, show the last 6 opened topics as "Recently viewed".
- Store them in `mapofai:recent`, updated on every `openTopic` and on topic page load.

### 5. "?" shortcuts overlay
Pressing `?` (when not typing) opens a small glass dialog listing the shortcuts:
- `/` search
- arrows pan
- `+` and `−` zoom
- `←` and `→` previous and next topic
- `Esc` close
- `?` this help

Requirements:
- It closes with Esc or ✕.
- It works on every page. Put it in a new `web/src/scripts/chrome/shortcuts.ts`, imported from `Base.astro`.
- Add a small "?" button in the bottom bar on the map page, so touch users can open it.

### 6. Share
The goal is that people can send others to the website.
- In the top bar, add a share button with a share icon, next to the search, on every page.
- In the map card and on topic pages, add a "Share" button.

Behaviour:
- Use `navigator.share({title, text, url})` when available, which covers mobile.
- Otherwise open a small glass popover with:
  - "Copy link", which uses `navigator.clipboard` and shows a "Link copied" toast
  - share links for X/Twitter, LinkedIn, WhatsApp, Reddit and Email, all opening in a new tab with `rel="noopener"`

What gets shared:
- **Top-bar share:** the current page. On the map, if a topic is open, share `/topic/<id>` (it has a nice OG image). Otherwise share the site home.
- **Card / topic-page share:** that topic, using `/topic/<id>`.

Build absolute URLs from `location.origin`. Text: "<Topic name>: <one-liner> — explore it on Map of AI", or "Map of AI — an illustrated map of the whole AI field" for the home page.
