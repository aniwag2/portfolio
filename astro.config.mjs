// @ts-check
import { defineConfig } from 'astro/config';

// Tailwind is wired up through postcss.config.mjs.
// https://astro.build/config
export default defineConfig({
  site: 'https://aniwaghray.com',
  // Keep spaces between inline elements (Astro 7's default strips some of them).
  compressHTML: true,
});
