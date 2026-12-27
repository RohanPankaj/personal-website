// @ts-check
import { defineConfig } from 'astro/config';

// The deploy workflow passes SITE and BASE_PATH from GitHub Pages, so the build
// works on a custom domain (base "/") and at https://<user>.github.io/<repo>/.
export default defineConfig({
  site: process.env.SITE || 'https://rohanpankaj.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
