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
  --color-paper: oklch(100% 0 0);  --color-paper-2: oklch(97.2% 0.008 255);  --color-paper-3: oklch(94.5% 0.016 255);
  --color-ink: oklch(23% 0.05 268);  --color-ink-2: oklch(34% 0.045 266);  --color-muted: oklch(48% 0.03 262);
  --color-accent: oklch(37% 0.15 264);  --color-accent-deep: oklch(31% 0.13 264);  --color-accent-soft: oklch(93.5% 0.04 255);
  --color-navy: oklch(24% 0.11 258);  --color-navy-2: oklch(30% 0.13 257);  --color-blue: oklch(47% 0.19 256);  --color-sky: oklch(70% 0.13 245);
  --color-yellow: oklch(87% 0.17 95);  --color-on-yellow: oklch(22% 0.1 265);  --color-focus: oklch(55% 0.19 258);
  --color-royal: oklch(45% 0.17 260);  /* links and ticks only */
  --font-display: "Satoshi", ui-sans-serif, system-ui, sans-serif;  --font-body: "Satoshi", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 16px;  --radius-control: 10px;  --radius-sheet: 14px;  --radius-pill: 999px;
}
```
The spacing and type scales, easings and durations live in `tokens.css`. Page rules live in `src/styles/site.css`.

## Type
- One family, Satoshi (Fontshare, free for commercial use), loaded at 400, 500 and 700. Headings: 700, tight tracking (h1 -0.03em), sentence case, no final period.
- Body and labels: Satoshi 400, 500 for nav, buttons and labels. Sentence case, untracked.
- Top bar: navy, 76px, flush with the hero, a hairline under it and a soft shadow once the page scrolls. Logo and name (split by a hairline) on the left; Services and For businesses (its own page, `/business`) in the middle (the current page underlined in yellow); the phone number (from 1200px up) and a yellow "Book a clean" on the right. Under 896px the links and the phone number fold into a menu button; under 480px the name hides visually and the logo carries it.
- Brand in the header: the logo (`public/brand/logo.png`, white and yellow, only ever on navy), then "S.G Shine & Shield" in Satoshi 700 with "Cleaning Service" in soft white under it.

## Controls
- Primary: navy fill, white text, 48px, 10px radius. On navy grounds the action is yellow with navy text.
- Secondary: white with a hairline border, same size.
- Chips: pills with a plus that turns into a tick; checked chips fill with light blue.
- Inputs: 48px, 10px radius, muted border (3:1), instant blue focus ring (yellow on navy).

## Surfaces
- Plain white ground. Lists are rows split by hairlines (the services, the home service menu, the areas), not boxes. One tinted block per page at most (the closing band). Header and footer are navy.
- Only the message card and the hero's service sheet carry a shadow.
- Royal blue marks links and ticks; yellow is the one action on navy; navy fills the primary action on white.

## Hero and quick contact
- Home hero: flat navy (the owner's call after the second audit, replacing the earlier gradient), so the white service sheet is the one bright thing. White text, a yellow "Get a quote" and a ghost "Call". On the right, the service sheet: a white card listing what a home deep clean covers (the first six checklist items), the one bright thing on the page. The logo lives in the header and footer. The quote builder sits in its own section below.
- The round badge (`public/brand/badge.jpg`) appears once, in "Who we are", and as the browser icon.
- Footer: navy, four columns: the logo, full name and one paragraph; Quick links; Our services (six, each to its row on /services); Contact us (areas, email, phone, hours with yellow icons, then a yellow "Call now" and a ghost "WhatsApp"). A hairline, then the copyright and the stand-in photo credits. No social icons until there are real accounts.
- Quick contact: round WhatsApp (navy) and Call (white) buttons, 56px, fixed bottom right with a soft neutral shadow. They step aside while the hero, a form's send button or the footer's Call now and WhatsApp buttons are on screen.

## Content rules
- Short pages: a checklist stays closed behind "What’s included" until asked for.
- Icons: inline Lucide line icons (`src/components/Icon.astro`), one size per context, coloured by their text.

## Motion
- State changes only: hover colour, the plus-to-tick swap, the chevron turning. All under `prefers-reduced-motion` they go still.

## Exports
`src/styles/tokens.css` in this project.
