# ClauseIQ Monorepo

A contract intelligence SaaS platform with a Next.js frontend and NestJS API backed by PostgreSQL.

## Structure

```
clause-IQ/
├── apps/
│   ├── web/          # Next.js 16 frontend
│   └── api/          # NestJS REST API
└── packages/
    └── shared/       # Shared TypeScript types
```

## Prerequisites

- Node.js 20+
- PostgreSQL connection string

## Quick start

```bash
npm install
cp apps/api/.env.example apps/api/.env   # add your DATABASE_URL
cp apps/web/.env.example apps/web/.env.local
npm run dev
```

- **Web:** http://localhost:3000
- **API:** http://localhost:3001/api/health

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start web + API concurrently |
| `npm run dev:web` | Start Next.js only |
| `npm run dev:api` | Start NestJS only |
| `npm run build` | Build API and web |
