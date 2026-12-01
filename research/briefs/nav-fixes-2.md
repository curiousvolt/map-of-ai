# Brief: keep related icons readable when focused

You are editing `web/src/scripts/map.ts` and `web/src/pages/index.astro`. **Do not run any shell commands.** When you finish, append a report to `research/qa/nav-fixes-report.md` under the heading "Part 2".

## Problem

When a topic is selected (or hovered), it and its connected topics stay visible. Their labels (`.lbl`) and connection captions (`.cl`) are shown. If two of these icons sit close together, one icon or its label covers the other's text, so it can't be read.

This is worst on mobile, where icons are packed tightly on screen.

## Fix 1: automatic spread while focused

When the focus set (the selected or hot topic plus its linked topics) is shown:
- Run a quick screen-space collision pass over just those icons. Use each icon's box plus its label and caption box.
- Push overlapping ones apart with small temporary offsets, applied as an extra `translate` on the `.it` element.
- Animate the offsets with the existing `.4s var(--ease)` transition.
- Keep the offsets as small as possible, and never move an icon more than about 60px.
- The dotted lines must follow the offset positions, so draw them from the displaced points.
- When the focus clears, the offsets animate back to zero.
- Recompute on zoom and pan while focused, throttled to once per frame.

## Fix 2: let the user drag a focused icon apart

While a topic is selected, the user can drag any *visible focused* icon (the selected one or a linked one) to nudge it:
- with the mouse on desktop
- with a long-press of about 350ms and then a drag on touch

Rules:
- This moves only that icon's temporary offset, and its lines follow.
- A normal drag that starts on empty map, or on an icon when nothing is selected, still pans the map.
- A short tap still selects.
- Offsets reset when the selection clears. They are not saved.
- Clamp each offset to about 120px.

This must not break any of the following:
- the 8px tap threshold
- sticky selection
- inertia panning
- pinch zoom

## Test

Logically check this case: on a 375px-wide screen, select a topic whose connected topic sits right next to it. After this change, both labels must be readable, and dragging one icon must move only that icon.
