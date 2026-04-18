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

### Local (backend only)
```
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run dev
```
The API is then available at http://localhost:8000 (see endpoints below). Set
`ORCHESTRATOR_SCHEDULE_ENABLED=false` if you want to disable cron triggers
during development.

### Docker Compose
```
docker compose up backend             # API + Postgres + Redis
docker compose --profile frontend up  # also start the (future) frontend
```
- Backend API: http://localhost:8000
- Postgres: localhost:5432 (`buildplay/buildplay`)
- Redis: localhost:6379

### API endpoints (v0)
- `GET /health`, `GET /ready`
- `GET /agents`, `GET /agents/:name`
- `GET /runs?agent=&trigger=&status=&limit=`
- `GET /runs/:id`
- `POST /triggers/:trigger/run` (`daily`, `weekly`, `monthly`, `manual`)
- `POST /approvals/:artifactId` (records a human approval decision)

## Workflow

See [buildplay-workflow-spec.md](buildplay-workflow-spec.md) for the complete agent workflow, triggers, dependencies, and safeguards.

## License

MIT
