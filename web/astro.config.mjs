// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site lives at https://curiousvolt.com/mapofai/ (a Cloudflare route to this Worker).
const base = process.env.BASE_PATH ?? '/mapofai';

// https://astro.build/config
export default defineConfig({
  // Needed for the sitemap, canonical links and absolute og:image URLs.
  site: process.env.SITE_URL ?? 'https://curiousvolt.com',
  base,
  // Workers static assets match the full URL path, so the files sit in a matching subfolder of dist/.
  outDir: `./dist${base === '/' ? '' : base}`,
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  // CSS minifier target: keeps -webkit-backdrop-filter for Safari < 18 next to the standard property
  // (without it the build kept only one, and the frosted-glass blur vanished in Chrome).
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox111', 'safari15'] } },
});
