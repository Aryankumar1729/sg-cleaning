// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  // The production address. Change it when a custom domain is added.
  site: 'https://sg-cleaning.vercel.app',
  integrations: [react()],
});
