# Architecture

WatsCRM is a full-stack Next.js application backed by Supabase and the Meta WhatsApp Cloud API.

## Tech stack

- **Frontend & API:** Next.js 16 (App Router, `standalone` output), React 19, TypeScript, Tailwind CSS v4, shadcn/Base UI components, Recharts, React Flow (`@xyflow/react`), `next-intl`.
- **Database, Auth, Realtime & Storage:** Supabase (PostgreSQL 17, Row Level Security, Supabase Auth via `@supabase/ssr`, Realtime subscriptions, Supabase Storage).
- **Messaging:** Official Meta WhatsApp Cloud API (`graph.facebook.com`).
- **AI Integrations:** Bring-your-own-key support for OpenAI, Anthropic, and OpenAI-compatible endpoints (plus Postgres full-text and optional `pgvector` hybrid retrieval for the Knowledge Base).
- **External Integrations:** Public REST API (`/api/v1`), signed outbound webhooks, and an optional stdio MCP server (`mcp-server/`).

## Repository layout

```text
.
├── docs/                  # Local Markdown documentation
├── mcp-server/            # Standalone Model Context Protocol (MCP) server
├── messages/              # i18n message catalogues (en, ar, pt, es, ko)
├── public/                # Static assets (including Opus voice recorder worker)
├── supabase/
│   ├── migrations/        # Ordered SQL schema, RLS, RPCs, and storage buckets
│   ├── ci/                # Schema verification SQL used by CI
│   └── config.toml        # Local Supabase CLI config for migration testing
└── src/
    ├── middleware.ts      # Auth session refresh & route protection
    ├── app/
    │   ├── (auth)/        # /login, /signup, /forgot-password, /reset-password
    │   ├── (dashboard)/   # /dashboard, /inbox, /contacts, /pipelines,
    │   │                  # /broadcasts, /automations, /flows, /agents,
    │   │                  # /notifications, /settings
    │   ├── auth/          # /auth/callback (PKCE & token_hash exchange)
    │   ├── join/[token]/  # Team invitation redemption flow
    │   └── api/
    │       ├── account/   # Account, members, invitations, API keys, transfer
    │       ├── ai/        # AI config, drafts, auto-reply, knowledge base, usage
    │       ├── automations/ # CRUD, execution engine, cron runner
    │       ├── flows/     # Visual flow CRUD, activation, runs, cron timeout sweep
    │       ├── whatsapp/  # Meta webhook, send, broadcast, templates, media, health
    │       └── v1/        # Public REST API (API key authenticated)
    ├── components/        # Modular UI components per feature
    ├── hooks/             # Auth, realtime, presence, theme, broadcast & notification hooks
    ├── i18n/              # next-intl request config, date locales, parity tests
    └── lib/               # Domain logic (auth, encryption, Meta API, webhooks, AI, engines)
```

## Multi-user & account scoping

Every installation is **account-scoped**:

- A new user automatically owns an account (`accounts` + `account_members`), so single-user installs require zero extra setup.
- Admins and owners can invite teammates via single-use hashed invitation links (`/join/<token>`) with role-based access control: `owner`, `admin`, `agent`, and `viewer`.
- Every database table enforces **Row Level Security (RLS)** scoped by `account_id` and membership role.
- Server-side routes that operate without a browser session (Meta webhook, cron runners, and `/api/v1` API key requests) use the Supabase service-role client and explicitly scope every query by `account_id`.

## Security primitives

- **Encryption at rest:** WhatsApp permanent tokens, AI provider API keys, and outbound webhook signing secrets are encrypted using **AES-256-GCM** with `ENCRYPTION_KEY` (`src/lib/whatsapp/encryption.ts`).
- **Hashed tokens & keys:** Team invitation tokens and `/api/v1` API keys (`watscrm_live_...`) are returned in plaintext once and stored only as **SHA-256** hashes.
- **Inbound webhook verification:** Every `POST /api/whatsapp/webhook` request is validated against `X-Hub-Signature-256` using constant-time HMAC-SHA256 verification against `META_APP_SECRET` (`src/lib/whatsapp/webhook-signature.ts`).
- **Outbound webhook signing & SSRF guard:** Outbound `/api/v1/webhooks` deliveries are signed with `X-WatsCRM-Signature` (HMAC-SHA256 with timestamp) and validated against private/loopback/link-local IP ranges (`src/lib/webhooks/ssrf.ts`), with redirects disabled.
- **HTTP security headers:** `next.config.ts` sets HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy-Report-Only`.
- **Rate limiting:** Fixed-window in-memory per-key rate limiting (`src/lib/rate-limit.ts`) protects messaging, broadcasts, admin actions, AI calls, and `/api/v1`. For multi-instance horizontal scaling, swap the store in `src/lib/rate-limit.ts` for Redis / Upstash.
