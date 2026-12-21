# Changelog

## 2026-12-21 — Upgrade Next.js to 16.4.5 for published security advisories
**What**: Upgraded next, eslint-config-next and @next/third-parties from 16.4.0 to 16.4.5. No application code changed.
**Why**: next@16.4.0 is affected by ten published advisories, two of them critical unauthenticated RCEs (ISSUE-008). It also made every agent-run `next build` stop once with SecurityFatalError.
**Impact**: Patch release within 16.4. Payload 3.90.2 accepts next >=16.3.3 <17, so Payload is unchanged. Production picks it up on the next main deploy, which runs npm ci from the lockfile. The build's route table is unchanged.
**Files Changed**: package.json, package-lock.json, knowledge-base/README.md, changelog.md, decisions.md, known-issues.md, active-context.md
**Tests**: Same throwaway PostgreSQL 17 database before and after (migrate, then seed:work and seed:blog with SEED_PUBLISH=1, all with NODE_ENV=production). typecheck and lint pass; ten Python deployment tests pass. The production build on 16.4.0 stopped once with SecurityFatalError; on 16.4.5 it passes on the first run with no notice. Playwright (E2E_PORT=3229): 112 passed, 34 skipped, 0 failed both before and after, with identical per-test outcomes. Checked by hand against `next start`: the SVG product logo, case-study and blog images through /_next/image, /api/case-studies, sitemap, RSS, robots, /admin, the /work redirect, 404 and the security headers. The npm advisory bulk endpoint reports no advisories for next@16.4.5. No automated test added: this is a dependency-only change with no new behaviour, and the existing suite is the regression check.
**Commit**: the PR commit on branch claude/next-security-upgrade-93aa8b

- 16.4.5 is the release that carries the fixes. 16.4.6 only adds bug-fix backports, including automatic compression of route-handler responses. 16.5.3 is what `next upgrade --agent=security` would pick (the newest release in the major).
- The lockfile diff is limited to the Next packages. The local npm 10.8.2 drops the `libc` fields of 38 Linux optional packages, and `npm install` also re-resolved an unrelated dev dependency (fastq 1.20.3 → 1.20.5); both were kept out (see decisions.md). The lockfile's root entry for @payloadcms/email-nodemailer now matches the exact 3.90.2 in package.json (it said ^3.90.2).
- `npm audit` still lists 31 advisories in other packages (ISSUE-009); next is no longer among them.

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
