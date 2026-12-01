# List Page Simplification Report

## Changes Made
1. **`web/src/components/topics/TopicFilter.astro`**
   - Removed the `.glass` card wrapper styling (`border-radius`, `padding`) and the `"Filter topics"` `<label>` / `.tf-label` rule.
   - Left a single full-width pill `<input class="tf-input" type="search" aria-label="Search topics">` under the page intro.
   - Styled `.tf-status` as small muted text (`13px`, `#45453f`) and set it `hidden` by default.

2. **`web/src/pages/topics.astro`**
   - Updated the search script so `#tf-status` is only shown with `"Showing N of 160 topics."` while a query is typed and at least one topic matches (hidden when the query is empty or `0` results match, where `#tf-empty` is shown).
   - Replaced the `.tp-main` wrapper and dual text/icon `"See on map"` markup with a single pill `<a class="chip tp-map">See on map</a>` at all viewport widths.
   - Changed `.tp-item` to a CSS grid (`grid-template-columns: minmax(0, 1fr) auto; align-items: center;`) with the topic `<h3>` on row 1 left, `.tp-map` on row 1 right, and the description `<p>` spanning `grid-column: 1 / -1` on row 2.
   - Removed the mobile-only map-pin SVG icon and its `.tp-map-txt` / `.tp-map-ic` / `@media (max-width:640px)` icon-button CSS.

## Notes
- No shell commands were run, and `map.ts`, `index.astro`, and `global.css` were not modified.
