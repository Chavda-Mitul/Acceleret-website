## ISSUE-001: External contact notifications are unconfigured
**Status**: Open
**Severity**: Medium
**Discovered**: 2026-10-14
**Symptom**: Production credentials for Resend or the leads webhook are not available in the repository.
**Root Cause**: Provider configuration is external to source control and must be provisioned separately.
**Workaround**: Source explicitly supports durable `.data/leads.jsonl` storage when LEADS_FILE=1. This does not prove email delivery.
**Fix**:
**Regression Test**: tests/e2e/site.spec.ts covers form submission with file delivery; provider acceptance needs a separate authorized delivery check.

## ISSUE-002: CMS bootstrap must be secured before public launch
**Status**: Resolved
**Severity**: High
**Discovered**: 2026-10-14
**Resolved**: 2026-10-14
**Symptom**: A new Payload database allows the first visitor to create the administrator.
**Root Cause**: Initial-user creation is part of Payload's bootstrap flow.
**Workaround**: Provision the first administrator privately before exposing /admin.
**Fix**: Provisioned the first user through loopback before Nginx promotion. Production has one user; login returns 200 and unauthenticated user creation returns 403. The public admin shell can return 200 with a client-side login redirect.
**Regression Test**: Private first-user provisioning is in deploy/vps/deploy.py. Live checks verified one administrator, successful login and denied unauthenticated creation; no application auth logic was changed.

## ISSUE-003: Immediate HTTPS check can hit old Nginx workers
**Status**: Resolved
**Severity**: Medium
**Discovered**: 2026-10-14
**Resolved**: 2026-10-14
**Symptom**: The first healthy candidate rolled back because HTTPS still returned the previous maintenance response immediately after a successful reload.
**Root Cause**: The reload command returns after signalling the Nginx master; replacement workers do not necessarily accept requests before the next command executes.
**Workaround**: Keep the old release available while waiting for HTTPS to return the exact candidate release header.
**Fix**: Added a bounded retry that requires both HTTP success and X-Acceleret-Release to match the checked SHA. The repeated restricted-SSH deployment completed and public verification matched 61f6d1c4212ce94fec3f5e4c7078f9b7729dba79.
**Regression Test**: deploy/vps/deploy_test.py covers transient maintenance, a healthy stale release, and exhausting the wait without the expected header.

## ISSUE-004: Default CMS session cookie lacks Secure
**Status**: Resolved
**Severity**: Medium
**Discovered**: 2026-10-14
**Resolved**: 2026-10-14
**Symptom**: The first production login returned an HttpOnly session cookie without Secure.
**Root Cause**: The supplied Payload authentication configuration leaves the cookie's Secure option at its default; TLS terminates at Nginx.
**Workaround**: Enforce HTTPS cookie flags at the exact site's proxy.
**Fix**: Added proxy_cookie_flags for payload-token with secure, httponly and samesite=lax. A repeated real login verifies Secure and HttpOnly; unauthenticated creation remains 403.
**Regression Test**: Live HTTP verification asserts actual Set-Cookie flags. No automated unit test added because this is Nginx configuration only; nginx -t and actual allowed/denied HTTP requests verified the behavior.

## ISSUE-005: Next.js 16.4.0 security notice stops agent-run builds
**Status**: Resolved
**Severity**: Medium
**Discovered**: 2026-12-21
**Resolved**: 2026-12-21
**Symptom**: `npm run build` run by an AI coding agent compiles every route, then ends with "SecurityFatalError: Your version of Next.js is affected by a known security vulnerability" and exit code 1. Running the same command again succeeds.
**Root Cause**: node_modules/next/dist/lib/upgrade/nudge.js stops a build when it detects an agent (or prompts a person at an interactive terminal outside CI) and the installed Next.js has a published advisory. In CI and the non-interactive VPS deploy it returns without stopping. The notice recommends upgrading Next.js.
**Workaround**: Re-run the build. Do not run the upgrade command it prints without the owner's go-ahead: it changes a core dependency.
**Fix**: Next.js was upgraded to 16.4.5, which has no published advisories (ISSUE-008). The first agent-run build now passes without the notice.
**Regression Test**: None; this is upstream tooling behaviour. The underlying advisory needs a separate, tested Next.js upgrade.

