# WatsCRM Documentation

All documentation for **WatsCRM** lives directly in this repository under `docs/`.

## Setup & Deployment

- [AI Setup Prompt (No-Code A–Z)](../AI_SETUP_PROMPT.md) — ready-to-paste prompt for Claude or Antigravity to set up and run WatsCRM end-to-end
- [Getting started](./getting-started.md) — prerequisites, local install, and first sign-in
- [Supabase setup](./supabase-setup.md) — database migrations, storage buckets, RLS, and auth configuration
- [WhatsApp setup](./whatsapp-setup.md) — Meta App, System User token, webhook verification, and production PIN registration
- [Environment variables](./environment-variables.md) — full reference of required, recommended, and optional variables
- [Deploy on Hostinger](./deployment-hostinger.md) — step-by-step deployment on Hostinger Managed Node.js
- [Docker deployment](./docker.md) — running WatsCRM with the included `Dockerfile` and `docker-compose.yml`

## Architecture & Operations

- [Architecture](./architecture.md) — stack, folder structure, multi-user account model, and security primitives
- [Automations & Cron](./automations-and-cron.md) — scheduling `/api/automations/cron` and `/api/flows/cron`
- [Auth emails](./auth-emails.md) — configuring Supabase confirmation and password-reset links for your domain
- [Multi-WABA deployments](./multi-waba.md) — running multiple WhatsApp Business Accounts on one deployment

## Integrations & APIs

- [Public REST API (`/api/v1`)](./public-api.md) — scoped API keys, endpoints, pagination, and outbound webhooks
- [MCP server](./mcp.md) — driving WatsCRM from Claude, Cursor, and other Model Context Protocol clients

## Troubleshooting

- [General troubleshooting](./troubleshooting.md) — environment, encryption keys, webhooks, auth redirects, and cron checks
- [WhatsApp connection troubleshooting](./whatsapp-connection-troubleshooting.md) — Meta Graph API error codes and Save Configuration checks
