## ISSUE-001: External contact notifications are unconfigured
**Status**: Resolved
**Severity**: Medium
**Discovered**: 2026-10-14
**Resolved**: 2026-12-21
**Symptom**: Website enquiries reach only the private leads file on VPS1, so nothing arrives in support@acceleret.com. Since 2026-12-21 support@ is a Hostinger forwarder (no copy kept) to acceleret.official@gmail.com, which Muse (the founder's AI agent) checks ten times a day and reports on WhatsApp.
**Root Cause**: Provider credentials live outside source control. Until 2026-12-21 the email channel was Resend, which was never set up.
**Workaround**: LEADS_FILE=1 keeps every request in `/opt/acceleret/shared/.data/leads.jsonl`. This does not prove email delivery.
**Fix**: Every enquiry is emailed through Amazon SES SMTP to support@ with Reply-To set to the enquirer, and the leads file keeps a copy (PR #25, b53fbcd). The owner created IAM user `acceleret-website-ses-smtp` and added its SMTP credentials to app.env; release ca59a51 (PR #26) loaded them. Verified live on 2026-12-21: a labelled enquiry (company "SES live test 2026-12-21") went SES ap-south-1 → Hostinger (support@, SPF and DKIM pass) → Hostinger's forwarder → Gmail Inbox (Updates tab) in about 8 seconds, with From website@acceleret.com, To support@acceleret.com and Reply-To the enquirer; Gmail: DKIM pass for acceleret.com, DMARC pass, SPF softfail (expected after forwarding). No email failure was logged and the leads file has the copy. Forwarding breaks SPF at Gmail, so delivery rests on SES's DKIM signature; no SPF or DNS change is needed (changelog 2026-12-21).
**Regression Test**: tests/e2e/contact-email.spec.ts (against a fake SES: delivery and Reply-To, the file copy when SES refuses, no header injection); tests/e2e/site.spec.ts (form flow).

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
**Status**: Open (narrowed on 2026-12-21; the rest waits on ISSUE-010 or on upstream releases)
**Severity**: Medium (was High: the critical and the advisories the public site could reach are fixed)
**Discovered**: 2026-12-21
**Symptom**: After the Next.js upgrade, `npm audit` listed 31 advisories (1 critical, 8 high, 21 moderate, 1 low); none of them were in next. After the dependency update it lists 18 (0 critical, 5 high, 12 moderate, 1 low), and they come from four packages. npm repeats a dependency's advisory on every package above it, so payload and every @payloadcms/* package are listed again because of undici.
**Root Cause**: What remains, and why it stays:
- undici 7.29.1 (8 advisories fixed in 7.30.1, 4 of them high). Payload pins undici exactly. 7.30.1 first ships in Payload 3.92.0, which requires Node `^22.23.4 || >=24.22.1`; production runs Node 22.23.2 (ISSUE-010). Reachable only through payload/dist/uploads/safeFetch.js: the paste-from-URL endpoint and remote files on a Media create or update. Both need a signed-in CMS user. The public pages and the contact action do not use it.
- happy-dom 20.14.6 through @lexical/headless 0.50.0 (2 high; also lists @lexical/headless and @payloadcms/richtext-lexical). Every Payload 3.x release up to 3.97.0 pins @lexical/headless 0.50.0, which accepts only happy-dom ^20; the fix is 21.0.4. happy-dom is loaded only by the `@lexical/headless/dom` entry point, which neither Payload nor this site imports, and the production build (.next) has no reference to it.
- dompurify 3.4.15 through monaco-editor 0.57.0 (7 advisories, 1 high; monaco-editor listed as low). monaco-editor pins dompurify exactly, and the newest release, 0.58.0, pins 3.4.17, which is still affected. The npm copy is never shipped: @payloadcms/ui's code editor uses @monaco-editor/loader's default, which loads monaco 0.55.1 from cdn.jsdelivr.net in the admin browser, and .next/static contains no DOMPurify. The site's collections have no code fields.
- esbuild 0.18.20 through @esbuild-kit/core-utils and drizzle-kit 0.31.7 (1 moderate; also lists @esbuild-kit/esm-loader, drizzle-kit and @payloadcms/db-postgres). Every db-postgres release up to 3.97.0 pins drizzle-kit 0.31.7, and the deprecated @esbuild-kit packages pin esbuild 0.18. The advisory is about esbuild's development server (`serve`), which drizzle-kit never starts. drizzle-kit is used by `migrate:create` and the development schema push.
**Workaround**: None needed for happy-dom, dompurify and esbuild while they stay unloaded or unserved. undici is limited to signed-in CMS users (production has one).
**Fix**: Partial, 2026-12-21: Payload and all @payloadcms/* 3.90.2 → 3.91.0 (nodemailer 9.1.1 → 10.6.9, undici 7.29.0 → 7.29.1), plus lockfile-only updates inside the declared ranges: ws 8.23.4, fast-uri 3.1.9, semver 6.3.2 and 7.8.6, cross-spawn 7.1.2, zod 4.6.7, typescript-eslint 8.76.0 (minimatch 11.0.20). Next: once production, CI and local development run Node ≥ 22.23.5 (ISSUE-010), move Payload to 3.92.1 or later for undici 7.30.1. 3.97.0 needs `^22.23.5`. happy-dom, dompurify and esbuild need new upstream releases.
**Regression Test**: `npm audit` should list exactly the four groups above (18 entries) until the next Payload move. Re-check whenever Payload changes.

## ISSUE-010: Production Node.js 22.23.2 is behind three Node security releases
**Status**: Open
**Severity**: High
**Discovered**: 2026-12-21
**Symptom**: VPS1 builds and runs the site on node:22.23.2-bookworm-slim (pinned by digest at provisioning; see deployment.md). The Node.js release index marks 22.23.4 (2026-10-20), 22.23.5 (2026-11-11) and 22.24.0 (2026-12-07) as security releases. Payload 3.92.0 and later refuse to support it (`engines`: `^22.23.4 || >=24.22.1`; 3.97.0: `^22.23.5 || ^24.22.3 || >=26.13.1`), which blocks the rest of ISSUE-009.
**Root Cause**: The image is fixed at provisioning and nothing updates it. Payload's PR #18957 says 22.23.4 carries the October 2026 Node security fixes (Brotli decoder, TLS certificate validation). Which of them affect this site has not been assessed.
**Workaround**: None in the repository. The image digest lives in the root-owned server configuration that provision.py writes, so changing it is VPS operator work.
**Fix**:
**Regression Test**: None yet. After the image changes, `docker exec <app container> node -v` on VPS1 and the CI run should report the new version. CI's `node-version: "22"` already picks the newest 22.x. The local machine (Node 24.18.0) is below Payload 3.92's floor too.

## ISSUE-011: GitHub's Deploy VPS1 job cannot reach VPS1 over SSH
**Status**: Resolved
**Severity**: Medium
**Discovered**: 2026-12-21
**Resolved**: 2026-12-21
**Symptom**: For every merge to main since PR #20, Production checks pass but Deploy VPS1 fails at its first step with `ssh: connect to host 195.35.6.248 port 22: Connection timed out` (exit 255); a re-run fails the same way. Nothing reaches the server, so production stays on the previous release. The last successful automatic deploy was db3ceab on 2026-12-14.
**Root Cause**: Not confirmed. A read-only inspection of VPS1 on 2026-12-21 found nothing on the host blocking SSH: ufw allows 22/tcp from anywhere (its only change since 2026-12-14, on 2026-12-16, opened 8443 for another app); fail2ban's sshd jail has no bans; sshd listens on 0.0.0.0:22 and [::]:22 with its configuration unchanged since August; there is no extra iptables, nftables or ipset filtering beyond Docker's own rules. Neither the kernel's UFW block log nor the sshd journal shows any trace of the runner's attempts (13:18 and 13:28 IST), so the packets never arrive. The owner's PC connects on port 22 normally. The likeliest cause is a filter upstream of the host, such as the hosting provider's VPS firewall (the hostname srv1922603 suggests Hostinger hPanel), or a routing problem between GitHub-hosted runners and the provider.
> ⚠️ Needs verification in the provider's control panel.
**Workaround**: After the PR's checks pass and it is merged, deploy from an operator machine with root SSH: `ssh root@195.35.6.248 '/usr/local/sbin/acceleret-deploy "deploy <full 40-character main SHA>"'`. It is the same helper the workflow calls (backup, migrations, build, health checks, promotion); then confirm the X-Acceleret-Release header. See deployment.md.
**Fix**: Cleared on its own side of the network, cause not identified from here: Deploy VPS1 failed for f2637c8 (07:58 UTC re-run), 4f7fd26 (08:34) and cbcb5fa (09:50), then succeeded for 5aadeb1 (10:38, already serving), bba3f92 (10:52) and b53fbcd (13:07, PR #25). Nothing was changed on VPS1. If the timeouts return, check the provider's VPS firewall first and deploy manually meanwhile.
**Regression Test**: None automated (infrastructure). Each main run's Deploy VPS1 job is the check.

## ISSUE-012: The pencil test failed on a slow GitHub runner
**Status**: Resolved
**Severity**: Low
**Discovered**: 2026-12-21
**Resolved**: 2026-12-21
**Symptom**: Production checks on main 3d6f3ee (run 50812909076, first attempt) failed one test, `site.spec.ts` "pressing turns the arrow into a pencil that draws, and scrolling rubs it out": the html element never got `is-pressing` within 10 s. The other 134 passed and a re-run of the failed job passed, so the deploy was only delayed.
**Root Cause**: A race in the test, not in the site. PencilLayer (src/components/motion/PencilLayer.tsx) adds its pointer listeners in a useEffect after hydration, which a slow machine can finish after the load event that `page.goto` waits for. The test pressed the mouse once right after loading; a press before the listeners exist is lost, and nothing pressed again. Reproduced locally on a CPU throttled 4× (CDP Emulation.setCPUThrottlingRate, 4 workers): the old press failed 8 of 8 times.
**Workaround**: Re-run the failed job.
**Fix**: The test now presses again (up, then down) until the page takes it, each try waiting up to 1 s for `is-pressing`, for up to 15 s. With the same 4× throttle the new logic passed 8 of 8 (twice); unthrottled, the fixed test passed 10 of 10 in a row. No site code changed.
**Regression Test**: tests/e2e/site.spec.ts, "pressing turns the arrow into a pencil that draws, and scrolling rubs it out".

