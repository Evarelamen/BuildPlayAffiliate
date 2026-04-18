# BuildPlay Frontend

React + TypeScript dashboard for the BuildPlay Affiliate Marketing System.

## Tech stack
- [Vite](https://vitejs.dev/) build tool
- React 18 + TypeScript (strict)
- React Router v6 for routing
- TanStack Query for server state
- Axios for HTTP
- Tailwind CSS for styling

## Local development

### With Node (without Docker)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
The app runs at http://localhost:3000.

### With Docker Compose (from repo root)
```bash
docker-compose up frontend
```

## Scripts
- `npm run dev` — start Vite dev server on port 3000
- `npm run build` — typecheck and build for production
- `npm run preview` — preview production build on port 3000
- `npm run typecheck` — run TypeScript type checks
- `npm run lint` — run ESLint

## Project layout
```
frontend/
├── src/
│   ├── api/          # HTTP clients
│   ├── components/   # Shared UI (Layout, Sidebar, etc.)
│   ├── pages/        # Route components
│   ├── App.tsx
│   ├── main.tsx
│   └── routes.tsx
├── Dockerfile
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig*.json
└── vite.config.ts
```

## Routing
- `/dashboard` — KPI overview
- `/agents` — agent registry and status
- `/content` — content drafts review
- `/approvals` — human-in-the-loop approvals
- `/analytics` — analytics reports
- `/compliance` — compliance audit trail

## Environment variables
- `VITE_API_URL` — base URL for the BuildPlay backend API (default `http://localhost:8000`)
