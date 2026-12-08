<p align="center">
  <strong>English</strong> · <a href="./README.ar.md">العربية</a>
</p>

# WatsCRM — CRM Template for WhatsApp

> Self-hosted CRM template for WhatsApp® — shared inbox, contacts, sales
> pipelines, broadcasts, visual flows, AI reply assistant, and no-code
> automations built on the official WhatsApp Business Cloud API.

**Contact — SAMER IBRAHIM:**
[Facebook](https://www.facebook.com/samibra11/) ·
[Instagram](https://www.instagram.com/sam_ibra1) ·
[Samquta3@gmail.com](mailto:Samquta3@gmail.com)

**Documentation:** [Docs Index](./docs/README.md) ·
[AI Setup Prompt (No-Code A–Z)](./AI_SETUP_PROMPT.md) ·
[Getting Started](./docs/getting-started.md) ·
[Supabase Setup](./docs/supabase-setup.md) ·
[WhatsApp Setup](./docs/whatsapp-setup.md) ·
[Public API](./docs/public-api.md) ·
[MCP Server](./docs/mcp.md)

<p align="center">
  <a href="https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83">
    <img src="./.github/assets/hostinger-deploy.png" alt="Ship your Node.js app in one click — Deploy to Hostinger" width="900">
  </a>
</p>

[![CI](https://github.com/samerquta/WatsCRM/actions/workflows/ci.yml/badge.svg)](https://github.com/samerquta/WatsCRM/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![Stars](https://img.shields.io/github/stars/samerquta/WatsCRM?style=social)](https://github.com/samerquta/WatsCRM/stargazers)

## What you get out of the box

- **Shared inbox** on the official WhatsApp Business API — multiple
  agents working one number, per-conversation assignment, status,
  media support, voice notes, reactions, and internal notes.
- **Contacts + tags + custom fields** — CSV import, phone deduplication,
  and tag filtering.
- **Sales pipelines** (Kanban) — deals linked directly to WhatsApp
  conversations with configurable account currency.
- **Broadcasts** — Meta-approved templates, delivery + read tracking,
  per-recipient variable substitution, and resumable sends.
- **No-code automations & visual flows** — triggers on inbound messages,
  new contacts, keywords, or schedules; conditional branches, wait
  steps, tags, webhooks, and interactive button/list flows.
- **AI reply assistant** — bring your own OpenAI, Anthropic, or
  OpenAI-compatible key (stored AES-256-GCM encrypted; no per-seat AI
  fees, your data stays yours). Includes one-click AI-drafted replies in
  the inbox, an optional auto-reply bot with human handoff and usage
  tracking, and a **knowledge base** with hybrid retrieval (Postgres
  full-text + optional `pgvector` semantic search).
- **Real-time dashboard** — response times, daily message volume,
  pipeline value, WhatsApp number health, and live activity feed.
- **Team accounts & RBAC** — invite teammates by single-use link,
  role-based access (`owner` / `admin` / `agent` / `viewer`), presence
  indicators, and ownership transfer. Solo use works out of the box.
- **Public REST API (`/api/v1`)** — scoped, revocable API keys
  (`watscrm_live_...`) and signed outbound webhooks (`X-WatsCRM-Signature`).
  See [docs/public-api.md](./docs/public-api.md).
- **MCP server** — drive your CRM from Claude, Cursor, and other AI
  assistants over the [Model Context Protocol](https://modelcontextprotocol.io).
  Read-only by default with opt-in write guards. See
  [docs/mcp.md](./docs/mcp.md) and [`mcp-server/`](./mcp-server).

## Why WatsCRM?

- **Full ownership** — your code, your Supabase project, your domain,
  your data. No SaaS lock-in and no per-seat pricing.
- **Easy to customise** — built on Next.js, Supabase, and Tailwind CSS
  so your team can extend fields, add modules, or tailor the UI quickly.
- **Fast to deploy** — deploy in minutes on
  [Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83)
  Managed Node.js ([see below ↓](#-deploy-on-hostinger-recommended)),
  or run anywhere with Docker or Node.js 22+.
- **Security built in** — AES-256-GCM credential encryption, Row Level
  Security (RLS) on every table, HMAC-SHA256 verified webhooks, SSRF
  guards, security headers, and rate limiting.

## Quick start

> **Not a developer?** Open this repository in **Antigravity** or **Claude Code** and paste the ready-made setup prompt from [`AI_SETUP_PROMPT.md`](./AI_SETUP_PROMPT.md) — the AI assistant will install, configure, and launch WatsCRM from A to Z for you.

```bash
git clone https://github.com/samerquta/WatsCRM.git
cd WatsCRM
npm install
cp .env.local.example .env.local   # fill in Supabase + Meta creds
npm run dev
```

Apply the SQL migrations in `supabase/migrations/` (see
[docs/supabase-setup.md](./docs/supabase-setup.md)), then open
<http://localhost:3000>. You'll be redirected to `/login` (or
`/dashboard` if already signed in).

The UI ships in English, Arabic (full RTL with Cairo font), Korean,
Brazilian Portuguese, and Spanish — set `NEXT_PUBLIC_APP_LOCALE` to
`en`, `ar`, `ko`, `pt`, or `es` in `.env.local` (catalogues live in
`messages/`).

Prefer containers? See [docs/docker.md](./docs/docker.md) for the
`Dockerfile` and `docker-compose.yml` setup.

## 🚀 Deploy on Hostinger (recommended)

<p align="center">
  <a href="https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83">
    <img src="./.github/assets/hostinger-deploy.png" alt="Ship your Node.js app in one click — Deploy to Hostinger" width="1000">
  </a>
</p>
<p align="center">
  <a href="./docs/deployment-hostinger.md">
    <img src="https://img.shields.io/badge/Step--by--step_guide-docs%2Fdeployment--hostinger.md-111?style=for-the-badge" alt="Step-by-step Hostinger deployment guide" height="44">
  </a>
</p>

**WatsCRM is ready to run on [Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83).**
It is the fastest way to get a production-grade WhatsApp CRM live
without managing a VPS or Kubernetes cluster.

### Why Hostinger?

| | |
|---|---|
| **One-click Git deploy** | Connect your repository, push to `main`, and Hostinger builds and ships it automatically. |
| **Managed Node.js** | Next.js 16 (App Router, server actions, standalone output) runs out of the box on [Hostinger hosting plans](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) without manually managing Node processes or reverse proxies. |
| **Free SSL + custom domain** | Automatic Let's Encrypt HTTPS out of the box — required by Meta for the WhatsApp Business webhook. |
| **Global CDN + LiteSpeed** | Fast static asset delivery and snappy dashboard performance with minimal setup. |
| **Env vars + logs in hPanel** | Configure `SUPABASE_*`, `META_APP_SECRET`, and `ENCRYPTION_KEY` directly in hPanel with live application logs in the same UI. |
| **DDoS protection + backups** | Built-in edge protection and automated backups for your public webhook endpoint. |
| **Cost-effective** | Runs alongside Supabase without needing dedicated infrastructure engineers. |
| **24/7 support** | Round-the-clock live support whenever your team needs hosting assistance. |

### The 60-second version

1. Push your **WatsCRM** repository to GitHub.
2. In **[Hostinger hPanel](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) → Websites → Add Website**, choose **Node.js Web App** and connect your repository.
3. Paste your Supabase + Meta environment variables into hPanel.
4. Deploy `main`. Hostinger builds and serves the app over HTTPS.

Full step-by-step walkthrough: **[docs/deployment-hostinger.md](./docs/deployment-hostinger.md)**.

> _Note: WatsCRM runs anywhere Node.js 22+ is supported (Docker, VPS,
> Vercel, Railway). Hostinger is recommended, not required._

## Documentation

All documentation is maintained locally in this repository under
[`docs/`](./docs/README.md):

- [Documentation index](./docs/README.md)
- [Getting started](./docs/getting-started.md)
- [Supabase setup](./docs/supabase-setup.md)
- [WhatsApp setup](./docs/whatsapp-setup.md)
- [Environment variables](./docs/environment-variables.md)
- [Deploy on Hostinger](./docs/deployment-hostinger.md)
- [Docker deployment](./docs/docker.md)
- [Architecture](./docs/architecture.md)
- [Automations & Cron](./docs/automations-and-cron.md)
- [Public REST API (`/api/v1`)](./docs/public-api.md)
- [MCP server](./docs/mcp.md)
- [General troubleshooting](./docs/troubleshooting.md)
- [WhatsApp connection troubleshooting](./docs/whatsapp-connection-troubleshooting.md)
- [Multi-WABA deployments](./docs/multi-waba.md)
- [Auth emails](./docs/auth-emails.md)

## Stack

- **App** — Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- **Data** — Supabase (Postgres + Auth + Realtime + Storage + RLS).
- **WhatsApp** — Meta Cloud API (official WhatsApp Business API).

## Contributing & Security

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for development guidelines
and [`.github/SECURITY.md`](./.github/SECURITY.md) for private security
reporting.
