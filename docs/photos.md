# Photos

The site shows stand-in photos from Wikimedia Commons until real ones go here. Real photos of SG Cleaning's own work are the single biggest improvement the site can get.

| Slot | Where it shows | What to photograph | Shape |
|---|---|---|---|
| `hero` | Home page, top, full width | A room you've just deep cleaned, in daylight: empty, bright, floor visible | Landscape, at least 2400px wide |
| `kit` | Home page, stage 3 "We bring everything" | Your team with its machines at a job (from behind or side-on, no faces needed) | 4:3 landscape |
| `kitchen` | Services page, Kitchen & bathroom | A kitchen hob and counter, or a bathroom, right after a clean | 16:9 landscape |

**How to swap one in:**
1. Save the file here, e.g. `public/photos/hero.jpg`.
2. In the page, replace that slot's `<img>` `src`/`srcset` with `/photos/hero.jpg`, and update `width`, `height` and `alt`.
3. Remove the matching stand-in credit from the footer in `src/layouts/Base.astro`.

Before/after pairs are worth collecting too: they could become their own section later.
