import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Páginas legales: HTML estático en public/, fuera del mapa del sitio.
const LEGALES = ['/privacidad/', '/terminos/', '/eliminacion-de-datos/'];

export default defineConfig({
  site: 'https://asombrovivo.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (page) => !LEGALES.some((ruta) => page.endsWith(ruta)) && !page.includes('/og/') }),
  ],
});
