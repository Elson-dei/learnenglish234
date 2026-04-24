# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: Replit AI Integrations (OpenAI proxy) — no user API key required

## Artifacts

### English Learning Platform (`artifacts/english-platform`)
- **Preview path**: `/`
- **Type**: React + Vite
- Full-featured English learning website inspired by Duolingo
- Created by Elson Gjergji
- Features:
  - Quiz system with levels A1–C2 (50 questions each), multiple-choice and text-input modes
  - Listening mode using OpenAI TTS (via `/api/tts`)
  - Football Quiz (4 rounds, 10 questions each)
  - TOEFL Simulation (Listening, Reading, Writing, Speaking with microphone)
  - AI Chatbot — Teacher Antonela (GPT-5.4 powered, streaming SSE)
  - Certificate page after passing a level
  - Progress tracked per session; user name stored in localStorage

### API Server (`artifacts/api-server`)
- **Preview path**: `/api`
- Express 5 backend
- Routes: `/api/healthz`, `/api/openai/conversations/*`, `/api/tts`
- Uses `@workspace/integrations-openai-ai-server` for AI calls
- DB schema: `conversations` + `messages` tables

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Environment Variables

- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Replit AI proxy base URL (auto-set)
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Replit AI proxy key (auto-set)
- `DATABASE_URL` — PostgreSQL connection string (auto-set)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
