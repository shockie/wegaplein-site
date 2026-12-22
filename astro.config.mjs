import { defineConfig } from 'astro/config';

// Statische site: `npm run build` maakt een map `dist/` die je overal kunt hosten.
// De site draait op een eigen domein, dus `base` is niet nodig.
export default defineConfig({
  site: 'https://wegaplein.nl',
  output: 'static',
});
