# Design: S.G Shine and Shield

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal · theme: custom (fresh redesign, 4 Dec 2026)
- Idea: tick what needs cleaning, and the WhatsApp message writes itself
- Signature: the tick. A ticked chip adds a service to the live message; checklist items use the same tick
- Axes: light / geometric-sans / chromatic-teal · posture: restrained

## Tokens
`src/styles/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(99.2% 0.006 175);  --color-paper-2: oklch(96.6% 0.024 175);  --color-paper-3: oklch(93.5% 0.036 175);
  --color-ink: oklch(27% 0.04 222);  --color-ink-2: oklch(38% 0.035 220);  --color-muted: oklch(48% 0.03 215);
  --color-accent: oklch(50% 0.105 182);  --color-accent-deep: oklch(42% 0.09 186);  --color-accent-soft: oklch(92% 0.055 178);
  --color-accent-ink: oklch(99.5% 0.004 175);  --color-focus: oklch(50% 0.13 205);
  --font-display: "Lexend", ui-sans-serif, system-ui, sans-serif;  --font-body: "Figtree", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 20px;  --radius-control: 12px;  --radius-pill: 999px;
}
```
The spacing and type scales, easings and durations live in `tokens.css`. Page rules live in `src/styles/site.css`.

## Type
- Headings: Lexend 300 (h1 and section heads) or 400 (card titles), sentence case, no final period. Never bold.
- Body and labels: Figtree 400, with 500 for nav, buttons and labels. Sentence case, untracked.
- Wordmark: Lexend 500 beside a teal circle with a tick.

## Controls
- Primary: teal fill, white text, 48px, 12px radius. One primary style everywhere.
- Secondary: white with a hairline border, same size.
- Chips: pills with a plus that turns into a tick; checked chips fill with mint.
- Inputs: 48px, 12px radius, muted border (3:1), instant teal focus ring.

## Surfaces
- White-mint ground; mint (`--color-paper-2`) for cards, tiles and the closing band.
- Only the message card carries a shadow. No borders plus shadows, no gradients, no glows.
- Teal marks actions, ticks and current states. It never paints a whole section.

## Hero and quick contact
- Home hero: a full-bleed photograph (`hero` slot) under a teal-ink scrim (`--color-scrim`), darkest on the left where the white text and chips sit. Only the message card is white on it.
- Quick contact: round WhatsApp (teal) and Call (white) buttons, 56px, fixed bottom right with a soft neutral shadow. They step aside while the hero or the booking form's send button is on screen.

## Content rules
- Short pages: a checklist stays closed behind "What’s included" until asked for.
- Icons: inline Lucide line icons (`src/components/Icon.astro`), one size per context, coloured by their text.

## Motion
- State changes only: hover colour, the plus-to-tick swap, the chevron turning. All under `prefers-reduced-motion` they go still.

## Exports
`src/styles/tokens.css` in this project.
