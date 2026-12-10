// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Deployed to GitHub Pages as a user site: https://rutpatel4003.github.io
// If you later add a custom domain, change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://rutpatel4003.github.io',
  integrations: [mdx(), sitemap()],
  trailingSlash: 'ignore',
});
