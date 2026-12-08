# Getting started

This guide walks you through running **WatsCRM** locally from source.

## Prerequisites

- **Node.js `>= 22.12.0`** and **npm `10+`** (matching `engines` in `package.json`)
- A **Supabase** project (hosted on [supabase.com](https://supabase.com) or self-hosted)
- A **Meta for Developers** app with the **WhatsApp** product enabled (required to send/receive messages; you can still sign in and explore the UI before connecting WhatsApp)

## 1. Clone and install dependencies

```bash
git clone https://github.com/samerquta/WatsCRM.git
cd WatsCRM
npm install
```

## 2. Configure environment variables

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Generate a 32-byte hex `ENCRYPTION_KEY`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Fill in the required variables in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ENCRYPTION_KEY`
- `META_APP_SECRET`

See [Environment variables](./environment-variables.md) for the complete list and optional features.

## 3. Apply database migrations

Run every SQL migration in `supabase/migrations/` in filename order against your Supabase Postgres database. See [Supabase setup](./supabase-setup.md) for CLI and SQL Editor instructions.

## 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Unauthenticated visitors are redirected to `/login`.

1. Click **Create account** (`/signup`) to register the first user.
2. Confirm your email if email confirmation is enabled in Supabase Auth (see [Auth emails](./auth-emails.md)).
3. Once signed in, you land on `/dashboard` as the `owner` of your account.

## 5. Connect WhatsApp

Go to **Settings → WhatsApp connection** and follow [WhatsApp setup](./whatsapp-setup.md) to connect your Meta Phone Number ID, WABA ID, permanent access token, and webhook.

> **Testing webhooks locally:** Meta requires a public HTTPS URL for webhooks. Use a tunnel such as `ngrok` or Cloudflare Tunnel (`trycloudflare.com`) — `next.config.ts` already allows common tunnel origins in development (`allowedDevOrigins`), and you can add custom dev origins via `ALLOWED_DEV_ORIGINS`.

## UI language

WatsCRM ships with five UI locales in `messages/`:

| Locale | Language |
| --- | --- |
| `en` | English (default) |
| `ar` | Arabic (full RTL layout with Cairo font & Latin numerals) |
| `pt` | Brazilian Portuguese |
| `es` | Spanish |
| `ko` | Korean |

Set `NEXT_PUBLIC_APP_LOCALE` in `.env.local` and rebuild/restart the server.

## Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js dev server on port 3000 |
| `npm run build` | Build production bundle (standalone output) |
| `npm run start` | Run the production server |
| `npm run typecheck` | Run TypeScript (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest test suite |
| `npm run format:check` | Check formatting with Prettier |

## Next steps

- [Supabase setup](./supabase-setup.md)
- [WhatsApp setup](./whatsapp-setup.md)
- [Deploy on Hostinger](./deployment-hostinger.md) or [Docker deployment](./docker.md)
