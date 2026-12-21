// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://keeojxexod.github.io',
  // GitHub Pages project site is served under the repository subpath
  base: '/AppCatalog',
  server: {
    port: 4321,
    host: true,
  },
  preview: {
    port: 4321,
    host: true,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['.yyqq.ru', 'yyqq.ru'],
    },
    preview: {
      allowedHosts: ['.yyqq.ru', 'yyqq.ru'],
    },
  },
});
