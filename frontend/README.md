# BuildPlay Frontend

React + TypeScript dashboard for the BuildPlay Affiliate Marketing System.

## Stack

- Vite 5 + React 18 + TypeScript 5
- React Router 6 for routing
- TanStack Query 5 for server state
- Axios for HTTP
- Tailwind CSS 3 for styling

## Local development

```bash
npm install
cp .env.example .env   # optional, overrides VITE_API_URL
npm run dev            # serves at http://localhost:3000
```

## Docker

From the repository root:

```bash
docker-compose up frontend
```

The Vite dev server is configured to bind `0.0.0.0:3000` so it is reachable
from the host.

## Scripts

- `npm run dev` – start the Vite dev server on port 3000
- `npm run build` – type-check and produce a production build in `dist/`
- `npm run preview` – preview the production build locally
- `npm run typecheck` – run TypeScript in `--noEmit` mode

## Project layout

```
src/
├── api/            # Axios client + API helpers
├── components/     # Shared UI components (Layout, Navigation, ...)
├── hooks/          # Custom React hooks
├── lib/            # Non-UI utilities
├── pages/          # Route-level components
└── types/          # Shared TypeScript types
```
