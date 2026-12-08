# Automations & Cron

WatsCRM includes two automation engines:

1. **Automations (`/automations`)** — rule-based workflows triggered by inbound messages, new contacts, keywords, or schedules, with conditional branches, tagging, webhooks, and **Wait** / **Wait for reply** steps.
2. **Visual Flows (`/flows`)** — branching, interactive button/list WhatsApp conversations built on a visual node canvas.

Because WatsCRM runs as a standard Next.js server (and may run in a container or serverless environment), it does not embed an internal background scheduler. Instead, two authenticated cron endpoints let any external scheduler advance pending work.

## Cron endpoints

Both endpoints require the `AUTOMATION_CRON_SECRET` environment variable to be set and sent in the `x-cron-secret` request header (verified in constant time). If `AUTOMATION_CRON_SECRET` is unset, both return `503 Service Unavailable`.

### 1. `GET /api/automations/cron`

- Resumes due rows in `automation_pending_executions` (from **Wait** steps).
- Expires **Wait for reply** runs whose 24-hour customer reply window has passed.
- Requeues stalled executions.
- **Recommended interval:** every 1 to 5 minutes.

Example call:

```bash
curl -sS -H "x-cron-secret: $AUTOMATION_CRON_SECRET" \
  https://your-domain.com/api/automations/cron
```

Response:

```json
{ "processed": 3, "expired": 1, "requeued": 0 }
```

### 2. `GET /api/flows/cron`

- Sweeps active flow runs that have passed their flow's `fallback_policy.on_timeout_hours` (default 24 hours) and marks them `timed_out`.
- Because WatsCRM enforces one active flow run per contact (`idx_one_active_run_per_contact`), running this sweep ensures contacts who abandon a flow mid-way do not stay blocked from future flow triggers.
- **Recommended interval:** every 5 to 15 minutes (or hourly on low-volume deployments).

Example call:

```bash
curl -sS -H "x-cron-secret: $AUTOMATION_CRON_SECRET" \
  https://your-domain.com/api/flows/cron
```

Response:

```json
{ "swept": 2 }
```

## Generating the secret

```bash
openssl rand -hex 32
```

Set the value as `AUTOMATION_CRON_SECRET` in `.env.local` or your hosting panel.

## Scheduling examples

### Linux / VPS `crontab`

```cron
* * * * * curl -fsS -H "x-cron-secret: YOUR_SECRET" https://your-domain.com/api/automations/cron > /dev/null
*/5 * * * * curl -fsS -H "x-cron-secret: YOUR_SECRET" https://your-domain.com/api/flows/cron > /dev/null
```

### GitHub Actions (scheduled workflow)

```yaml
name: WatsCRM Cron
on:
  schedule:
    - cron: '*/5 * * * *'
jobs:
  tick:
    runs-on: ubuntu-latest
    steps:
      - name: Automations cron
        run: |
          curl -fsS -H "x-cron-secret: ${{ secrets.AUTOMATION_CRON_SECRET }}" \
            "${{ secrets.WATSCRM_URL }}/api/automations/cron"
      - name: Flows cron
        run: |
          curl -fsS -H "x-cron-secret: ${{ secrets.AUTOMATION_CRON_SECRET }}" \
            "${{ secrets.WATSCRM_URL }}/api/flows/cron"
```

### External cron services

Any uptime/cron pinger (such as cron-job.org, Upstash QStash, Cloudflare Workers Cron Triggers, or Hostinger hPanel Cron Jobs) works — configure a `GET` request to each URL with custom header `x-cron-secret`.
