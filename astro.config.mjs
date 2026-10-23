import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Dominio público real del sitio.
const SITE = 'https://sanjosecentralmarket.com';

export default defineConfig({
  site: SITE || undefined,
  output: 'static',
  trailingSlash: 'always',
  integrations: SITE ? [sitemap({filter:page=>!new URL(page).pathname.includes('/404'),i18n:{defaultLocale:'es',locales:{es:'es',en:'en'}}})] : [],
  vite: { plugins: [tailwindcss()] }
});
