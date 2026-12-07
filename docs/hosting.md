# Hosting

## Today
- **Live at:** https://sg-cleaning.vercel.app, on Vercel's free plan. Vercel builds `main` from GitHub `Aryankumar1729/sg-cleaning`; its project is named `s.g-shine_and_shield`.
- **Going live:** merging a pull request into `main` puts it on the live site within a couple of minutes. Every pull request also gets its own preview link.
- **The site is static:** `npm run build` writes plain files to `dist/`, and any static host can serve them.

## The move (planned)
Vercel's free plan is for personal sites, so the business site moves to **Cloudflare Pages** (free, business use allowed), on its own domain, with email at that domain from **Zoho Mail** (free plan).

**Only the domain is bought** (about ₹600 to ₹1,000 a year for a `.in`). Skip the registrar's hosting, website builder, email and SSL add-ons: Cloudflare and Zoho cover them.

### 1. Domain (owner)
1. Buy the domain with auto-renew on, in an account under the owner's own name and email.
2. Add it to a free Cloudflare account. At the registrar, replace the nameservers with the two Cloudflare gives.

### 2. Cloudflare Pages (owner connects, then hand over)
In Workers & Pages, choose Create, then Pages, then connect GitHub and pick `sg-cleaning`:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Output folder | `dist` |
| Production branch | `main` |
| Environment variable | `NODE_VERSION` = `22` |

Then, under Custom domains, add the bare domain and `www`, and redirect `www` to the bare domain.

### 3. Point the site at its domain (code, one line)
- In `astro.config.mjs`, set `site` to `https://yourdomain.in`.
- That one line updates canonical links, the share image address, `sitemap-index.xml` and `robots.txt`.

### 4. Email (owner, with Zoho's screen open)
- Sign up for Zoho Mail's free plan with the domain and create `hello@`.
- In Cloudflare DNS, add Zoho's records exactly as Zoho lists them: the verification TXT, the MX records, the SPF TXT, the DKIM TXT, plus a DMARC TXT (`v=DMARC1; p=none; rua=mailto:hello@yourdomain.in`).
- Then put the address in `email` in `src/config/site.ts`. It also joins the business details Google reads.

### 5. Cutover and after
- **Old address:** redirect `sg-cleaning.vercel.app` to the new domain from the Vercel dashboard, and in GitHub make Cloudflare's check the required one instead of Vercel's.
- **Google:**
  - In Search Console, verify the domain with a DNS TXT record and submit `sitemap-index.xml`.
  - Create a Google Business Profile with the same name, phone, areas and hours as the site.
- **Analytics:** turn on Cloudflare Web Analytics (free, no cookie banner).
- **After 30 days:** remove or pause the Vercel project.

## What the code already does for hosting
| File | What it does |
|---|---|
| `src/pages/robots.txt.ts` | Builds robots.txt, which points to the sitemap. |
| `@astrojs/sitemap` | Writes `sitemap-index.xml` on every build. |
| `src/layouts/Base.astro` | Adds a canonical link, plus the share preview (`og:` and `twitter:` tags with `public/og.png`, 1200×630). |
| `src/components/HomeSections.astro` | Adds the business details for Google (LocalBusiness: name, phone, areas, services), next to the FAQ. Opening hours join once the owner confirms them. |
| `src/assets/photos/` | Holds every photo. They are resized to WebP at build, so nothing loads from Wikimedia or Pexels. |
| `public/_headers` | Long caching for built files, plus basic security headers. Cloudflare Pages reads it; Vercel ignores it. |

## Renewals and logins
Keep these in the owner's own password manager:
- the domain renewal date;
- the logins for the registrar, Cloudflare and Zoho.
