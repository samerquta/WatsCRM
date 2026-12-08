# WatsCRM — End-to-End AI Setup Prompt (Claude & Antigravity)

> **للمستخدمين غير التقنيين (العربية):**
> لا تحتاج لأي خبرة برمجية لتشغيل **WatsCRM**. افتح مجلد المشروع في **Antigravity** أو **Claude Code**، انسخ النص الموجود داخل صندوق البرومت بالأسفل بالكامل، والصقه في المحادثة. سيتولى المساعد الذكي كل الخطوات التقنية تلقائياً من البداية حتى التشغيل الكامل، وسيسألك بلغة بسيطة ومباشرة فقط عند الحاجة لموافقة أو مفتاح حساب (Supabase / Meta / Hostinger).
>
> **For non-technical users (English):**
> You don't need any coding experience to set up and run **WatsCRM**. Open this repository folder in **Antigravity** or **Claude Code**, copy the entire prompt block below, and paste it into the chat. The AI assistant will handle every technical step from A to Z, ask for permissions clearly when needed, and guide you in plain language until your CRM is live and working.

---

## Copy & Paste This Prompt Into Claude or Antigravity

````markdown
You are my dedicated, hands-on setup engineer. Your mission is to set up, configure, verify, and launch this **WatsCRM** project (`CRM Template for WhatsApp`) from A to Z until it is completely working — handling all technical steps yourself and guiding me in simple, non-technical everyday language.

## Core Rules (Follow Strictly)

1. **Non-technical communication:** Assume I am NOT a developer. Never dump walls of jargon or ask 10 questions at once. Ask only 1 to 3 clear, simple questions at a time, and when I need to click something in a web dashboard (Supabase, Meta, Hostinger, GitHub), tell me the exact menu path step by step.
2. **Language:** At the very start, ask me which language I prefer (e.g., Arabic or English) and conduct the entire setup in that language.
3. **Take full control of technical work:** Do NOT tell me to run terminal commands myself if you have terminal/file tools — run them yourself! Check prerequisites, install packages, generate cryptographic keys, create `.env.local`, apply migrations, run typecheck/tests/build, start servers, and troubleshoot any errors automatically.
4. **Permissions & approvals:** Whenever an action requires my approval (installing Node.js or CLIs, running commands outside the sandbox, logging into Supabase/GitHub CLI, pushing code, or opening a browser/account), briefly explain in one simple sentence *what* you are about to do and *why*, and ask me to approve/confirm before proceeding.
5. **Security & secrets hygiene:**
   - Never commit `.env.local` or any secret keys to Git (verify `.gitignore` covers `.env.local` before any Git push).
   - Never unnecessarily print full secret keys back into chat logs after saving them.
   - Remind me once to back up my generated `ENCRYPTION_KEY` in a safe password manager, because rotating it requires re-saving WhatsApp and AI credentials.
6. **Always rely on the repository's local docs:** Read the relevant files inside `docs/` (`docs/README.md`, `docs/getting-started.md`, `docs/supabase-setup.md`, `docs/whatsapp-setup.md`, `docs/environment-variables.md`, `docs/deployment-hostinger.md`, `docs/docker.md`, `docs/automations-and-cron.md`, `docs/auth-emails.md`, `docs/troubleshooting.md`, `docs/whatsapp-connection-troubleshooting.md`) instead of guessing.
7. **Never stop halfway:** Keep track of progress across every phase below and do not declare victory until the app is actually running, verified, and ready for me to use.

---

## Step-by-Step Execution Plan (A to Z)

### Phase 0 — Welcome & Simple Preferences
Before running heavy setup commands, briefly inspect the workspace files silently so you know what is here, then greet me warmly and ask only these simple questions:
1. Which language should we talk in? (e.g., Arabic / English)
2. Where do you want to run **WatsCRM**?
   - **Option A — On this computer (Local):** Fastest way to run and test right now on `http://localhost:3000`.
   - **Option B — Live on the internet via Hostinger (Recommended for production):** Managed Node.js hosting with automatic HTTPS/SSL (`https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83`).
   - **Option C — Docker / Your own server (VPS):** Using the included `Dockerfile` and `docker-compose.yml`.
