# Changelog

## 2026-12-21 — Trust block: "Hundreds / projects delivered" replaces "20+ systems shipped"
**What**: The first item in the home page's trust block now reads "Hundreds / projects delivered" instead of "20+ systems shipped".
**Why**: The founder withdrew the count, because "20 systems in 5 years" undersells the work. "Hundreds" counts every website, app, automation and bot delivered since 2020 under Techgeekz, Innodify and Acceleret, and the founder confirmed it on 2026-12-21. "Projects" is used rather than "systems" so the claim stays accurate.
**Impact**: A copy-only change to one trust fact; layout and the other four facts are unchanged. The value is 8 characters, shorter than the existing "Since 2020". content.md now lists any count of systems as declined.
**Files Changed**: src/content/international.ts, tests/e2e/international.spec.ts, knowledge-base/content.md, changelog.md, active-context.md
**Tests**: international.spec.ts now checks for the "Hundreds" fact and fails if "systems shipped" appears in the trust block. typecheck and lint pass. On a throwaway PostgreSQL 17 cluster in %TEMP% (port 55432, acceleret_test), `NODE_ENV=production npm run build:prod` (migrations and production build) passed on its first run. The trust-block test passed on desktop and mobile-360 (2/2). The full suite was not run locally because this is a one-string copy change; the PR and merged-main CI runs cover it.
**Commit**: the PR commit on branch trust-hundreds-projects

- package-lock.json is left out: the local npm 10.8.2 strips the `libc` fields again (as in the 16.4.5 upgrade entry below).

