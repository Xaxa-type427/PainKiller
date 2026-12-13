# EDUVERSE

**One ecosystem. Many tools for learning.**

EDUVERSE is a modular education-tools ecosystem for school students, university students, and lifelong learners. Individual tools have their own routes while sharing a common product identity and, later, account and backend services.

## Current status

This is the initial foundation release, not the complete platform.

| Tool | Status |
| --- | --- |
| Academic Calculator | Functional prototype |
| AI Tutor | UI scaffold; AI not connected |
| AI Summarizer | UI scaffold; AI not connected |
| AI Quiz Maker | UI scaffold; AI not connected |
| PDF Toolkit | Planned |
| Student Planner | Planned |

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Lucide icons
- Planned: Supabase Auth/Postgres/Storage and a server-side AI gateway

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run build
```

## Environment

See `.env.example`. Supabase and AI variables are placeholders. No API key is required for the current frontend prototype. AI secrets must only be configured as server-side environment variables.

## Project principles

- Useful tools first; avoid feature bloat.
- Free-first access for essential learning utilities.
- AI should teach and support understanding, not replace learning.
- Privacy and age-appropriate safety by design.
- Independent tools, shared identity and services.
- Be transparent about unfinished features and AI limitations.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
