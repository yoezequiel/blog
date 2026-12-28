import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://blog.yoezequiel.dev',
  integrations: [react(), mdx()],
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
