import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://blog.yoezequiel.dev',
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['lucide-react'],
    },
    resolve: {
      alias: {
        'lucide-react': 'lucide-react/dist/esm/lucide-react.js',
      },
    },
  },
});
