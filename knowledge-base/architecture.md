# Architecture

## System Overview
One Next.js application serves public company pages, Payload's administration interface and its REST API. PostgreSQL stores CMS content and users. Uploads live on disk outside Git. The contact form is a server action that attempts each configured delivery channel and succeeds if any channel succeeds.

## Architecture Diagram
Browser -> Nginx HTTPS -> Next.js / Payload -> PostgreSQL
                                      -> media/ uploads
                                      -> .data/leads.jsonl / Amazon SES SMTP -> support@ / webhook

## Layers & Responsibilities
| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js, React, Tailwind, GSAP | Company pages, animations and contact UI |
| Backend/API | Payload, Next server actions | CMS editing, uploads, contact validation and delivery |
| Database | PostgreSQL | Posts, categories, case studies, media metadata, users |
| Auth | Payload users | CMS sessions and login throttling |
| Storage | Persistent local disk | Uploaded images and optional contact submission archive |
| Hosting | Existing VPS1 Nginx | Exact-host HTTPS routing; new app isolation being configured |
| Testing | Playwright, tsc, ESLint | Public behavior and static validation |

## Data Flow
Public blog and case-study queries use Payload's local API with explicit published-only filters. Next cache tags are invalidated by collection hooks. Production migrations in src/migrations create the schema and, since 2026-12-21, also carry content changes that must reach production with code (20261221_120000 adds four case studies and clears quotes crediting Innodify). src/scripts/seed-work.ts imports missing case studies and cover photos on the first deployment only; existing entries are skipped. The primary CTA leaves the site for the founders' Google Calendar booking page (new tab); the contact form remains the on-site channel. The contact action validates fields and applies spam checks before src/lib/leads.ts delivers to configured channels.

## Key Design Patterns
The integrated CMS shares the application process. Production database migration and content seeding are explicit operations, separate from HTTP runtime. File delivery is a supported server-side contact channel when LEADS_FILE=1.

## External Dependencies
PostgreSQL is required for builds and dynamic CMS routes. Amazon SES (SMTP, ap-south-1) emails each enquiry to support@ when SES_SMTP_USER and SES_SMTP_PASS are set (src/lib/lead-email.ts); if SES is down, the request still lands in the leads file. The webhook is an optional, unconfigured channel. Gmail SMTP is used only for admin email when SMTP_PASS exists. Google Analytics (ID in the site layout) loads only in production builds outside CI.

## Scalability & Limits
VPS1 also runs unrelated applications. Build workloads should run off-host. One site process and one isolated PostgreSQL database suffice for the current scope; uploaded media and caches must remain writable and persistent as appropriate.

## What NOT to Do
- Do not use a static export for this app.
- Do not share another application's database role or expose PostgreSQL publicly.
- Do not overwrite uploads or contact records during a release.
- Do not infer email delivery from a successful file-only contact submission.

## Related documentation
See [testing.md](testing.md), [known-issues.md](known-issues.md), and the launch checklist at ../docs/go-live.md.
