// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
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
