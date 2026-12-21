# Going live

The site is live at **https://acceleret.com** on VPS1 as of 2026-10-14. The first
GitHub automatic deployment served merge commit `c85295c20aea5c3132cfa5765c80dcde22633ec1`,
verified against its public release header. HTTP and www redirect to canonical HTTPS.
The CMS, seven case studies, cover images and persistent contact receipt were verified
again after that deployment. Contact-form email goes through Amazon SES once its SMTP
credentials are in the server env (ISSUE-001). For the current
release, check the latest successful main workflow and the live X-Acceleret-Release header.

Current operations are documented in [deployment.md](../knowledge-base/deployment.md)
and [ci-cd.md](../knowledge-base/ci-cd.md). The blank-server commands in deploy-vps.md
are historical. Keep this file as launch evidence and track remaining provider work;
check items only after direct verification or owner confirmation.

## 1. Code on `main`

- [x] All supplied site work merged into `main` through PR #12.
- [x] Hosting and CI/CD PR #13 squash-merged with explicit owner authorization on
      2026-10-14. Future PR merges remain owner-managed unless separately authorized;
      successful main checks trigger the production deployment.

## 2. Outside the server

- [x] VPS1 running Ubuntu 24.04, with isolated site containers and bounded build/runtime resources.
- [x] DNS `A` record for `acceleret.com` to 195.35.6.248 (added by the owner); existing
      `www.acceleret.com` CNAME to acceleret.com. acceleret.in aliases were outside this task.
- [x] Amazon SES (ap-south-1) with acceleret.com verified, DKIM and MAIL FROM set, out of
      the sandbox since 2026-12-11 (set up for the newsletter; seen in the SES console per its
      knowledge base). Public DNS on 2026-12-21: `mailer.acceleret.com` has the SES SPF TXT and MX.
- [x] SES SMTP credentials for the website (IAM user `acceleret-website-ses-smtp`) in
      `/opt/acceleret/secrets/app.env`; a labelled live enquiry reached the Gmail inbox
      support@ forwards to, with Reply-To set to the enquirer (2026-12-21).
- [x] support@acceleret.com receives mail: since 2026-12-21 it is a Hostinger forwarder to the
      founders' Gmail, which Muse checks ten times a day (verified by the live enquiry above).
      Walkthrough requests and every public "email us" link go there.

## 3. Server `.env`

The full template is in deploy-vps.md, step 4. What matters:

| Setting | Required | Why |
|---|---|---|
| `PAYLOAD_SECRET` | yes | Signs admin logins. |
| `DATABASE_URI` | yes | Blog and case studies; `npm run build:prod` migrates before it builds. |
| `SES_SMTP_USER` and `SES_SMTP_PASS` | for email to support@ | Configured 2026-12-21 and verified with a live enquiry. |
| `LEADS_WEBHOOK_URL` | optional | Not configured. |
| `LEADS_FILE=1` | configured | A private persistent copy at `/opt/acceleret/shared/.data/leads.jsonl`; one labelled real browser submission was verified. |
| `SMTP_PASS` | later | Only admin forgot-password emails use it; the user is the sole admin and chose to leave it empty. |

## 4. Deploy and first-hour steps

- [x] Deploy through the reviewed restricted SSH helper, with migrations and all seven
      case studies loaded. No example blog article was published.
- [x] HTTPS working, with certificate renewal active. Certificate covers acceleret.com
      and www.acceleret.com and expires 2027-01-12. The scoped renewal dry run passed.
- [x] Admin created privately before public routing; real login succeeds and unauthenticated
      user creation returns 403. Session cookie has Secure and HttpOnly.
- [ ] A test walkthrough request arrives at support@acceleret.com.
- [ ] Google Analytics: after the deploy that adds it, open the site and check the visit
      shows in GA4 Realtime. The ID `G-2DC6HJSYCP` is in `src/app/(site)/layout.tsx`.
- [ ] Google Search Console: each owner clicks **Verify** once their tag is live (both tokens
      are in `src/app/(site)/layout.tsx`), then submits `https://acceleret.com/sitemap.xml`
      under Sitemaps.
- [ ] After the on-page SEO deploy: paste the home page, /services and one case study into
      Google's Rich Results Test and confirm the structured data is read without errors.
- [x] Home, a case study, the blog and an unknown URL ("This page isn't on the map.")
      checked on phone and desktop.
- [x] Nightly backup systemd timer active, saving private database/media/contact archives
      under `/opt/acceleret/backups`. Uploads persist across releases. A private off-host
      copy was saved on the owner's PC and its PostgreSQL archive manifest verified.
- [x] [CI/CD PR #13](https://github.com/Chavda-Mitul/Acceleret-website/pull/13) merged;
      [main workflow 38563913113](https://github.com/Chavda-Mitul/Acceleret-website/actions/runs/38563913113)
      passed both checks and Deploy VPS1. Public HTTPS matched the exact merged SHA.

## Open content question

The three client quotes in the case studies still name "Innodify", kept verbatim from the old
site. Whether they stay is the user's call; they edit them in /admin under Case studies.
