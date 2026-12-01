# Brief: simplify the List page (`web/src/pages/topics.astro`, plus any component it uses, e.g. `web/src/components/topics/TopicFilter.astro`)

**Do not run shell commands.** Only edit the list page and its own components and styles. Do NOT edit:
- `map.ts`
- `index.astro`
- `global.css`

When you finish, append a short report to `research/qa/list-simplify-report.md`.

1. **Search without a card.**
   - Remove the glass card around the search, along with its "Filter topics" label.
   - Keep just one plain pill search field under the page intro, full width up to the content width, with `aria-label="Search topics"`.
   - Keep the "Showing N of 160 topics" line as small muted text under the field, shown only while a query is typed.
   - Keep the existing search behaviour.

2. **The "See on map" action must look the same on mobile as on PC.**
   - Use the same pill "See on map" button at every width, not a separate mobile icon.
   - Lay out each topic row as a grid:
     - row 1: the topic name on the left and the "See on map" pill on the right, vertically centred with the name
     - row 2: the one-line description, spanning the full width
   - On mobile the button must sit beside the name, never pushed down to the bottom of the description.
   - Long names wrap, and the button stays right-aligned beside the first line of the name.
   - Use `align-items:center` on row 1.
   - Remove the mobile-only map-pin icon button and its CSS.
