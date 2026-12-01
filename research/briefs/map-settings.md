# Brief: map settings panel for learners

You are editing `web/src/scripts/map.ts`, `web/src/scripts/chrome/bottombar.ts`, `web/src/pages/index.astro` and, if needed, `web/src/styles/global.css`. **Do not run shell commands.** Append a report to `research/qa/nav-fixes-report.md` under the heading "Part 3".

## Goal

Learners can customise the map the way they like when studying.

## Settings button

Add a ⚙ "Map settings" button to the bottom bar, after Regions. It opens a small glass popover built the same way as the Regions popover:
- above the bar
- on mobile it is `position:fixed; left:12px; right:12px` and moved to `document.body`, exactly like `.rg-menu` is now
- keyboard accessible, and closes on Escape or an outside tap

## Options

Persist every option in `localStorage` under the key `mapofai:settings`, wrapped in try/catch so the map works without storage.

1. **Show topic names.** On by default. When off, hide `.lbl` on all icons except the focused or selected one and its linked icons.
2. **Show section names.** On by default. Toggles the painted region titles (`#titlelayer`).
3. **Rearrange icons.** Off by default.
   - When on, the user can drag any visible icon to a new spot. Use a mouse drag on desktop, or a long-press of 350ms then drag on touch (reuse the existing nudge code).
   - The connections follow the icon.
   - Positions are saved per topic id, as offsets in floor units (not screen pixels) so they survive zoom and pan, in `localStorage` `mapofai:layout`.
   - This works whether or not something is selected.
   - Show a subtle dashed outline on icons while this mode is on.
   - When off, the existing behaviour stays: temporary nudge only while selected, reset on deselect.
4. **Spread connected topics when focused.** On by default. Toggles the automatic `spreadFocus`.
5. **Reduce motion.** Default: follow `prefers-reduced-motion`. Stops the bob animation and fly animations.
6. **Reset layout.** A button that clears saved icon positions, after a `confirm()`.

## Constraints

- Panning and pinch zoom must keep working in every mode.
- A tap must still select.
- Sticky selection must stay.
- No regressions on mobile at 375px or tablet at 768px.
- Keep the code style compact, matching the existing code.
