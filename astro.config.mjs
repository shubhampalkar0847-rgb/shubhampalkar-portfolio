// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://shubhampalkar0847-rgb.github.io',
  base: '/shubhampalkar-portfolio',
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      target: 'esnext',
      chunkSizeWarningLimit: 700,
    },
  },
});
