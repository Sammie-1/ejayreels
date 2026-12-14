import { defineConfig } from 'astro/config';

// Link previews (WhatsApp, Instagram, X, iMessage) need full addresses, so the build has to
// know the site's public address. In order of preference:
//   1. SITE_URL, set by hand once there is a custom domain, e.g. https://ejayreels.com
//   2. URL, which Netlify sets to the site's main address
//   3. VERCEL_PROJECT_PRODUCTION_URL, which Vercel sets (without the https://)
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? process.env.URL ?? (vercel ? `https://${vercel}` : undefined);

export default defineConfig({
  site,
  server: { port: 4321 },
});
