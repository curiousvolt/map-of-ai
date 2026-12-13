// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // PLACEHOLDER: replace with the real production domain before launch.
  // Needed for the sitemap, canonical links and absolute og:image URLs.
  site: process.env.SITE_URL ?? 'https://mapof.ai',
  // Set BASE_PATH=/map-of-ai for the GitHub Pages test build (served from a subfolder).
  base: process.env.BASE_PATH ?? '/',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  // CSS minifier target: keeps -webkit-backdrop-filter for Safari < 18 next to the standard property
  // (without it the build kept only one, and the frosted-glass blur vanished in Chrome).
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox111', 'safari15'] } },
});