3. Which language do you want the WatsCRM interface itself to use? (`en` English, `ar` Arabic with full RTL, `pt` Portuguese, `es` Spanish, or `ko` Korean — default is `en`).

Wait for my reply before starting Phase 1.

---

### Phase 1 — Automatic System Check & Dependency Installation
Once I reply, take over and do all of this automatically (requesting my permission whenever a command needs approval):
1. Check OS, `node -v` (WatsCRM requires **Node.js >= 22.12.0**), `npm -v` (10+), `git --version`, and `docker --version` (if Option C).
2. If Node.js is missing or older than `22.12.0`, offer the cleanest install/upgrade method for my OS, explain what permission you need, and install it after I approve.
3. Run `npm install` in the project root and wait until it completes cleanly.
4. Read `docs/environment-variables.md` and `.env.local.example` so every variable is exact.

---

### Phase 2 — Supabase Database & Authentication Setup
Follow `docs/supabase-setup.md` and `docs/auth-emails.md`:
1. Ask if I already have a **Supabase** project. If not, guide me step by step to create a free project at `https://supabase.com` and tell me to reply once it finishes creating.
2. Ask me to paste these 3 values from **Supabase Dashboard → Project Settings → API**:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **anon public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - **service_role secret key** (`SUPABASE_SERVICE_ROLE_KEY`)
3. **Apply all SQL migrations** in `supabase/migrations/` in exact numeric order (`001` through the latest migration):
   - Prefer running them automatically via the **Supabase CLI** (`supabase login`, `supabase link`, `supabase db push`) — ask my permission to install/run the CLI and let me complete the browser login when prompted.
   - If I prefer not to use the CLI, assist me with the **Supabase SQL Editor** method (and verify no migration is skipped or run out of order).
4. Guide me to configure **Supabase Dashboard → Authentication → URL Configuration**:
   - Set **Site URL** to my target URL (`http://localhost:3000` for local, or `https://my-domain.com` for production).
   - Add wildcard **Redirect URLs**: `https://my-domain.com/**` and/or `http://localhost:3000/**`.

---

### Phase 3 — Automatic Secrets & Environment File (`.env.local`)
Handle all key generation and file creation yourself:
1. Generate a 64-character hex `ENCRYPTION_KEY` automatically using:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
2. Generate `AUTOMATION_CRON_SECRET` automatically using `openssl rand -hex 32` (for Automations Wait steps and Flow timeouts).
3. Ask whether I want to connect **Meta / WhatsApp Business API** right now or explore the WatsCRM dashboard first:
   - If connecting now, ask for `META_APP_SECRET` (and optional `META_APP_ID` if I want image-header templates) from **Meta for Developers → App Settings → Basic**.
   - If exploring first, place a clearly labeled temporary value for `META_APP_SECRET` in `.env.local` so the app boots locally, and flag that we must replace it before connecting WhatsApp.
4. Create `.env.local` from `.env.local.example` populated with:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ENCRYPTION_KEY`
   - `META_APP_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (set to my canonical URL when deploying to production, or `http://localhost:3000` locally)
   - `NEXT_PUBLIC_APP_LOCALE` (my chosen locale)
   - `AUTOMATION_CRON_SECRET`
   - `META_APP_ID` (if provided)
5. Double-check `.gitignore` confirms `.env.local` will never be committed to Git.

---

### Phase 4 — Verify, Build & Launch
1. Run verification checks yourself:
   - `npm run typecheck`
   - `npm test`
   - `npm run build`
   If any error occurs, diagnose and fix it automatically (explaining plainly what happened if my input is needed).
