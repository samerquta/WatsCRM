# Supabase setup

WatsCRM uses **Supabase** for PostgreSQL, Row Level Security (RLS), Authentication, Realtime, and Storage.

## 1. Create a Supabase project

1. Create a new project in [Supabase](https://supabase.com) (or boot your own self-hosted Supabase stack).
2. From **Project Settings → API**, copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret key** → `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never expose to the browser)

## 2. Apply database migrations

All schema definitions, RLS policies, RPC functions, storage buckets, and indexes live in `supabase/migrations/` (`001_initial_schema.sql` through `060_inbound_unsupported_reason.sql`).

### Option A — Supabase CLI (recommended)

Install the [Supabase CLI](https://supabase.com/docs/guides/cli), link your project, and push all migrations in order:

```bash
supabase login
supabase link --project-ref <your-project-ref>
supabase db push
```

To verify migrations locally against a clean Postgres container before pushing:

```bash
supabase db start
supabase db reset --local --no-seed
supabase db query --local --file supabase/ci/verify-schema.sql
```

### Option B — SQL Editor (manual)

If you prefer not to use the CLI, run every `.sql` file inside `supabase/migrations/` in ascending numeric filename order inside **Supabase Dashboard → SQL Editor**.

> **Important:** Always run migrations in exact filename order. Later migrations build on tables, functions, and account-scoped RLS policies introduced in earlier files (for example, `017_account_sharing.sql` introduces multi-user accounts and membership helpers used by subsequent migrations).

## 3. Configure Auth redirect URLs

For email sign-up confirmations and password resets to return to your own domain instead of `http://localhost:3000`, configure **Authentication → URL Configuration** in Supabase:

- **Site URL:** `https://your-domain.com`
- **Redirect URLs:**
  - `https://your-domain.com/**`
  - `http://localhost:3000/**` (if developing locally)

See [Auth emails](./auth-emails.md) for hosted, self-hosted Docker, and device-independent token-hash email templates.

## 4. Storage buckets

Migrations create and secure the storage buckets WatsCRM uses:

- **Profile avatars** (`008_profile_avatars_storage.sql`, hardened in `043_storage_scoped_select.sql`)
- **Flow media** (`016_flow_media.sql`)
- **Chat media** (`023_chat_media.sql`, inbound media mirroring in `039_inbound_media_mirror.sql`)

Inbound WhatsApp attachments (up to 16 MB) are mirrored to the `chat-media` bucket because Meta expires media URLs after ~30 days. You can toggle this per account under **Settings → WhatsApp connection → Attachment Storage**.

## 5. Realtime

The inbox, notifications, and presence indicators subscribe to Supabase Realtime updates. Ensure Postgres Realtime replication is enabled for the tables created by the schema (configured by the migrations).

## 6. Optional: pgvector for AI Knowledge Base semantic search

Migration `030_ai_knowledge.sql` enables Postgres full-text search out of the box and runs `CREATE EXTENSION IF NOT EXISTS vector` for optional semantic search. Hosted Supabase projects include `pgvector` by default; if you self-host Postgres, make sure `pgvector` is installed before running migration `030`.

## Updating an existing deployment

Whenever you pull new changes that include new files in `supabase/migrations/`, apply the new migrations before restarting the application server.
