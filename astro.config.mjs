import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ggrowb.github.io',
  base: process.env.ASTRO_BASE || '/izmirBornovaLastik',
  compressHTML: true,
  vite: {
    build: {
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
    },
  },
});
