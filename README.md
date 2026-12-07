# NexusForge Studios

A JavaScript React single-page application built with Vite, React Router, Bootstrap, and Lucide icons.

## Requirements

- Node.js 24.11.1 (see `.nvmrc`)
- npm 11+

## Run locally

```sh
nvm use
npm install
npm run dev
```

Vite prints the local URL (normally http://localhost:5173).

## Production build

```sh
npm run build
npm run preview
```

The production output is written to `dist/`.

## Source layout

- `src/main.jsx` loads the app and global CSS.
- `src/App.jsx` defines the React Router routes and shared site layout.
- `src/pages/` contains the home, portfolio, and 3D library pages.
- `src/components/` contains the shared navigation, footer, and asset modal.
- `src/data/studioData.js` contains services, portfolio projects, testimonials, and 3D assets.
- `src/assets/` contains the site styles.

## Notes

The contact form opens a prefilled email draft addressed to the studio. The visitor needs an email app configured and must press Send. Portfolio and asset artwork is stored locally in `public/images`; the site runs without external image or font requests.
