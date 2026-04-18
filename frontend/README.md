# BuildPlay Frontend

React + TypeScript dashboard for the BuildPlay affiliate marketing workflow.

## Tech stack

- React 18
- TypeScript
- React Router v6
- Create React App (`react-scripts`)

## Scripts

```bash
npm install          # install dependencies
npm start            # run dev server on http://localhost:3000
npm run build        # production build into ./build
npm test             # run jest tests in watch mode
npm run typecheck    # tsc --noEmit
npm run lint         # eslint over src
```

## Routing

Top-level routes are defined in `src/routes/AppRoutes.tsx`. The sidebar
navigation is configured in `src/routes/navigation.ts`, and each section maps
to one of the agents / domains in `../buildplay-workflow-spec.md`:

- `/dashboard` — workflow overview
- `/agents` — the 9 workflow agents
- `/builds` — $600 / $800 PC build specs
- `/content` — TikTok scripts, landing pages, emails
- `/compliance` — FTC disclosure and policy checks
- `/approvals` — human-in-the-loop queue
- `/analytics` — performance metrics
- `/settings` — integrations and configuration

## Docker

The frontend ships with a `Dockerfile` used by the root `docker-compose.yml`.
From the repository root:

```bash
docker-compose up frontend
```

The dev server will be reachable at http://localhost:3000.