## 2026-12-21 — Upgrade Next.js to 16.4.5 for published security advisories
**What**: Upgraded next, eslint-config-next and @next/third-parties from 16.4.0 to 16.4.5. No application code changed.
**Why**: next@16.4.0 is affected by ten published advisories, two of them critical unauthenticated RCEs (ISSUE-008). It also made every agent-run `next build` stop once with SecurityFatalError.
**Impact**: Patch release within 16.4. Payload 3.90.2 accepts next >=16.3.3 <17, so Payload is unchanged. Production picks it up on the next main deploy, which runs npm ci from the lockfile. The build's route table is unchanged.
**Files Changed**: package.json, package-lock.json, knowledge-base/README.md, changelog.md, decisions.md, known-issues.md, active-context.md
**Tests**: Same throwaway PostgreSQL 17 database before and after (migrate, then seed:work and seed:blog with SEED_PUBLISH=1, all with NODE_ENV=production). typecheck and lint pass; ten Python deployment tests pass. The production build on 16.4.0 stopped once with SecurityFatalError; on 16.4.5 it passes on the first run with no notice. Playwright (E2E_PORT=3229): 112 passed, 34 skipped, 0 failed both before and after, with identical per-test outcomes. Checked by hand against `next start`: the SVG product logo, case-study and blog images through /_next/image, /api/case-studies, sitemap, RSS, robots, /admin, the /work redirect, 404 and the security headers. The npm advisory bulk endpoint reports no advisories for next@16.4.5. After merging main f2637c8 (PR #20) into the branch, everything was re-run on a fresh database (three migrations, including the cover uploads, then both seeds): typecheck, lint, Python tests and the build pass, and Playwright passed 130 with 34 skipped, 0 failed, the same count PR #20 reported on 16.4.0. No automated test added: this is a dependency-only change with no new behaviour, and the existing suite is the regression check.
**Commit**: the PR commit on branch claude/next-security-upgrade-93aa8b

- 16.4.5 is the release that carries the fixes. 16.4.6 only adds bug-fix backports, including automatic compression of route-handler responses. 16.5.3 is what `next upgrade --agent=security` would pick (the newest release in the major).
- The lockfile diff is limited to the Next packages. The local npm 10.8.2 drops the `libc` fields of 38 Linux optional packages, and `npm install` also re-resolved an unrelated dev dependency (fastq 1.20.3 → 1.20.5); both were kept out (see decisions.md). The lockfile's root entry for @payloadcms/email-nodemailer now matches the exact 3.90.2 in package.json (it said ^3.90.2).
- `npm audit` still lists 31 advisories in other packages (ISSUE-009); next is no longer among them.
- ISSUE-005 (the build notice, added by PR #20) is now marked Resolved and points to ISSUE-008.

## 2026-12-21 — International buyer copy, booking CTA, founders and four new case studies
**What**: Implemented the founder-confirmed parts of the 17 Dec 2026 international copy pack: new home title/meta, a trust block, a time-zone section, a buyers' FAQ, a Google Calendar booking CTA, founder photos/roles/LinkedIn, Kliently on /products, and a content migration adding four case studies and removing the three quotes that credited Innodify.
**Why**: The owner wants acceleret.com to convert buyers in North America, the UK/Europe and the Gulf, using only facts the founders confirmed in chat on 21 Dec 2026 (see content.md).
**Impact**: Every "Book a walkthrough" button became "Book a call" / "Book a 30-minute call" and now opens the external booking page in a new tab; the contact form button reads "Send request". Production gains four published case studies (order 1–4, with designed covers) on the next deploy, and three jewellery case studies lose their quotes. Founder roles were swapped to match the company profile (Shivanshu: clients and operations; Abhishek: engineering and product).
**Files Changed**: src/content/{site,seo,services,process,products,team,international}.ts; src/components/BookingLink.tsx; src/components/international/{TrustBlock,TimeZones,Faq}.tsx; src/components/{CtaBand,home/Hero,chrome/Header,chrome/MobileMenu,contact/ContactForm,team/Team}.tsx; src/app/(site)/{page,not-found,how-we-work/page,contact/page}.tsx and globals.css; src/styles/international.css; src/lib/schema.ts; next.config.ts (images.localPatterns adds /team/**); public/team/*.webp; src/migrations/20261221_120000_international_case_studies.ts and index.ts; src/scripts/seed-work.ts; tests/e2e/{site,international}.spec.ts; knowledge-base files.
**Tests**: New tests/e2e/international.spec.ts (8 tests × 2 projects, including the designed covers) covers the title/trust block, booking links (new tab, noopener), time-zone table, FAQ open/close and FAQPage JSON-LD, the short home FAQ, founder photos/roles/LinkedIn, Kliently, and the migrated case studies with no Innodify quote. site.spec.ts updated for the new CTA and form button. typecheck and lint pass; production build passes; ten deployment tests pass; after rebasing onto main's on-page SEO work the full Playwright suite passed 130 with 34 intentional skips (seo.spec.ts runs on desktop only, plus the existing device/pure-logic skips). Migration verified on a production-shaped local database (7 existing studies with quotes → 11 studies, 3 Innodify quotes cleared, Mahalaxmi quote kept), on a fresh database (CI path: 4 created), re-run over existing slugs (all left unchanged) and migrate:down (4 removed); with covers, all four upload and generate their card, content and share sizes.
**Commit**: not committed yet

- The booking page is the founders' Google Calendar appointment schedule (https://calendar.app.google/MKBYRMV8bK42tfZb7): Mon–Sat 8:00am–2:00am IST, 4-hour notice, Google Meet. site.callHours must stay in step with it.
- Time-zone rows are derived from those hours: whole working day in Dubai and London; 9:00am–3:30pm ET (4:30pm in summer) for New York/Toronto.
- Rebased onto main after PR #19 (on-page SEO): the home, team, contact, products and case-studies titles/descriptions now satisfy seo.spec.ts (titles ≤ 60, descriptions 120–160); the button effect (VenomString) sits inside BookingLink; founders' LinkedIn profiles are added to the Organization and AboutPage structured data; new case-study tags (Portal, CRM, Automation, AI, Mobile app, Web app) link them to their services.
- At the owner's request, the four new case studies get designed 1600 × 900 covers (src/migrations/covers/*.jpg, drawn in HTML/SVG with the site's Kalam/Anek fonts and colours), uploaded to Media by the migration.
- Office address is 908 International Wealth Center (owner confirmed; already on main).
- Deliberately not built: the paid Workflow Map (founders declined), pricing/currency/support-plan copy (unconfirmed), new service and industry pages (growth layer), a new-business email (support@ stays).
- public/products/travel-crm.svg is no longer referenced (Kliently shows as a wordmark); it was left in place.

## 2026-10-14 — Verify the first automatic production deployment
**What**: Recorded the owner-authorized squash merge of PR #13 and successful GitHub-originated deployment of c85295c20aea5c3132cfa5765c80dcde22633ec1.
**Why**: Establish that CI/CD actually deployed merged main and preserved live content, beyond passing pull-request checks.
**Impact**: Hosting and CI/CD activation are complete. This follow-up changes local launch documentation only; external contact notifications remain unconfigured.
**Files Changed**: docs/go-live.md, knowledge-base/README.md, active-context.md, ci-cd.md, deployment.md, testing.md, changelog.md
**Tests**: Main Actions run 38563913113 passed typecheck, lint, migrations, production build, ten deployment tests and 87 browser tests with nine intentional skips. Deploy VPS1 passed and its public release header matched the merge SHA. Repeated live route/content/media/auth/redirect/404 checks passed, the saved contact receipt persisted exactly once, and all 58 unrelated containers matched baseline. Both timers remained active; the scoped certificate renewal dry run passed. No automated test added because this follow-up only records directly observed results; documentation was reviewed with git diff --check.
**Commit**: `c85295c20aea5c3132cfa5765c80dcde22633ec1` (verified production release)

- Successful workflow: https://github.com/Chavda-Mitul/Acceleret-website/actions/runs/38563913113.
- Confirmed one CMS user, seven case studies and zero example blog posts after the automatic update.
- Reloaded the live website in the browser and captured fresh visual evidence after deployment.
- Stopped the temporary local verification PostgreSQL process without deleting its files.

## 2026-10-14 — Host acceleret.com on VPS1 and add gated GitHub deployment
**What**: Deployed the supplied main website over HTTPS and added the GitHub validation/deploy workflow, tested server helpers, isolated database/storage, restricted deployment identity and nightly backups.
**Why**: Host the supplied website on VPS1 at acceleret.com and deploy successful main changes automatically.
**Impact**: New site infrastructure only. All 58 pre-existing containers are unchanged. The website is live; the documented owner must merge setup PR #13 to activate automatic main deployment.
**Files Changed**: .github/workflows/ci-cd.yml, deploy/vps/*, src/scripts/seed-ci.ts, .gitattributes, .gitignore, .env.example, README.md, docs/deploy-vps.md, docs/go-live.md, knowledge-base/*
**Tests**: Local and GitHub typecheck/lint/migrations/build and 87 browser tests pass, with nine intentional skips. Ten Python deployment regressions, Python compilation, shell syntax and actionlint pass. Live route/content/media/auth/redirect/404/contact checks pass; both timers are active. Restricted SSH backup succeeds and a shell command is rejected. Nginx cookie configuration was checked with nginx -t and actual allowed/denied HTTP requests; no unit test added because it is configuration only. Final PR checks run again after the helper update.
**Commit**: `a65d130` (initial setup; follow-up fixes in this PR)

- Production builds use the actual CMS inside a resource-limited container; isolated CI content is never shipped to visitors.
- Every update preserves media/contact data, backs up the database and health-checks a candidate before Nginx promotion. Failed promotion restores the prior proxy.
- The first CMS user is provisioned privately before public routing. External email credentials remain unconfigured.
- No automatic file, release, image or backup deletion is installed. No root operator key is stored in GitHub.
- Fixed a reproduced first-deploy rollback caused by checking HTTPS before Nginx replacement workers served the new configuration; the helper now waits for the exact release header.
- Verified CMS login and added the missing Secure session-cookie flag at the HTTPS proxy. The generated administrator credential is kept in a private local handoff file outside Git.
- CI fixture creation was run twice against an isolated acceleret_ci database; it retained one case study.
- A post-launch database/media/contact backup was copied privately off-host; pg_restore read the archive manifest successfully. No full database restore drill was performed.

## 2026-10-14 — Establish deployment knowledge base
**What**: Added task-relevant architecture, testing, decisions and launch status documentation from the inspected repository.
**Why**: The authorized hosting and CI/CD task found no knowledge-base folder.
**Impact**: Documentation only; no application behavior changed.
**Files Changed**: knowledge-base/README.md, active-context.md, decisions.md, known-issues.md, testing.md, architecture.md, changelog.md
**Tests**: Not run yet; documentation cross-checked with source, existing tests, deployment docs and read-only VPS inspection. No automated test added because this entry documents existing behavior only.
**Commit**: Not yet committed

- Verified that the site requires Next.js, Payload, PostgreSQL and persistent uploaded media.
- Recorded external notification and first-admin bootstrap requirements without claiming deployment completion.
