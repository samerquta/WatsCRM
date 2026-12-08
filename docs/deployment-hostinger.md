# Deploy on Hostinger

This guide walks through deploying **WatsCRM** on [Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) Managed Node.js hosting, using Supabase for Postgres, Auth, and Storage.

## Before you begin

1. Push your WatsCRM repository to GitHub.
2. Set up your Supabase project and apply all SQL migrations in `supabase/migrations/` — see [Supabase setup](./supabase-setup.md).
3. Have your Meta App Secret (and optional App ID) ready — see [WhatsApp setup](./whatsapp-setup.md).
4. Generate a 64-character hex `ENCRYPTION_KEY`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

## Step 1 — Create the Node.js web app in hPanel

1. Sign in to [Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) and open **hPanel**.
2. Go to **Websites → Add Website** and select **Node.js Web App**.
3. Connect your GitHub account and select your **WatsCRM** repository and branch (typically `main`).
4. Choose **Node.js 22** (WatsCRM requires `>= 22.12.0`).
5. Confirm the build and start commands:
   - **Install command:** `npm ci` (or `npm install`)
   - **Build command:** `npm run build`
   - **Start command:** `npm run start`

## Step 2 — Configure environment variables

In hPanel's **Environment Variables** section for your app, add:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service-role key |
| `ENCRYPTION_KEY` | Your 64-char hex key (keep this constant across redeploys) |
| `META_APP_SECRET` | Your Meta App Secret |
| `NEXT_PUBLIC_SITE_URL` | Your production domain, e.g. `https://crm.yourdomain.com` |
| `NEXT_PUBLIC_APP_LOCALE` | `en`, `ar`, `pt`, `es`, or `ko` (optional, defaults to `en`) |
| `AUTOMATION_CRON_SECRET` | Long random secret if using automation Wait steps or Flows |
| `META_APP_ID` | Optional — required for image-header WhatsApp templates |

> **Remember:** Changing any `NEXT_PUBLIC_*` variable requires a rebuild/redeploy because Next.js inlines public variables at build time.

See [Environment variables](./environment-variables.md) for every optional setting.

## Step 3 — Deploy and attach SSL

1. Trigger a deploy (or push a commit to `main`).
2. Attach your custom domain and ensure HTTPS / Let's Encrypt SSL is active — Meta requires a valid HTTPS certificate for the WhatsApp webhook.
3. Open `https://your-domain.com` and verify it redirects to `/login`.

> **Caching note:** `next.config.ts` already sets `Cache-Control: private, no-store` on HTML routes and `no-store` on `/api/*`, preventing stale HTML from referencing outdated `/_next/static/*` chunks after new deploys.

## Step 4 — Wire up Supabase Auth & Meta Webhook

1. **Supabase Auth:** In Supabase Dashboard → **Authentication → URL Configuration**, set **Site URL** to `https://your-domain.com` and add `https://your-domain.com/**` to **Redirect URLs** (see [Auth emails](./auth-emails.md)).
2. **Meta Webhook:** In Meta for Developers → **WhatsApp → Configuration**, set the Callback URL to `https://your-domain.com/api/whatsapp/webhook` and enter the verify token you configured inside WatsCRM (**Settings → WhatsApp connection**).

## Step 5 — Set up Cron (if using Automations / Flows)

If you use Wait steps in Automations or visual Flows, schedule a periodic HTTP request (every 1–5 minutes) to:

- `GET https://your-domain.com/api/automations/cron`
- `GET https://your-domain.com/api/flows/cron`

Include header `x-cron-secret: <AUTOMATION_CRON_SECRET>`. See [Automations & Cron](./automations-and-cron.md) for details and scheduler examples.

## Other hosting options

WatsCRM is a standard Next.js 16 application and runs anywhere Node.js 22+ is supported:

- **Docker / VPS:** Use the included `Dockerfile` and `docker-compose.yml` — see [Docker deployment](./docker.md).
- **Vercel / Railway / Fly.io:** Set the same environment variables and point your Meta webhook and Supabase Redirect URLs at the deployed HTTPS origin.
