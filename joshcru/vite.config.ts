import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

// Pages people might open directly by URL. Keep in step with the routes in App.tsx.
const routes = ['projects', 'contact', 'thesis', 'thesis/demo', 'rebalance-calculator'];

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

export default defineConfig({
  plugins: [
    react(),
    // Lets an import ask for a resized copy of an image, e.g. photo.png?w=224&format=webp
    imagetools(),
    pagePerRoute(),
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
