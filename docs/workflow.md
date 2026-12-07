# Development workflow

How a change goes from an idea to the live site. Nothing reaches production without passing the tests.

```
branch → build locally → test → pull request → CI + Vercel preview → review → merge → production
```

## 1. Start a branch

```bash
git switch main && git pull
git switch -c <short-name-for-the-change>
```

## 2. Build locally

```bash
npm run dev
```

Opens the site at http://localhost:4321 and reloads as you edit.

Where things live:

| What | Where |
|---|---|
| Phone, WhatsApp, email, hours, areas, services and checklists | `src/config/site.ts` |
| Pages | `src/pages/` (`index`, `services`, `contact`) |
| Shared nav and footer | `src/layouts/Base.astro` |
| Booking form | `src/components/BookingForm.astro` and its logic in `src/lib/whatsapp.ts` |
| Styles | `src/styles/site.css` (page rules) on top of `tokens.css` and `base.css` (Hallmark) |
| Facts the site may claim | `docs/brief.md` |
| Design rules | `design.md` |

## 3. Test

```bash
npm test
```

Runs, in order:
1. `npm run check`: Astro and TypeScript type check.
2. `npm run test:unit`: Vitest unit tests for the booking logic and the site config.
3. `npm run test:e2e`: Playwright tests in Chrome, at desktop (1440×900) and mobile (375×812) sizes. They cover pages, navigation, the booking form, links, accessibility (axe) and horizontal scroll.

**Design check (local only, before each pull request that changes how a page looks).** With `npm run dev` running:

```bash
for r in "" services contact; do node ~/.agents/skills/hallmark/scripts/sloplint.mjs src/pages src/styles/site.css src/layouts src/components --genre editorial --render --url http://localhost:4321/$r; done
```

Fix every FAIL on a `localhost` line. Two static FAILs are known false alarms, because the checker reads one folder at a time and Astro splits pages, layouts and styles into separate folders:
- **34**, `overflow-x: clip`: it's in `src/styles/site.css`.
- **76**, photo credits: they're in the footer, in `Base.astro`.

## 4. Open a pull request

```bash
git push -u origin HEAD
gh pr create --fill
```

- **GitHub Actions** (`.github/workflows/ci.yml`) runs the type check, unit tests, build and end-to-end tests. If the end-to-end tests fail, the Playwright report is attached to the run.
- **Vercel** posts a preview link on the pull request. Open it on your phone as well as your computer.

## 5. Merge

When CI is green and the preview looks right, merge the pull request. Vercel deploys `main` to production automatically.

`main` is protected: a pull request can't be merged until CI passes.

## Before launch: replace the placeholders

- **Real phone, WhatsApp number, email and hours:** `src/config/site.ts`, every value marked `TODO`.
- **Real photos:** save them over the stand-ins in `src/assets/photos/`, then point each slot at its file (see `docs/photos.md`).
- **Site address:** `site` in `astro.config.mjs` is `https://sg-cleaning.vercel.app`. Change it when a custom domain is added.
