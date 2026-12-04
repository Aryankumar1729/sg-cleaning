# Design: SG Cleaning

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Narrative Workflow (the four stages of a deep clean)
- Theme: Editorial (catalog)
- Axes: light / display-condensed / chromatic-green · posture: restrained

## Tokens
`src/styles/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97% 0.007 86);  --color-paper-2: oklch(94% 0.010 86);  --color-paper-3: oklch(91% 0.012 84);
  --color-ink: oklch(16% 0.012 280);  --color-ink-2: oklch(29% 0.011 280);  --color-muted: oklch(48% 0.010 75);  --color-rule: oklch(85% 0.009 85);
  --color-accent: oklch(49% 0.130 152);  --color-accent-ink: oklch(98% 0.005 88);  --color-focus: oklch(52% 0.135 152);
  --font-display: "Bricolage Grotesque", ui-sans-serif, sans-serif;  --font-body: "Source Serif 4", ui-serif, Georgia, serif;
  --radius-card: 0;  --radius-pill: 0;  --rule-hair: 1px;  --rule-heavy: 4px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`. Page rules live in `src/styles/site.css`.

## Type
- Heads: Bricolage Grotesque 800 at `"wdth" 75, "opsz" 96`, sentence case, never serif, never italic.
- Reading text and leads: Source Serif 4 400.
- Labels, nav, buttons, captions: Bricolage Grotesque 500 at `"opsz" 12`, sentence case, untracked.

## Controls
- Primary: ink fill, paper text, square, 48px tall. One per page (inverted to paper on the ink band).
- Secondary: 1px ink outline, same size.
- Inputs: square, 52px, 1px muted border, ink on focus with the green focus ring.

## Surfaces
- A 4px ink rule opens a section; 1px hairlines part rows. No boxes, no shadows, no rounded corners.
- Depth is a paper step (`--color-paper-2` well). One ink band per page at most two.
- Green is a signal only: focus ring, link hover, text selection. Never a fill or a band.

## Motion
- Character: still. State changes only (hover colour, tab underline); no reveals, nothing on scroll.

## Exports
`src/styles/tokens.css` in this project.
