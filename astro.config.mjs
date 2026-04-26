import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://hatamirais.github.io', // TODO: Update with your domain
  base: '/personal-sites',               // TODO: Update with your repo name if not a user page
  output: 'static',
  integrations: [tailwind()],
});
