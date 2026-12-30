# Changelog

## 2026-12-30 — /products heading reads "Alongside custom work, we build products."
**What**: Dropped "of our own" from the heading. The share image now takes its text from the same constant, `productsIntro`.
**Why**: Products that aren't Acceleret's own may join the page later, in tabs. The share image had its own copy of the line, which could fall behind.
**Impact**: Heading and share image only. No tabs yet, because Kliently is the only product.
**Files Changed**: src/content/products.ts, src/app/(site)/products/opengraph-image.tsx, knowledge-base/changelog.md, content.md, active-context.md
**Tests**: Typecheck, lint and production build pass, and so do international.spec.ts, seo.spec.ts and the /products and navigation checks in site.spec.ts. No new test: the heading and the image now share one constant.
**Commit**: this PR

## 2026-12-30 — /products explains what Kliently does
**What**: Under Kliently's card, /products now shows four features with real screens (WhatsApp inbox, portal prices, quotations, bookings and money), an "Also in Kliently" list of six, a "Good to know" list (who it's for, where it runs, where the data lives, how to try it), and links to kliently.in/demo and /pricing.
**Why**: The page held one card with one sentence, so a visitor had to leave the site to learn what the product does.
**Impact**: Copy, styles and four checked-in screenshots; no database or dependency change. The page's title and description are unchanged. A second product added to src/content/products.ts gets the same layout.
**Files Changed**: src/content/products.ts, src/components/products/ProductDetails.tsx, src/app/(site)/products/page.tsx, src/styles/pages.css, next.config.ts (images.localPatterns adds /products/**), public/products/kliently/*.webp, tests/e2e/international.spec.ts, knowledge-base/changelog.md, content.md, active-context.md
**Tests**: One new test in international.spec.ts: each feature's heading and screenshot load, the demo and pricing links are right, and neither a rupee price nor the partner agency's name appears in the page's text. The existing Kliently test now matches the heading exactly, because "Also in Kliently" also contains the name. Run as CI does (fresh `acceleret_ci` database in a throwaway postgres:17-alpine container): typecheck, lint, ten deployment tests, migrations, seeds and build pass. The full suite, on top of PR #30 and run as two parallel parts, passed 143 tests with 41 intentional skips.
**Commit**: this PR

## 2026-12-26 — Main page titles and descriptions can be edited at /admin
**What**: A new "Page titles" collection (`page-seo`, group Settings) holds an optional search title and description for each of the nine fixed pages. The pages read it through src/lib/page-seo.ts; an empty field shows the built-in text from src/content/seo.ts. Also: a nested list in an article no longer shows a stray bullet or number beside it.
**Why**: Blog posts and case studies already had an SEO tab, but changing a main page's title needed a code change and a deploy.
**Impact**: Nothing changes on the site by itself: migration 20261226_055505_page_titles adds nine empty rows. Rows can be edited but not added or removed in the CMS. The structured data, the RSS feed and the share images keep using the built-in text.
**Files Changed**: src/collections/PageSeo.ts, src/collections/revalidate.ts, src/lib/page-seo.ts, src/payload.config.ts, src/payload-types.ts, src/migrations, the nine page.tsx files under src/app/(site), src/components/blog/RichText.tsx, src/content/seo.ts, src/scripts/seed-ci.ts, tests/e2e/seo.spec.ts, docs/blog-editing.md, knowledge-base/changelog.md, content.md, testing.md
**Tests**: Two new tests in seo.spec.ts: an edited title replaces the built-in one while an empty description keeps it (seed-ci.ts edits /privacy), and the collection can't be read or changed without signing in. Typecheck and lint pass. Run as CI does (fresh `acceleret_ci` database, migrate, both seeds, build): 141 passed, 41 intentional skips. The migration was also applied to a copy of a database that already had content.
**Commit**: this PR

## 2026-12-22 — Structured data names the trust block's markets; the contact share card follows the page
**What**: The structured data's `areaServed` (Organization, its contact point, the Surat office and each service) now lists India, North America, UK, Europe and Gulf instead of "IN". It reads `markets` in src/content/international.ts, which also writes the trust block's sentence, so the two can't drift. The /contact share image now takes its heading and subtitle from site.ts.
**Why**: After PR #20 the home page says "operations teams in India, North America, the UK, Europe and the Gulf", but the markup still told search engines the company served India alone. The /contact share card still read "Tell us what runs on WhatsApp and Excel today." / "Book a 30-minute operations walkthrough" after the page changed to "WhatsApp, email and Excel" and "Book a 30-minute call".
**Impact**: Markup and share image only; the visible trust sentence is unchanged, character for character. `inLanguage` stays en-IN: India is still one of the markets.
**Files Changed**: src/content/international.ts, src/lib/schema.ts, src/app/(site)/contact/opengraph-image.tsx, tests/e2e/international.spec.ts, knowledge-base/changelog.md, content.md, active-context.md
**Tests**: Two new tests in international.spec.ts: the trust sentence and the Organization's `areaServed` name the same markets, and the /contact share card's alt text is the page's heading and its image serves. Typecheck and lint pass. Run as CI does (fresh `acceleret_ci` database in a throwaway postgres:17-alpine container, CI's credentials, `npm run migrate`, `seed:blog`, `seed-ci.ts`, `npm run build`): the full suite passed 139 tests with 39 intentional skips, run as two halves with their own ports and output folders.
**Commit**: this PR

## 2026-12-21 — Fix the flaky pencil test
**What**: The pencil test in tests/e2e/site.spec.ts now presses the mouse again until the page responds, instead of pressing once right after loading.
**Why**: It failed on GitHub for main 3d6f3ee (ISSUE-012), which skipped that commit's deploy until the job was re-run.
**Impact**: Test-only; no site code changed. The test can take a few seconds longer on a slow machine, up to 15 s for the press.
**Files Changed**: tests/e2e/site.spec.ts, knowledge-base/changelog.md, known-issues.md, testing.md, active-context.md
**Tests**: Reproduced on a CPU throttled 4× with a temporary spec (moved to the Recycle Bin afterwards): pressing once right after load failed 8/8, pressing until the page takes it passed 8/8, twice. The fixed test passed 10/10 unthrottled, all of site.spec.ts passed (57 passed, 5 skipped), and typecheck and lint pass. The production build was reused: no code has changed since b53fbcd.
**Commit**: this PR

## 2026-12-21 — Contact-form email confirmed live (ISSUE-001 resolved)
**What**: Verified that a real enquiry from acceleret.com/contact reaches the inbox behind support@acceleret.com, with Reply-To set to the enquirer, and marked ISSUE-001 resolved.
**Why**: The task was done only when a live enquiry arrived in support@ (the founder's request, via the HQ session).
**Impact**: Every website enquiry now reaches support@ → the founders' Gmail, where Muse watches it; the leads file keeps a copy. Gmail files them under the Updates tab, not Primary.
**Files Changed**: knowledge-base/changelog.md, known-issues.md, active-context.md; docs/go-live.md
**Tests**: No automated test added because only documentation changed; the code's tests landed in PR #25. Live check on release ca59a51 (container has both SES settings, checked as present without reading them): one labelled enquiry (name "Claude Test", company "SES live test 2026-12-21", email ses-delivery-test@example.com) showed the thank-you; the container logged no `[leads] channel failed`; the leads file has the copy; Gmail (read through the connector) received it in about 8 seconds in the Inbox with From website@acceleret.com, To support@acceleret.com, Reply-To "Claude Test <ses-delivery-test@example.com>", DKIM pass (acceleret.com and amazonses.com), DMARC pass, ARC pass, SPF softfail (expected: Hostinger forwards through MailChannels).
**Commit**: this PR

- Route seen in the headers: SES ap-south-1 (76.223.180.26) → Hostinger MX de-fra-smtpin7.hostinger.io (SPF pass for mailer.acceleret.com, DKIM pass, DMARC pass) → MailChannels relay → Gmail.
- The test enquiry stays in the production leads file and in Gmail, labelled as a test.

## 2026-12-21 — GitHub deploys reach VPS1 again; PR #25 went live without SES credentials
**What**: Recorded that GitHub's Deploy VPS1 job works again (ISSUE-011 resolved) and that it deployed b53fbcd (PR #25, contact-form email through SES) at 13:07–13:11 UTC.
**Why**: The notes still said every merge needed a manual deploy. Merging #25 deployed it automatically, before the owner had added the SES SMTP credentials to app.env.
**Impact**: b53fbcd went live without SES_SMTP_USER and SES_SMTP_PASS, so it wrote only the leads file. The owner then created IAM user `acceleret-website-ses-smtp` (SMTP credentials, group AWSSESSendingGroupDoNotRename) and added both values to app.env (checked by count, format and length only). This notes change is the release that loads them.
**Files Changed**: knowledge-base/changelog.md, known-issues.md, deployment.md, ci-cd.md, active-context.md, security.md
**Tests**: No automated test added because only documentation changed. Checked live on b53fbcd: X-Acceleret-Release b53fbcd02b27abdd35df6541f40670239b557312; /, /contact, /case-studies, /blog, /services, /team, /admin/login and /sitemap.xml return 200 and an unknown path 404; the container is running with 0 restarts and no error lines (Payload's existing "No email adapter" warning concerns admin password resets); app.env has LEADS_FILE=1, LEADS_TO_EMAIL=support@acceleret.com and an @acceleret.com sender, and no SES credentials yet (checked by line counts, no values read).
**Commit**: this PR

- Deploy VPS1 results on main: f2637c8 failed (07:58 UTC re-run), 4f7fd26 failed (08:34), cbcb5fa failed (09:50); 5aadeb1 succeeded (10:38, already serving the manual deploy), bba3f92 (10:52) and b53fbcd (13:07). The cause of the timeouts was not found; nothing was changed on VPS1.
- Disk after the sixth release of the day: 19 GiB free of 96 GiB (81% used).

## 2026-12-21 — Contact form emails every enquiry to support@ through Amazon SES
**What**: Each walkthrough request is now emailed through Amazon SES (SMTP, ap-south-1) to support@acceleret.com, with Reply-To set to the enquirer, and still written to the leads file as the backup copy. Resend support is removed.
**Why**: Founder's request, relayed by the HQ session (ISSUE-001 here, ISSUE-002 in HQ): Muse checks support@ ten times a day and reports new enquiries on WhatsApp, but website enquiries only reached the leads file. SES already sends for acceleret.com (the newsletter).
**Impact**: Nothing changes in production until SES_SMTP_USER and SES_SMTP_PASS are in `/opt/acceleret/secrets/app.env` and a release starts after that; without them the form keeps writing only the leads file. The visitor sees the thank-you when either channel succeeds; a failed email is logged as `[leads] channel failed` and kept in the file. nodemailer (already installed by Payload, 10.6.9) is now a direct dependency; no package is added to node_modules.
**Files Changed**: src/lib/lead-email.ts (new), src/lib/leads.ts, package.json, package-lock.json (one line), playwright.config.ts, tests/fake-ses.ts (new), tests/e2e/contact-email.spec.ts (new), .env.example, docs/deploy-vps.md, docs/go-live.md, knowledge-base/README.md, architecture.md, decisions.md, deployment.md, known-issues.md, security.md, testing.md, active-context.md, content.md (phone and postcode facts, no site change)
**Tests**: Added tests/e2e/contact-email.spec.ts (5 tests, desktop): the email reaches a fake SES with the right envelope, From, To, Reply-To, subject and body after SMTP login; when SES refuses it the enquiry is still in the leads file and the visitor still sees the thank-you; SES defaults (ap-south-1, 465, TLS; STARTTLS required off loopback); credentials must both be set; CR/LF typed into the form cannot add Bcc/Cc headers. typecheck, lint and `npm run build` pass against the throwaway PostgreSQL 17 cluster (port 55432, acceleret_test); the full suite passed 135 with 39 intentional skips; the 10 deploy-helper tests pass. The live check (one labelled enquiry arriving in support@ with Reply-To) waits on the credentials and a deploy.
**Commit**: this PR (branch `contact-email-ses`, squash-merged 2026-12-21; not deployed)

- SES facts from the newsletter's knowledge base (`Kaam kaaj/email marketing`): account 746404599916, region ap-south-1, acceleret.com verified (DKIM, MAIL FROM mailer.acceleret.com), production access since 2026-12-11 (50,000/day). Out of the sandbox, support@ needs no separate verification; in the sandbox the verified domain would cover it anyway.
- Public DNS checked on 2026-12-21 (8.8.8.8): `mailer.acceleret.com` TXT `v=spf1 include:amazonses.com ~all` and MX `feedback-smtp.ap-south-1.amazonses.com`, so the MAIL FROM SPF record once reported missing is live. acceleret.com's MX is Hostinger (mx1/mx2.hostinger.com). support@ is a Hostinger forwarder to acceleret.official@gmail.com since 2026-12-21 (no copy kept; HQ session). Forwarding breaks SPF at Gmail, so delivery there rests on SES's DKIM signature (d=acceleret.com, aligned with the From address); the newsletter's test already showed DKIM and DMARC passing at Gmail.
- A reply from that Gmail goes to the enquirer from the Gmail address, not from support@, unless Gmail has "Send mail as" set up for support@ (the founder is setting it up through smtp.hostinger.com, 2026-12-21).
- No DNS change is needed for SES and Hostinger to send side by side (checked 2026-12-21 against the SES custom MAIL FROM docs and Hostinger's SPF/DKIM help). SPF is checked on the envelope sender: Hostinger mail uses acceleret.com, whose single SPF record `v=spf1 include:_spf.mail.hostinger.com ~all` covers it; SES uses mailer.acceleret.com, which has its own `v=spf1 include:amazonses.com ~all`. DMARC's relaxed alignment (no `aspf=s`) accepts the subdomain. Adding amazonses.com to the root record would cover nothing. DKIM is live for both: SES (d=acceleret.com, per the newsletter's Gmail test) and Hostinger (`hostingermail-a/b/c._domainkey` CNAMEs).
- Credentials: an IAM user of the website's own from the SES console (SMTP settings > Create SMTP credentials), not the newsletter's `listmonk-ses-smtp`. The owner puts them in app.env; they never go into chat, Git or logs.
- The throwaway test cluster in %TEMP% had lost its empty subfolders (pg_notify and others; probably a temp clean-up), so PostgreSQL would not start. Recreating the empty folders fixed it with the test data intact.

## 2026-12-21 — PRs #20–#23 deployed from the operator PC; GitHub's deploy job cannot reach VPS1
**What**: Released the four PRs merged on 2026-12-21 to acceleret.com by running the VPS deploy helper over root SSH from the owner's PC, and recorded each merge commit in this changelog.
**Why**: GitHub's Deploy VPS1 job times out opening SSH to VPS1 for every merge since #20 (ISSUE-011), while the owner's PC still connects. The owner asked for each merge to be deployed from the PC.
**Impact**: Production runs `5aadeb1` (Next.js 16.4.5, Payload 3.91.0). No code changed in this entry. Until ISSUE-011 is fixed, merging to main does not deploy: an operator must run the helper (deployment.md, "Manual deploy").
**Files Changed**: knowledge-base/changelog.md, active-context.md, known-issues.md, deployment.md, ci-cd.md
**Tests**: No automated test added because only documentation changed. Each release was verified by hand from outside the server: X-Acceleret-Release matched the merge commit; the public pages returned 200 and an unknown path 404; the ten booking links, /admin/login (sign-in not tested) and the sitemap loaded; the new container logged no errors; no other container on VPS1 restarted.
**Commit**: this PR

- Releases, in order: #20 `f2637c8` (international copy; its migration created the four case studies with covers and cleared the three Innodify quotes), #21 `4f7fd26` (Next.js 16.4.5), #22 `cbcb5fa` (Payload 3.91.0, nodemailer 10.6.9; no migration), #23 `5aadeb1` (trust block "Hundreds / projects delivered").
- Checked live after the releases: /case-studies lists 11 published studies with the new four first and no Innodify quote; the container reports payload 3.91.0, next 16.4.5 and nodemailer 10.6.9; the trust facts read Hundreds | Since 2020 | 25+ | NDA | Yours, and no main page contains "systems shipped" or "20+ systems".
- Each PR was squash-merged only after its Production checks passed on a head that already contained main, and main's tree was confirmed identical to that tested head before deploying, so main's own re-run of the checks was not awaited.
- Gotcha: run as root, the helper takes the action and SHA as one argument (`"deploy <sha>"`). Unquoted, it stops with "Pass exactly one command argument" before doing anything.
- Production has no blog posts (the posts table is empty), so /blog renders an empty list. Not a regression.

## 2026-12-21 — Trust block: "Hundreds / projects delivered" replaces "20+ systems shipped"
**What**: The first item in the home page's trust block now reads "Hundreds / projects delivered" instead of "20+ systems shipped".
**Why**: The founder withdrew the count, because "20 systems in 5 years" undersells the work. "Hundreds" counts every website, app, automation and bot delivered since 2020 under Techgeekz, Innodify and Acceleret, and the founder confirmed it on 2026-12-21. "Projects" is used rather than "systems" so the claim stays accurate.
**Impact**: A copy-only change to one trust fact; layout and the other four facts are unchanged. The value is 8 characters, shorter than the existing "Since 2020". content.md now lists any count of systems as declined.
**Files Changed**: src/content/international.ts, tests/e2e/international.spec.ts, knowledge-base/content.md, changelog.md, active-context.md
**Tests**: international.spec.ts now checks for the "Hundreds" fact and fails if "systems shipped" appears in the trust block. typecheck and lint pass. On a throwaway PostgreSQL 17 cluster in %TEMP% (port 55432, acceleret_test), `NODE_ENV=production npm run build:prod` (migrations and production build) passed on its first run. The trust-block test passed on desktop and mobile-360 (2/2). The full suite was not run locally because this is a one-string copy change; the PR and merged-main CI runs cover it.
**Commit**: `5aadeb1` (PR #23, squash-merged 2026-12-21)

- package-lock.json is left out: the local npm 10.8.2 strips the `libc` fields again (as in the 16.4.5 upgrade entry below).

## 2026-12-21 — Update Payload to 3.91.0 and patch audited dependencies
**What**: Moved payload and every @payloadcms/* package from 3.90.2 to 3.91.0 and updated flagged transitive packages inside their declared ranges. No application code, configuration, migration or generated file changed.
**Why**: ISSUE-009: `npm audit` listed 31 advisories after the Next.js upgrade, including a critical one (cross-spawn) and nodemailer and undici advisories in code the server runs.
**Impact**: Admin password-reset email now uses nodemailer 10.6.9 (email-nodemailer 3.91.0; the site passes `transportOptions`, which nodemailer 10 still accepts). Payload 3.91.0 adds bug fixes and activity-aware admin sessions (see its release notes) and raises its Node floor to 20.18.1, so production's Node 22.23.2 still qualifies. `migrate:create --skip-empty` finds no schema change, and `generate:importmap` and `generate:types` produce identical files. Production picks it up on the next main deploy (`npm ci` from the lockfile). Built on main 4f7fd26 (PR #21, Next.js 16.4.5).
**Files Changed**: package.json, package-lock.json, knowledge-base/README.md, changelog.md, decisions.md, known-issues.md, deployment.md, active-context.md
**Tests**: Before and after on #21's tree (bc78f30, identical to main 4f7fd26), and again after rebasing onto main, each on a fresh database in a throwaway PostgreSQL 17 cluster (port 55434): migrate, then seed:work and seed:blog with NODE_ENV=production and SEED_PUBLISH=1. typecheck and lint pass, and ten Python deployment tests pass. The production build passes with no warnings. Playwright (E2E_PORT=3239): 130 passed, 34 skipped, 0 failed before, after and after the rebase, with identical per-test outcomes. Checked by hand against `next start`: /api/case-studies returns all 11 studies; anonymous /api/users returns 403. In /admin: created the first user, logged out and in through the login form, and created a post whose autosaved latest version is a draft; anonymous /api/posts and /blog do not show it. @payloadcms/email-nodemailer 3.91.0 with nodemailer 10.6.9 sent a message through a JSON transport (both `transport` and `transportOptions`; no network). `npm audit`: 31 → 18 (critical 1 → 0, high 8 → 5, moderate 21 → 12, low 1 → 1). No automated test added: this is a dependency-only change with no new behaviour, and the existing suite is the regression check.
**Commit**: `cbcb5fa` (PR #22, squash-merged 2026-12-21)

- Versions: payload, @payloadcms/{db-postgres,email-nodemailer,next,plugin-seo,richtext-lexical} 3.91.0 (and their drizzle, graphql, translations and ui); nodemailer 9.1.1 → 10.6.9; undici 7.29.0 → 7.29.1; tsx 4.22.4 → 4.23.15 (pinned by payload). In-range lockfile updates: ws 8.22.0 → 8.23.4, fast-uri 3.1.8 → 3.1.9, semver 6.3.1 → 6.3.2 and 7.8.5 → 7.8.6, cross-spawn 7.0.6 → 7.1.2, zod 4.6.5 → 4.6.7, typescript-eslint and @typescript-eslint/* 8.71.1 → 8.76.0 (minimatch 10.2.6 → 11.0.20).
- Payload 3.92.0+ is not used, because it requires Node ≥ 22.23.4 and production runs 22.23.2 (new ISSUE-010; see decisions.md). The 18 remaining advisories and why they stay are listed in ISSUE-009: undici (needs 3.92+), happy-dom (never loaded), dompurify through monaco-editor (never shipped; the admin loads monaco from a CDN) and esbuild through drizzle-kit (development tooling).
- Lockfile written with npm 11.21.3; no `libc` fields lost. Payload's nested @next/env was kept at 15.5.27 instead of the re-resolved 15.5.31. `npm rebuild` was run for local install scripts.
- Seen while logging out of /admin: the tab title briefly reads "Unauthorized, you must be logged in…" before /admin/login loads. Not compared with 3.90.2.

## 2026-12-21 — Upgrade Next.js to 16.4.5 for published security advisories
**What**: Upgraded next, eslint-config-next and @next/third-parties from 16.4.0 to 16.4.5. No application code changed.
**Why**: next@16.4.0 is affected by ten published advisories, two of them critical unauthenticated RCEs (ISSUE-008). It also made every agent-run `next build` stop once with SecurityFatalError.
**Impact**: Patch release within 16.4. Payload 3.90.2 accepts next >=16.3.3 <17, so Payload is unchanged. Production picks it up on the next main deploy, which runs npm ci from the lockfile. The build's route table is unchanged.
**Files Changed**: package.json, package-lock.json, knowledge-base/README.md, changelog.md, decisions.md, known-issues.md, active-context.md
**Tests**: Same throwaway PostgreSQL 17 database before and after (migrate, then seed:work and seed:blog with SEED_PUBLISH=1, all with NODE_ENV=production). typecheck and lint pass; ten Python deployment tests pass. The production build on 16.4.0 stopped once with SecurityFatalError; on 16.4.5 it passes on the first run with no notice. Playwright (E2E_PORT=3229): 112 passed, 34 skipped, 0 failed both before and after, with identical per-test outcomes. Checked by hand against `next start`: the SVG product logo, case-study and blog images through /_next/image, /api/case-studies, sitemap, RSS, robots, /admin, the /work redirect, 404 and the security headers. The npm advisory bulk endpoint reports no advisories for next@16.4.5. After merging main f2637c8 (PR #20) into the branch, everything was re-run on a fresh database (three migrations, including the cover uploads, then both seeds): typecheck, lint, Python tests and the build pass, and Playwright passed 130 with 34 skipped, 0 failed, the same count PR #20 reported on 16.4.0. No automated test added: this is a dependency-only change with no new behaviour, and the existing suite is the regression check.
**Commit**: `4f7fd26` (PR #21, squash-merged 2026-12-21)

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
**Commit**: `f2637c8` (PR #20, squash-merged 2026-12-21)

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
