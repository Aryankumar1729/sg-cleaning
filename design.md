# Design: S.G Shine and Shield

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal · theme: custom (fresh redesign, 4 Dec 2026)
- Idea: tick what needs cleaning, and the WhatsApp message writes itself
- Signature: the tick. A ticked chip adds a service to the live message; checklist items use the same tick
- Axes: light / geometric-sans / chromatic-navy · posture: restrained
- Brand: S.G Shine and Shield Cleaning Service. Colours come from the owner's logo: navy, royal blue and yellow

## Tokens
`src/styles/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(99.4% 0.004 250);  --color-paper-2: oklch(96.6% 0.018 250);  --color-paper-3: oklch(93% 0.032 250);
  --color-ink: oklch(25% 0.08 264);  --color-ink-2: oklch(35% 0.07 264);  --color-muted: oklch(47% 0.045 260);
  --color-accent: oklch(37% 0.15 264);  --color-accent-deep: oklch(31% 0.13 264);  --color-accent-soft: oklch(93.5% 0.04 255);
  --color-navy: oklch(24% 0.11 258);  --color-navy-2: oklch(30% 0.13 257);  --color-blue: oklch(47% 0.19 256);  --color-sky: oklch(70% 0.13 245);
  --color-yellow: oklch(87% 0.17 95);  --color-on-yellow: oklch(22% 0.1 265);  --color-focus: oklch(55% 0.19 258);
  --font-display: "Lexend", ui-sans-serif, system-ui, sans-serif;  --font-body: "Figtree", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 20px;  --radius-control: 12px;  --radius-pill: 999px;
}
```
The spacing and type scales, easings and durations live in `tokens.css`. Page rules live in `src/styles/site.css`.

## Type
- Headings: Lexend 300 (h1 and section heads) or 400 (card titles), sentence case, no final period. Never bold.
- Body and labels: Figtree 400, with 500 for nav, buttons and labels. Sentence case, untracked.
- Brand in the header: the logo (`public/brand/logo.png`, white and yellow, only ever on navy), then "S.G Shine & Shield" in Lexend 500 with "Cleaning Service" in yellow under it.

## Controls
- Primary: navy fill, white text, 48px, 12px radius. On navy grounds the action is yellow with navy text.
- Secondary: white with a hairline border, same size.
- Chips: pills with a plus that turns into a tick; checked chips fill with light blue.
- Inputs: 48px, 12px radius, muted border (3:1), instant blue focus ring (yellow on navy).

## Surfaces
- White ground with a faint blue tint; light blue (`--color-paper-2`) for cards, tiles and the closing band. Header and footer are navy.
- Only the message card carries a shadow. No borders plus shadows, no gradients, no glows.
- Teal marks actions, ticks and current states. It never paints a whole section.

## Hero and quick contact
- Home hero: one blue gradient, deep navy behind the text opening to royal blue behind the logo, with a soft sky glow around the logo. White text, a yellow "Get a quote", and four see-through tiles for the kinds of work. The quote builder sits in its own section below.
- The round badge (`public/brand/badge.jpg`) appears once, in "Who we are", and as the browser icon.
- Quick contact: round WhatsApp (navy) and Call (white) buttons, 56px, fixed bottom right with a soft neutral shadow. They step aside while the hero or the booking form's send button is on screen.

## Content rules
- Short pages: a checklist stays closed behind "What’s included" until asked for.
- Icons: inline Lucide line icons (`src/components/Icon.astro`), one size per context, coloured by their text.

## Motion
- State changes only: hover colour, the plus-to-tick swap, the chevron turning. All under `prefers-reduced-motion` they go still.

## Exports
`src/styles/tokens.css` in this project.
