import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { cloudflareRedirects } from './src/config/photo-upload.mjs';

function cloudflareRedirectsFile() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await writeFile(new URL('_redirects', dir), cloudflareRedirects());
      },
    },
  };
}

export default defineConfig({
  site: process.env.SITE_URL || 'https://faberconcrete.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/thanks') && !page.includes('/alt'),
    }),
    cloudflareRedirectsFile(),
  ],
  // Google Drive FS often skips native file events — poll so HMR actually fires
  vite: {
    plugins: [tailwindcss()],
    envPrefix: ['PUBLIC_', 'SITE_'],
    server: {
      watch: {
        usePolling: true,
        interval: 800,
      },
    },
  },
  image: {
    domains: ['media.stokeleads.com', 'lh3.googleusercontent.com', 'randomuser.me'],
    remotePatterns: [
      { protocol: 'https', hostname: 'media.stokeleads.com' },
      { protocol: 'https', hostname: '*.r2.dev' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'randomuser.me' },
    ],
  },
});
