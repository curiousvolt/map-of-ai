# Brief: remove learning tracking, integrate the mobile UI, fix scrollbars, redesign share

You are editing the Astro site in `web/`. **Do not run shell commands.** When you finish, write `research/qa/ui-polish-report.md` covering:
- what changed, with files
- how to test it

Keep the existing look: glass pills, Patrick Hand headings, `var(--yellow)` accents. Keep the code compact.

## 1. Remove "Mark as learned" completely

The home page is for exploring, not tracking. Tracking may come back later as a separate feature. Remove all of the following:
- the "✓ Mark as learned" button in the map card and on `/topic/[id]` pages
- the ✓ badges on map icons
- the "3/12" progress counts in the Regions menu
- "· N of M learned" in the card header
- "Clear learned progress" in settings
- `web/src/scripts/chrome/progress.ts` and its imports
- `getRegionProgress` and any other learned APIs on `mapApi`

Leave the `mapofai:learned` localStorage key alone; just stop reading it.

Keep these: Previous/Next, recently viewed, shortcuts, share, the hint, and settings.

## 2. Better-integrated mobile UI (max-width 640px)

Right now the mobile bottom bar has −, +, ⌖, Regions, ⚙, ? and 🔥 as separate small buttons, and each popover feels bolted on. Redesign it for phones:

**Bottom bar:**
- It shows only: `Regions ▾`, a `⌖` (fit) button, `🔥` (hot), and a single `☰` / "More" button.
- Zoom −/+ is not needed on touch, because people pinch.

**"More" bottom sheet:**
- It slides up from the bottom edge, full width, with rounded top corners of about 24px, a drag handle, and a solid-ish glass background.
- It is one scrollable sheet with clear sections:
  - **Map:** the settings toggles (show topic names, show section names, rearrange icons, spread connected topics, reduce motion) and a Reset layout button
  - **Help:** the shortcuts content, plus a short "how to use" note for touch
  - **Share**: the share options, which are the same component as in section 4
- Close it with the handle, a swipe down, a tap on the dimmed backdrop, or Esc.

**Regions on mobile:** open as the same style of bottom sheet, not a floating popover.

**Topic card on mobile:** it is already a bottom panel; make it match the sheet style:
- the same radius and handle
- swipe down to close
- Previous/Next as a sticky footer row inside the card

**Hint pill:** it should not overlap the bar.

Desktop (above 640px) keeps the current bar and popovers, minus the learned bits. On tablets of 641–1024px, also check that nothing overflows.

## 3. Scrollbars must stay inside rounded shapes

In rounded scroll containers (`.card`, `.results`, `.rg-menu`, `.st-menu`, the new sheets, and `.eras` on the timeline), the WebKit scrollbar thumb runs into the curved corners and pokes outside the shape. Fix it:
- Add `::-webkit-scrollbar-track { margin-block: <about the corner radius, e.g. 20px> }` scoped to these containers, so the thumb stays on the straight part.
- Add a little inner padding so the thumb never touches the edge.
- Keep the auto-hide behaviour (`.is-scrolling`) from `global.css`. Make sure the Firefox thin scrollbar also looks right.

## 4. Share: icon layout plus a portfolio link

Redesign the share popover (`web/src/scripts/chrome/share.ts` and its styles). Use the same component inside the mobile sheet. It should contain:
- **A row or grid of round icon buttons, each with its label underneath:** Copy link, X, LinkedIn, WhatsApp, Reddit, Email, and "More…" (native `navigator.share`, shown only when available).
  - Use simple inline SVG glyphs for each: monochrome ink, 20px, inside 44px circles.
  - Don't use brand colours; use a hover tint instead.
- **A link field** showing the URL being shared (read-only, truncated) with a Copy button, and a "Link copied" toast.
- **Below a thin divider, a "Made by" row:** "Made by Curious World →" linking to the creator's portfolio, opening in a new tab with `rel="noopener"`.
  - Put the URL in one exported constant, `PORTFOLIO_URL`, at the top of `share.ts`.
  - Use `https://curiousworld.example` as a placeholder for now, and say so in your report.
  - Also add a small "Curious World" credit link in the More sheet and at the bottom of the topic pages.

On phones, the top-bar share button should open the native share sheet directly when available. Otherwise it opens this panel as a bottom sheet.
