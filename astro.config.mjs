// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Production by default. A deployment served elsewhere, such as v2.angyseguy.com,
// sets SITE_URL so its canonical links and social preview image point to itself.
const site = process.env.SITE_URL ?? 'https://angyseguy.com';

// https://astro.build/config
export default defineConfig({
  site,
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
});
