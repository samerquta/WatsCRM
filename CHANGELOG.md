# Changelog

All notable changes to **WatsCRM** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

When upgrading an existing deployment, check for any **Migration required**
notes and apply new SQL files from `supabase/migrations/` before
restarting the server.

## [1.0.0] — Initial Release

Initial release of **WatsCRM** (CRM Template for WhatsApp).

### Included features

- **Shared WhatsApp Inbox** on the official Meta Cloud API with
  real-time updates, conversation assignment, status tracking, internal
  notes, media attachments, voice notes, and reactions.
- **Contacts, Tags & Custom Fields** with CSV import and phone
  deduplication.
- **Sales Pipelines (Kanban)** linked to conversations with configurable
  default currency.
- **Broadcast Campaigns** using Meta-approved templates, variable
  substitution, delivery/read tracking, and resumable dispatch.
- **No-Code Automations & Visual Flows** with conditional branches,
  interactive buttons/lists, wait steps, and cron endpoints
  (`/api/automations/cron`, `/api/flows/cron`).
- **AI Reply Assistant & Knowledge Base** with bring-your-own OpenAI,
  Anthropic, or OpenAI-compatible API keys, inbox draft replies,
  auto-reply bot with human handoff, usage analytics, and hybrid
  full-text / `pgvector` retrieval.
- **Team Accounts & RBAC** (`owner`, `admin`, `agent`, `viewer`),
  single-use invitation links, member presence, and ownership transfer.
- **Public REST API (`/api/v1`)** with scoped `watscrm_live_` API keys
  and signed outbound webhooks (`X-WatsCRM-Signature`).
- **MCP Server (`mcp-server/`)** for Claude, Cursor, and other Model
  Context Protocol clients.
- **Multi-Language & Full Arabic RTL Support** (`en`, `ar` with Cairo
  font, RTL layout, and Latin numerals, `pt`, `es`, `ko`).
- **Local Documentation (`docs/`)** covering setup, Supabase migrations,
  WhatsApp configuration, Hostinger & Docker deployment, architecture,
  automations/cron, public API, MCP, and troubleshooting.
