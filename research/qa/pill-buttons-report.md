# Pill Buttons Report

All interactive buttons and button-like controls across `web/src` were audited against `research/briefs/pill-buttons.md` and updated to `border-radius: 999px` (with slight horizontal padding adjustments where needed so text is not cramped inside pill ends).

## Selectors Changed

### `web/src/styles/global.css`
- `.pager-btn` (line 68): changed `border-radius: 16px` to `border-radius: 999px`, and `padding: 9px 14px` to `padding: 9px 18px` (covers Previous / Next buttons on both the topic card and topic pages).
- `.sh-circle` (line 92): changed `border-radius: 50%` to `border-radius: 999px` (round icon buttons in the share panel).

### `web/src/pages/index.astro`
- `.hint` (line 83): changed `border-radius: 22px` to `border-radius: 999px`, and `padding: 7px 10px 7px 15px` to `padding: 7px 10px 7px 16px` (hint pill).
- `.sheet .rg-item, .sheet .st-item` (line 104): changed `border-radius: 16px` to `border-radius: 999px`, and `padding: 10px 14px` to `padding: 10px 16px` (Regions and More sheet list rows / toggle rows).
- `.st-reset` (line 113): changed `border-radius: 14px` to `border-radius: 999px` (Reset layout button in both the desktop settings menu and mobile More sheet).

## Checklist Verification

- **Topic card:** Share (`.act-btn`), "Open full page" (`.btn`), and connected-topic chips (`.chip`) were already `999px`; Previous / Next (`.pager-btn`) updated to `999px`.
- **Share panel:** Round icon buttons (`.sh-circle`) updated to `999px`; link field (`.sh-link`), Copy button (`.sh-copy-btn`), and Curious World link (`.sh-credit a`) were already `999px`.
- **More sheet:** Toggle rows (`.sheet .st-item`), Reset layout (`.st-reset`) updated to `999px`; toggle switches (`.st-sw`) and embedded Share panel controls are `999px`.
- **Shortcuts dialog:** Keycaps (`.sc-list kbd`) kept at `border-radius: 8px`; close button (`.sc-close`) is `999px`.
- **Top bar:** Search (`.s-field input`, `.s-toggle`) and share (`.top-share`) left unchanged at `999px`.
- **List page (`web/src/pages/topics.astro` & `web/src/components/topics/TopicFilter.astro`):** Search field (`.tf-input`), region jump chips (`.chip`), topic title links (`.tp-main h3 a`), and map-pin buttons (`.tp-item .tp-map`) are `999px`.
- **Topic pages (`web/src/pages/topic/[id].astro`):** Share (`.act-btn`), chips (`.chip`), source links (`ul.src a`), CTA (`.btn`), credit link (`.t-credit a`) were `999px`; Previous / Next (`.pager-btn`) updated to `999px`.
- **Timeline (`web/src/pages/timeline.astro`):** Era bar links (`.eras a`) and topic chips (`.chips a`) are `999px`.
- **Hint pill, toast, and hot button:** Hint pill (`.hint`) updated to `999px`; hint dismiss button (`.hint-x`), toast (`.toast`), and hot button (`.hot-toggle` in `web/src/scripts/hot.ts`) are `999px`.