## ISSUE-006: Office address differs between the site and the company profile
**Status**: Resolved
**Severity**: Low
**Discovered**: 2026-12-21
**Resolved**: 2026-12-21
**Symptom**: site.contact.addressLine said "906/907 International Wealth Center"; the 2026 company profile PDF and the 17 Dec copy pack say "908".
**Root Cause**: The site copy was out of date.
**Workaround**: None needed.
**Fix**: The owner confirmed 908 in chat. main already carried it (commit 7684b1c, "Change the office address to 908 International Wealth Center"); this branch was rebased onto it.
**Regression Test**: tests/e2e/seo.spec.ts checks /contact publishes a street address; the unit number itself is content.

## ISSUE-007: The four case studies added on 2026-12-21 had no cover image
**Status**: Resolved
**Severity**: Low
**Discovered**: 2026-12-21
**Resolved**: 2026-12-21
**Symptom**: Travel Nexus, Masti Tours, the website recovery and Nitya Travels showed as text-only cards; sharing used the drawn title card.
**Root Cause**: No suitable wide images were supplied.
**Workaround**: None needed.
**Fix**: At the owner's request, four 1600 × 900 covers were designed in the site's style (src/migrations/covers/*.jpg) and the migration uploads each to Media when it creates the case study. The deploy's build container mounts shared/media, so the files persist.
**Regression Test**: tests/e2e/international.spec.ts "the new case studies show their designed covers".

## ISSUE-008: Next.js 16.4.0 is affected by published security advisories
**Status**: Resolved
**Severity**: Critical
**Discovered**: 2026-12-21
**Resolved**: 2026-12-21
**Symptom**: An agent-run `next build` stopped once with "SecurityFatalError: Your version of Next.js is affected by a known security vulnerability" (ISSUE-005). CI and the VPS deploy were not blocked, but production ran the affected version.
**Root Cause**: next@16.4.0 is in the vulnerable range of ten npm advisories: GHSA-2464-fhr4-w9xw and GHSA-673q-mjm6-r5xr (critical, unauthenticated RCE in image optimisation with SVGs and in `use cache` functions returning typed arrays), GHSA-p3m5-59mp-jv5r (high, Server Actions DoS), and seven moderate ones that are fixed only in 16.4.5 (GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8, GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385, GHSA-rhh4-g77r-r9qj, GHSA-vvgp-ww4w-46vf). Whether production was exploitable was not assessed. Next's build reminder (node_modules/next/dist/lib/upgrade/nudge.js, with the default `experimental.agentUpgrade: 'security'`) checks these advisories.
**Workaround**: None needed after the fix.
**Fix**: Upgraded next, eslint-config-next and @next/third-parties to 16.4.5. The npm advisory bulk endpoint reports none for that version, and the first agent-run build passes without the notice.
**Regression Test**: None automated. The production build and the full Playwright suite cover the upgrade: 112 passed and 34 skipped on db3ceab both before and after, and 130 passed and 34 skipped after merging f2637c8. Re-check `npm audit` whenever Next.js changes.

## ISSUE-009: npm audit still reports advisories outside Next.js
**Status**: Open
**Severity**: High
**Discovered**: 2026-12-21
**Symptom**: After the Next.js upgrade, `npm audit` lists 31 advisories (1 critical, 8 high, 21 moderate, 1 low); none of them are in next.
**Root Cause**: They come from Payload 3.90.2's packages (audit points to fixes in 3.91.0 to 3.97.0 for db-postgres, email-nodemailer and plugin-seo) and from transitive packages: nodemailer, undici, happy-dom through @lexical/headless, dompurify through monaco-editor, ws, zod, fast-uri, semver, minimatch, esbuild through drizzle-kit, cross-spawn (Windows-only command injection) and typescript-eslint tooling.
**Workaround**: None yet. Which of them are reachable in production has not been assessed.
**Fix**:
**Regression Test**: Run `npm audit` after the dependency update.
