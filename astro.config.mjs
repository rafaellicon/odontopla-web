// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://odontopla.es',
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Permite acceder al dev server a través del túnel temporal de Cloudflare
      // (trycloudflare.com) para compartir la vista previa fuera de la red local.
      allowedHosts: ['.trycloudflare.com']
    }
  },

  integrations: [sitemap()]
});