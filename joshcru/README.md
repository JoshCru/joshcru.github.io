# joshcru.com

Personal site, built with React, TypeScript and Vite. Deployed to GitHub Pages
by `.github/workflows/deploy.yml` on every push to `main`.

## Commands

Run these from this folder (`joshcru/`).

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm ci`            | Install dependencies exactly as in `package-lock.json`.         |
| `npm run dev`       | Start a dev server on port 5173. Edits show up instantly.       |
| `npm run typecheck` | Check the TypeScript files for type errors.                     |
| `npm run build`     | Type-check, then build the site into `build/`.                  |
| `npm run preview`   | Serve the built site on port 4173 to check it before pushing.   |

## Layout

- `index.html`: the page shell. Vite starts from here.
- `src/main.tsx`: mounts the React app.
- `src/App.tsx`: navigation, footer and routes.
- `src/components/pages/`: one file per page.
- `src/data/`: shared data and types (contact links, project entries).
- `src/styles/site.css`: styles for the main pages.
- `public/`: copied into the build as-is (favicons, `CNAME`, `404.html`).
