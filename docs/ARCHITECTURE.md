# EDUVERSE Architecture v1

## Product shape

EDUVERSE is a modular ecosystem, not a monolithic learning-management system. Each tool has its own route and can later be extracted into an independent deployment if operational needs justify it.

## Initial application

- Next.js App Router + TypeScript.
- Shared design system and navigation.
- Tool registry in `src/lib/tools.ts`.
- Individual tool routes under `/tools/[slug]`.
- Server-side API routes for privileged operations.
- Client-side processing for low-risk utilities where practical.

## Shared services (planned)

1. Authentication: Supabase Auth.
2. Database: Supabase PostgreSQL with row-level security.
3. AI gateway: server-only provider adapter, quotas, rate limits, request logging with data minimization.
4. Storage: private buckets with signed URLs and retention rules.
5. Observability: error tracking and usage metrics without collecting unnecessary student data.

## Security rules

- Never expose AI provider keys in browser code or NEXT_PUBLIC variables.
- Enforce authorization and quotas on the server, not only in the UI.
- Use RLS for every user-owned table.
- Validate file type, size, and content before processing.
- Do not store uploaded school documents by default.
- Do not collect student identifiers unless a feature has a documented need.
- Provide account deletion and data export paths before broad launch.
- Community features require moderation, reporting, and age-appropriate safeguards.

## AI behavior

AI features must explain, teach, quiz, and give feedback. They should not present generated answers as verified facts. For schoolwork, encourage learning and show reasoning appropriate to the user's level. Never claim that an AI response is guaranteed correct.

## Current implementation status

The current repository is a frontend foundation. Only the weighted academic calculator is functional. Authentication, cloud sync, AI provider integration, PDF processing, and the planner are not yet connected.
