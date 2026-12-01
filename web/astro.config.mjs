// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // PLACEHOLDER: replace with the real production domain before launch.
  // Needed for the sitemap, canonical links and absolute og:image URLs.
  site: 'https://mapof.ai',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
