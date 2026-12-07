// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The production address. Canonical links, the share image URL, the sitemap and robots.txt
  // are all built from it, so moving to the custom domain is this one line (see docs/hosting.md).
  site: 'https://sg-cleaning.vercel.app',
  integrations: [react(), sitemap()],
});
