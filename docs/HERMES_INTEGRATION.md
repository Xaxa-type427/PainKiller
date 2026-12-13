# Hermes Integration Plan

## Goal

Integrate one always-on Hermes Agent with the EDUVERSE website. Users interact through one EDUVERSE chat surface; Hermes can call approved EDUVERSE capabilities through a server-side tool registry.

This document describes the target architecture. It does not claim that Hermes, authentication, or the backend is already deployed.

## Current repository baseline

The current application is a Next.js App Router frontend foundation. The tool registry lists AI Tutor, AI Summarizer, AI Quiz Maker, Academic Calculator, PDF Toolkit, and Student Planner. The README currently marks the calculator as a functional prototype, the three AI tools as UI scaffolds, and PDF Toolkit and Student Planner as planned. There is no connected authentication, database, AI gateway, or usage ledger yet.

## Architecture

```text
Browser
  |
  | EDUVERSE session cookie
  v
Next.js server routes / backend API
  |-- authenticate user
  |-- enforce role, rate limits, and usage budget
  |-- create or resume a user-scoped conversation
  |-- expose only approved tools for that user
  |
  v
Private Hermes service on VPS
  |-- one agent identity and instruction set
  |-- model routing
  |-- tool calls through a narrow EDUVERSE adapter
  |
  +--> Ollama (preferred local inference)
  |
  +--> Cloud provider (optional fallback, global spend cap)
  |
  v
EDUVERSE tool registry
  |-- tutor / explain
  |-- summarize
  |-- generate practice quiz
  |-- academic calculations
  |-- PDF operations
  |-- planner operations
```

The browser must never receive Hermes credentials, provider API keys, or privileged backend secrets. The browser calls EDUVERSE, not the Hermes service directly.

## One agent, many capabilities

Use one Hermes agent and register tools as narrow, typed operations. A tool should represent one business capability, not arbitrary access to the server.

Initial tool groups:

- Learning: explain a concept, create a study outline, summarize user-supplied text, generate practice questions.
- Academic utilities: calculate grades and percentages using deterministic application code.
- Documents: request supported PDF operations after file validation.
- Planning: create, list, update, and complete the authenticated user's own tasks.

A capability is only enabled after its underlying EDUVERSE feature exists and has server-side validation. A UI-only page is not a working tool.

## Authentication, tenancy, and permissions

- Require an authenticated EDUVERSE account for agent use.
- Resolve the user identity from a verified server-side session. Never trust a user ID supplied in the chat request.
- Scope every conversation, uploaded file, planner item, and tool query to the authenticated user.
- Apply database row-level security to user-owned records.
- Public users receive only the approved learning/productivity tools.
- Administrative operations are not available to ordinary users.
- Do not expose shell, terminal, arbitrary filesystem, deployment, database-admin, or unrestricted browser tools to public users.
- Any future high-impact administrative operation requires a separate admin permission and explicit confirmation.

## Usage controls

Usage limits must be enforced on the server and stored centrally, not only displayed in the interface.

Track at least:

- user ID and conversation ID;
- model/provider selected;
- input and output token counts when available;
- tool name and execution status;
- estimated provider cost when available;
- request timestamp and quota period.

Controls should be configurable by an administrator:

- daily request limit per account;
- daily input/output token budget per account;
- global cloud-provider spend ceiling;
- maximum output length;
- request concurrency and cooldown;
- fallback policy when local inference is unavailable.

Do not assume that three agents or multiple profiles multiply a provider's quota. One agent still shares the same global cloud budget. Local Ollama avoids per-token cloud billing but is limited by the VPS's compute capacity.

## Hermes deployment and security boundary

Hermes must run as a private service on the VPS, isolated from existing applications and containers. Do not alter existing Traefik, Calvary, n8n, or Ollama services as part of the initial integration.

Important: Hermes' API server can expose its agent toolset, including terminal capabilities. It must not be exposed directly to public browsers or treated as a safe multi-tenant boundary. Keep it on a private Docker network or loopback and place the EDUVERSE backend in front of it. The backend must expose only the narrow EDUVERSE operations described above.

Use a dedicated service identity, restricted filesystem permissions, secret environment files, HTTPS at the public boundary, request authentication, audit logs, and restart supervision. Never commit secrets to Git.

## Model routing

1. Prefer the existing Ollama service for ordinary requests where its model quality and latency are acceptable.
2. Use cloud inference only when enabled by policy and within both per-user and global budgets.
3. If a budget is exhausted, return a clear quota message; do not silently switch to an unmetered provider.
4. Keep provider selection and credentials on the server.
5. Record provider/model usage for every request.

## Implementation sequence

1. Inspect and confirm the current VPS state without changing running services.
2. Add Supabase Auth and server-side session verification.
3. Add user profiles, conversation records, and usage ledger with row-level security.
4. Build the EDUVERSE AI gateway and provider adapter.
5. Add a narrow tool registry and implement tools against existing EDUVERSE services.
6. Integrate the private Hermes service with the gateway.
7. Add the website chat interface and usage display.
8. Test tenant isolation, quota enforcement, tool authorization, failure handling, and restart recovery.
9. Deploy behind the existing HTTPS entry point only after the private service and access controls pass review.

## Non-goals for the first release

- No Telegram or other messaging-platform dependency.
- No public access to the Hermes dashboard or raw agent API.
- No arbitrary terminal or filesystem access for students.
- No promise of unlimited cloud tokens.
- No claim that unfinished EDUVERSE tools are already usable through Hermes.
