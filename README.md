# Astrax School Frontend

A React.js + TypeScript web application built with **Vite** and **React Router**.

## Tech Stack

- **React 19** & **TypeScript**
- **Vite** (dev server & production bundler)
- **React Router (`react-router-dom`)** for client-side routing
- **Recharts**, **React Select**, **TipTap**, **React Quill**

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```env
VITE_BACKEND_API_URL=http://localhost:5000/api
```

*(Note: `NEXT_PUBLIC_BACKEND_API_URL` is also supported via `envPrefix` in `vite.config.mts`.)*

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the Vite development server on port `3000`
- `npm run build` — Run TypeScript type-checking (`tsc --noEmit`) and build the production bundle into `dist/`
- `npm run preview` — Preview the built `dist/` bundle locally
- `npm run start` — Serve `dist/` with Node (`server.js`) including SPA fallback routing
- `npm run lint` — Run ESLint across the project

## Project Structure

- `index.html` — Root HTML entry point
- `src/index.tsx` — React DOM entry with `BrowserRouter`
- `src/App.tsx` — Application layout shell and route definitions
- `src/app/` — Feature pages (`dashboard-student`, `create-student`, `list-student`, `settings`)
- `src/components/` — Reusable UI feature components (`login`, `notifications`, dashboard cards)
- `src/ax-reusable-components/` — Design system inputs, cards, tabs, modals, and buttons
- `src/services/` — API fetch wrapper (`api-fetch.ts`) and service worker registration
- `server.js` — Lightweight Node static/SPA server used for Azure App Service (Linux)

## Deployment (Azure App Service - Linux)

GitHub Actions ([`.github/workflows/main_ax-frontend.yml`](.github/workflows/main_ax-frontend.yml)) builds `dist/` on pushes to `main` and packages `dist/`, `server.js`, and `package.json` for Azure Web App (`ax-frontend`) with startup command `node server.js`.
