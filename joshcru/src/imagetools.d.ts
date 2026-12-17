// Imports with image options (handled by vite-imagetools in vite.config.ts)
// resolve to the URL of the resized file, or to a srcset string.
declare module '*&imagetools' {
  const src: string;
  export default src;
}
