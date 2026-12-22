// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sanity from '@sanity/astro';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  // DEV NOTE: FONTS
  // This is where we tell Astro which fonts to download.
  // Astro grabs them from Fontsource (a free font library) and hosts them with your site.
  // Each font gets a "cssVariable" name. That's the nickname we use for it in global.css.
  // Want another font? Copy a block, change "name" and "cssVariable".
  fonts: [
    {
      // Headings font (display-xl). From Figma: Cormorant Garamond, Italic
      provider: fontProviders.fontsource(),
      name: 'Cormorant Garamond',
      cssVariable: '--font-cormorant',
      weights: [400],
      styles: ['italic'],
      // Backup font while it loads: a serif (letters with little "feet"), like Cormorant
      fallbacks: ['serif'],
    },
    {
      // Body text font (body-rg, body-sm). From Figma: Manrope, Regular (400) and SemiBold (600, the header button)
      provider: fontProviders.fontsource(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      // 400 = Regular, 500 = Medium (body-md), 600 = SemiBold (header button)
      weights: [400, 500, 600],
      styles: ['normal'],
    },
  ],

  integrations: [
    sanity({
      projectId: "tevs0dm8",
      dataset: "production",
      useCdn: false,
      apiVersion: "2026-12-21",
      injectTypes: true,
    }),
    react(),
  ],
});