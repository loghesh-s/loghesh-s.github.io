// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site's public address. If you rename the GitHub repo or add a custom
// domain, change this line (it is used for the sitemap and link previews).
export default defineConfig({
  site: 'https://loghesh-s.github.io',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
