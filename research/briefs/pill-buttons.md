# Brief: consistent pill-shaped buttons everywhere

You are editing the Astro site in `web/`. **Do not run shell commands.** When you finish, write `research/qa/pill-buttons-report.md` listing every selector you changed.

## Rule

Every button and button-like control on the site must be **pill-shaped** (`border-radius: 999px`). That includes:
- links styled as buttons
- chips
- share actions
- Previous / Next
- Copy
- Reset layout
- search fields
- toggles
- the round icon-only buttons, which become circles; `999px` on a square box does this

No rounded-square buttons may remain. Search `web/src` for every `border-radius` value on interactive elements (`button`, `a.btn`, `.chip`, `[role=button]`, `input`, `select`, menu items) and set it to `999px`.

## What stays rounded rectangles

Only **panels and containers** keep their larger radius (`var(--r-panel)`, about 24–28px):
- the topic card
- sheets, popovers and menus
- list cards
- the shortcuts dialog
- the share panel

Items *inside* menus (for example the Regions list rows) should also be pills.

## Checklist (verify each in the code)

- **Topic card:** Share, Previous / Next (the sticky footer on mobile), "Open full page".
- **Share panel:** the round icon buttons (circles), the link field, and the Copy button.
- **More sheet:** the toggle rows' switches, Reset layout, and the Curious World link (if it's button-styled).
- **Shortcuts dialog:** keep the keycaps (`kbd`) as small rounded squares, since keycaps are not buttons. Its close ✕ is a circle.
- **Top bar:** search and share are already pills; leave them unchanged.
- **List page:** search field and map-pin buttons.
- **Topic pages:** all buttons and chips.
- **Timeline:** the era bar links and any buttons.
- **Hint pill, toast, and the hot button.**

Keep sizes, colours and spacing the same. Change only the shape, plus the padding a pill shape needs so its text isn't cramped.