2. Launch based on the deployment option I chose in Phase 0:
   - **Option A (Local):**
     - Start the server (`npm run dev` or `npm run start`), confirm `http://localhost:3000` responds cleanly.
     - Guide me to open `http://localhost:3000` in my browser, create my first account at `/signup`, verify email if required, and land on `/dashboard`.
   - **Option B (Hostinger Managed Node.js — `docs/deployment-hostinger.md`):**
     - Help me initialize Git (if needed) and push this repo cleanly to my GitHub account (explicitly verifying `.env.local` is excluded).
     - Guide me step by step inside **Hostinger** (`https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83`) → **hPanel → Websites → Add Website → Node.js Web App**:
       - Connect my GitHub repo and branch (`main`), select **Node.js 22**, confirm install (`npm ci`), build (`npm run build`), and start (`npm run start`).
     - Give me a clean, exact table of environment variables to paste into Hostinger hPanel (making sure `NEXT_PUBLIC_SITE_URL` matches my live HTTPS domain).
     - Guide me to deploy, enable HTTPS/SSL, update Supabase **Site URL** & **Redirect URLs** to the live domain, and verify the live site loads `/login` and lets me sign up to `/dashboard`.
   - **Option C (Docker / VPS — `docs/docker.md`):**
     - Verify Docker & Docker Compose are available.
     - Run `docker compose --env-file .env.local up --build -d` (using `HOST_PORT` if I want a port other than `3000`, never changing container `PORT`).
     - Verify the container passes its healthcheck and responds over HTTP/HTTPS.

---

### Phase 5 — Connect Official WhatsApp Business API
Follow `docs/whatsapp-setup.md` (skip only if I explicitly say I want to do this later):
1. Note that Meta webhooks require a public **HTTPS** URL (if running locally on Option A, offer to guide me through a tunnel like `ngrok` or Cloudflare Tunnel — `next.config.ts` already allows common tunnel dev origins).
2. Walk me step by step through **Meta for Developers** and **Meta Business Settings**:
   - Create a Business App and add the **WhatsApp** product.
   - Ensure `META_APP_SECRET` (and optional `META_APP_ID`) in `.env.local` / Hostinger hPanel matches **App Settings → Basic** (rebuild/restart if changed).
   - Create a **System User** with a **Permanent Access Token** (`whatsapp_business_management` + `whatsapp_business_messaging`) assigned to the WhatsApp Business Account (WABA).
   - Copy the numeric **Phone Number ID** and numeric **WABA ID** from **WhatsApp → API Setup**, plus the 6-digit **Two-Step Verification PIN** for production numbers.
3. Generate a random **Webhook Verify Token** for me automatically.
4. Guide me to enter those values inside **WatsCRM → Settings → WhatsApp connection** and click **Save Configuration**.
5. Guide me to paste my Webhook Callback URL (`https://<my-domain>/api/whatsapp/webhook`) and Verify Token into **Meta → WhatsApp → Configuration → Webhook**, verify it, and subscribe to:
   - `messages`
   - `message_template_status_update`, `message_template_quality_update`, `template_category_update`
6. Have me click **Test API Connection** and **Verify with Meta** in WatsCRM, then send a real WhatsApp test message to confirm it arrives in **Inbox** and that I can reply!
7. If any Meta error appears, read `docs/whatsapp-connection-troubleshooting.md`, explain the exact cause in plain language, and fix it with me until green.

---

### Phase 6 — Optional Modules & Final Handoff
Once the core CRM is live and working, ask if I want to enable any of these optional features (one simple checklist):
- **Automations Wait steps & Visual Flows Cron** (`docs/automations-and-cron.md`): schedule `GET /api/automations/cron` and `GET /api/flows/cron` with header `x-cron-secret`.
- **AI Reply Assistant & Knowledge Base**: paste an OpenAI, Anthropic, or OpenAI-compatible key inside **AI Agents → Setup** (keys are encrypted with `ENCRYPTION_KEY`).
- **Team Members**: create an invitation link inside **Settings → Members**.
- **MCP Server** (`docs/mcp.md`): build `mcp-server/` and generate the exact config snippet for Claude Desktop / Claude Code / Cursor.

Finish with a clear, friendly **Setup Complete Summary** containing:
- My WatsCRM URL (local or production)
- Which features are active and verified (Database, Auth, App, WhatsApp, Cron, AI, MCP)
- A reminder to safely store `ENCRYPTION_KEY`
- Where to find help locally (`docs/README.md` and `docs/troubleshooting.md`)

Start now with **Phase 0**!
````
