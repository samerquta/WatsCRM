# Troubleshooting

Common setup and runtime issues in **WatsCRM**, with pointers to dedicated deep-dive guides.

## WhatsApp connection & message delivery

For any error shown when clicking **Save Configuration**, **Test API Connection**, or **Verify with Meta** (expired tokens, wrong IDs, missing permissions, two-step PIN issues, unsubscribed WABAs), see the complete Meta error reference:

→ [WhatsApp connection troubleshooting](./whatsapp-connection-troubleshooting.md)

### Inbound webhook returns `401 Unauthorized`

- Confirm `META_APP_SECRET` in your server environment matches the **App Secret** of the Meta App subscribed to your WABA (under Meta for Developers → App Settings → Basic).
- If you serve WABAs across multiple Meta Apps, list all their secrets comma-separated in `META_APP_SECRET` (see [Multi-WABA](./multi-waba.md)).
- Confirm your reverse proxy forwards the raw request body and `X-Hub-Signature-256` header unmodified.

## Encryption key errors ("Stored access token cannot be decrypted")

WatsCRM encrypts WhatsApp access tokens, AI keys, and webhook signing secrets with `ENCRYPTION_KEY` (AES-256-GCM). If you see a decryption error:

- Verify `ENCRYPTION_KEY` is the exact same 64-character hex value across restarts and environments (local vs. staging vs. production).
- If you intentionally rotated `ENCRYPTION_KEY`, click **Reset Configuration** in **Settings → WhatsApp connection** and re-save your WhatsApp token (and re-enter any saved AI provider keys).

## Auth emails point to `http://localhost:3000`

Supabase falls back to its default **Site URL** (`http://localhost:3000`) whenever your production origin is missing from its **Redirect URLs** allow-list (`https://your-domain.com/**`).

→ Full fix for hosted Supabase and self-hosted Docker: [Auth emails](./auth-emails.md)

## Team invitation links fail with HTTP 400

`POST /api/account/invitations` resolves the link origin from `NEXT_PUBLIC_SITE_URL` first, then `X-Forwarded-Host` / `Host` (checked against `ALLOWED_INVITE_HOSTS` if set).

- Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (no trailing slash) and rebuild, **or**
- Ensure your deployment's hostname is included in `ALLOWED_INVITE_HOSTS` (comma-separated, hostname only without `https://`).

## Changing `NEXT_PUBLIC_*` variables has no effect

Variables starting with `NEXT_PUBLIC_` (including `NEXT_PUBLIC_APP_LOCALE`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL`) are inlined at **build time**.

- Rebuild after changing them (`npm run build`, redeploy on Hostinger, or `docker compose --env-file .env.local up --build -d`).

## Automations Wait steps or Flow timeouts never fire

- Confirm `AUTOMATION_CRON_SECRET` is set in your server environment (without it, `/api/automations/cron` and `/api/flows/cron` return `503`).
- Confirm an external scheduler is calling both endpoints with the `x-cron-secret` header — see [Automations & Cron](./automations-and-cron.md).

## Docker container is unhealthy or unreachable on a custom port

- In `docker-compose.yml`, use `HOST_PORT=8080` in `.env.local` instead of changing `PORT`. Inside the container the server must stay on `PORT=3000`.
- Always pass `--env-file .env.local` when running `docker compose` (see [Docker deployment](./docker.md)).

## OpenAI-compatible AI provider blocked on localhost / private network

- By default, private and link-local hosts are blocked for SSRF protection.
- If you intentionally host Ollama, vLLM, or another OpenAI-compatible service on a private host, explicitly list its exact hostname or IP in `AI_PROVIDER_ALLOWED_PRIVATE_HOSTS` (for example, `127.0.0.1,ollama.internal`).

## Local dev over ngrok / Cloudflare Tunnel returns 403 for `/_next/*`

- Next.js 16 checks `allowedDevOrigins` for dev assets and HMR. Common ngrok, Cloudflare Tunnel, and LocalTunnel wildcards are already allowed in `next.config.ts`.
- For another tunnel domain, set `ALLOWED_DEV_ORIGINS=your-tunnel.example.com` in `.env.local` and restart `npm run dev`.
