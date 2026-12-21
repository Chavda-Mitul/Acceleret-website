# Acceleret website
> Next.js company website with Payload CMS, blog, case studies and walkthrough requests.

## Tech Stack
| Layer | Technology |
|---|---|
| Language | TypeScript |
| Framework | Next.js 16.4.5, React 19.3.0, Payload 3.91.0 |
| Database | Isolated PostgreSQL 17 via @payloadcms/db-postgres |
| Hosting | VPS1, Ubuntu 24.04, Docker and Nginx; live over HTTPS |
| Auth | Payload users at /admin |
| Email | Amazon SES SMTP via nodemailer for contact-form enquiries (needs SES_SMTP_USER/PASS) |
| Test Runner | Playwright 1.64, desktop and 360px mobile Chrome |

## Directory Structure
- `src/app/(site)`: public pages and contact server action.
- `src/app/(payload)`: CMS admin and REST API.
- `src/collections`, `src/payload.config.ts`: CMS schema and adapters.
- `src/migrations`: committed production database migrations, including content-only ones.
- `src/content`: fixed page copy and confirmed public facts (see content.md).
- `src/scripts`: first-deployment content imports.
- `src/lib`: cached CMS queries, contact delivery and shared utilities.
- `public`: checked-in assets; `media` is untracked persistent CMS storage.
- `tests/e2e`: production browser and validation checks. `tests/fake-ses.ts`: the fake SES SMTP server those runs send contact email to.
- `docs`: editorial guidance and historical launch instructions.

## Critical Rules
- Read root AGENTS.md and docs/go-live.md before launch work; verify documentation against code.
- Never commit credentials, uploaded media, contact submissions or database backups.
- Preserve the database, `media/` and `.data/` across releases.
- Production migrations must run before building against a database.
- PAYLOAD_SECRET and DATABASE_URI are required during build and runtime.
- The documented workflow has owners squash-merge PRs; production follows main.
- Do not modify existing VPS1 applications as part of this deployment.

## Quick Facts
| Key | Value |
|---|---|
| Repo | https://github.com/Chavda-Mitul/Acceleret-website |
| Prod URL | https://acceleret.com |
| VPS1 | srv1922603, 195.35.6.248 |
| CI/CD | GitHub Actions checks and automatic main deployment; first successful production run 38563913113 |
| Test Command | `npm run check` (requires PostgreSQL and local Chrome) |

## Reading Order
| File | When to Read |
|---|---|
| README.md | Every session |
| active-context.md | Every session |
| decisions.md | Before architecture changes |
| known-issues.md | Before debugging or launch |
| testing.md | Before running or changing checks |
| architecture.md | Before changing execution or persistence |
| deployment.md | VPS1 operations, storage, backups and recovery |
| ci-cd.md | GitHub checks and production deployment |
| security.md | CMS bootstrap, HTTPS session cookies and deployment credentials |
| content.md | Before changing any copy, public fact, CTA or case study |
