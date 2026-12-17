import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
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
