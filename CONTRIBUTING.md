# Contributing to WatsCRM

Thank you for contributing to **WatsCRM** (CRM Template for WhatsApp).

## Local development setup

```bash
git clone https://github.com/samerquta/WatsCRM.git
cd WatsCRM

cp .env.local.example .env.local   # fill in Supabase + Meta creds
npm install
npm run dev
```

Full setup instructions (Supabase migrations, WhatsApp Business API,
environment variables, and deployment) live in
[`docs/`](./docs/README.md).

## Dev-loop reference

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port 3000. |
| `npm run build` | Production build (includes Next.js typecheck). |
| `npm run typecheck` | Run `tsc --noEmit`. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the Vitest unit test suite. |
| `npm run format` | Format files with Prettier. |
| `npm run format:check` | Check Prettier formatting without writing changes. |

## Pull requests

Before opening a pull request:

- Branch off the latest `main`.
- Keep each PR focused on one logical change.
- Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` locally.
- Fill in the PR template, including the **Test plan**.
- Update the relevant pages in [`docs/`](./docs/README.md) if behaviour,
  environment variables, or setup steps change.
- Add or update tests under `src/` for bug fixes and new functionality.

## Reporting bugs

Open a bug report using the repository's issue template (`.github/ISSUE_TEMPLATE/bug_report.yml`) and include:

- Steps to reproduce and expected behaviour.
- Commit SHA or release version.
- Runtime environment (local dev, Hostinger, Docker, Vercel, VPS, etc.).
- Relevant server or browser logs (scrub any secrets or tokens first).

## Reporting security issues

**Do not file security issues publicly.** Follow the private disclosure
process in [`.github/SECURITY.md`](./.github/SECURITY.md).
