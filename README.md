# BuildPlay Affiliate Marketing System

**Gaming PCs Made Simple** - An AI-powered affiliate marketing workflow for beginner-friendly gaming PCs.

## Overview

BuildPlay is an affiliate marketing system that helps parents and beginners find the perfect gaming PC setup. The system uses AI agents to generate content, optimize conversions, and maintain compliance across TikTok, landing pages, and email funnels.

## Project Structure

```
BuildPlayAffiliate/
├── frontend/          # Frontend application (React)
├── backend/           # Backend API and agent orchestration
├── docker-compose.yml # Docker services configuration
└── buildplay-workflow-spec.md # Complete workflow specification
```

## Features

- **AI Agent Orchestration**: 9 specialized agents handling research, content creation, compliance, and analytics
- **TikTok-Driven Traffic**: Daily content generation with parent-friendly hooks
- **Compliance First**: Automated FTC disclosure and platform compliance checking
- **Human-in-the-Loop**: Required approval gates before publishing
- **Analytics & Optimization**: Continuous CRO improvements based on performance data

## Tech Stack

- **AI**: ChatGPT Plus
- **SEO**: Ahrefs
- **Email**: ConvertKit
- **Social**: Hootsuite
- **Tracking**: Pretty Links, Google Analytics

## Getting Started

1. Clone the repository
2. Run `docker-compose up` to start the services
3. Frontend will be available at http://localhost:3000
4. Backend API will be available at http://localhost:8000

## Testing Infrastructure

The repository now includes baseline testing infrastructure across backend, frontend, and E2E layers:

- **Backend:** Vitest + in-memory Postgres testing via `pg-mem`
- **Frontend:** Vitest + React Testing Library
- **E2E:** Playwright test scaffolding
- **Test DB:** `docker-compose.test.yml` with isolated Postgres on port `5433`

### Install dependencies

```bash
npm install
```

### Run tests

```bash
npm run test:backend
npm run test:frontend
npm run test:e2e:list
npm run test:all
```

### Test database helpers

```bash
npm run test:db:up
npm run test:db:down
```

## Workflow

See [buildplay-workflow-spec.md](buildplay-workflow-spec.md) for the complete agent workflow, triggers, dependencies, and safeguards.

## License

MIT
