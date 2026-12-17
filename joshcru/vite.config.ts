import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

// Pages people might open directly by URL. Keep in step with the routes in App.tsx.
const routes = ['projects', 'contact', 'thesis', 'rebalance-calculator'];

/**
 * GitHub Pages only knows about real files. Without this, opening joshcru.com/projects
 * directly serves 404.html, which redirects to the home page, which then shows the right
 * page: three loads instead of one. Copying index.html to projects.html (and so on) lets
 * GitHub serve each page straight away. 404.html still catches any other path.
 */
const pagePerRoute = (): Plugin => ({
  name: 'page-per-route',
  apply: 'build',
  closeBundle() {
    const outDir = 'build';
    for (const route of routes) {
      const target = join(outDir, `${route}.html`);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join(outDir, 'index.html'), target);
    }
  },
});

/**
 * Content Security Policy: tells browsers to load scripts, styles, images and fonts only
 * from this site, so a script injected some other way won't run. GitHub Pages can't send
 * HTTP headers, so it goes in a <meta> tag instead.
 *
 * Added to the built site only: Vite's dev server relies on inline scripts that this
 * would block.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  // React sets a few style="" attributes (row positions for the reveal animations).
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  // The rebalancer fetches share prices from Alpha Vantage.
  "connect-src 'self' https://www.alphavantage.co",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // No upgrade-insecure-requests: GitHub Pages already forces HTTPS, and the directive
  // breaks `npm run preview`, which serves over plain HTTP.
].join('; ');

const securityTags = (): Plugin => ({
  name: 'security-tags',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: contentSecurityPolicy },
      injectTo: 'head-prepend',
    },
    {
      // Other sites you link to see only joshcru.com, not the exact page.
      tag: 'meta',
      attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' },
      injectTo: 'head-prepend',
    },
  ],
});

export default defineConfig({
  plugins: [
    react(),
    // Lets an import ask for a resized copy of an image, e.g. photo.png?w=224&format=webp
    imagetools(),
    pagePerRoute(),
    securityTags(),
  ],
  build: {
    // Same folder Create React App used, so the deploy workflow doesn't change.
    outDir: 'build',
  },
  server: {
    host: true, // reachable from other devices on the network
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
