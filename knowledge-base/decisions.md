## Decision: Keep Payload inside the Next.js application
**Date**: 2026-10-14
**Status**: Accepted
**Context**: The existing repository integrates the CMS admin, REST API and public pages in one app.
**Decision**: Preserve the existing application structure and PostgreSQL adapter during VPS deployment.
**Alternatives Considered**: Static export cannot provide the CMS, database queries and contact server action.
**Consequences**: Builds and runtime require PostgreSQL and Payload configuration; uploaded media needs persistent disk.

## Decision: Retain the existing browser test conventions
**Date**: 2026-10-14
**Status**: Accepted
**Context**: tests/e2e already covers routes, contact validation, navigation, CMS publication and responsive behavior.
**Decision**: Continue using Playwright against a production build, with desktop and 360px mobile projects.
**Alternatives Considered**: A separate UI test framework would duplicate the existing contract checks.
**Consequences**: Browser checks require Chrome, a built application and seeded test content for complete CMS coverage.

## Decision: Isolate the site with bounded Docker releases and build against production content
**Date**: 2026-10-14
**Status**: Accepted
**Context**: VPS1 already hosts other applications, has about 3 GiB available RAM at inspection, and has Docker/Nginx but no host Node or PostgreSQL service. CMS queries are cached at build time.
**Decision**: Use a private Docker network/database and dedicated application UID, keep source/builds per release, validate in GitHub, and build production in a bounded container against the actual CMS. Promote through Nginx after health checks.
**Alternatives Considered**: Installing/upgrading host Node/PostgreSQL and following the blank-server guide would unnecessarily affect shared infrastructure. Shipping a build from the isolated CI database would embed test or empty content. Static export cannot serve CMS/actions.
**Consequences**: CI builds do not require production credentials. A production deploy still consumes bounded server resources and requires backward-compatible migrations. Old releases and root-private backups are retained for recovery.

## Decision: Grant GitHub only a fixed deployment capability
**Date**: 2026-10-14
**Status**: Accepted
**Context**: Deployment must operate Docker and Nginx without giving a GitHub runner unrestricted root SSH access.
**Decision**: Create a dedicated key/account with OpenSSH restrict and a forced command; the root-owned helper accepts only current-main SHA deployments, status and backups. Pin the known server key in GitHub.
**Alternatives Considered**: Reusing the operator root key or adding the account to the Docker group would grant broad host control.
**Consequences**: The app release can update itself within its container and database scope, while changes to the root helper require operator review/install.

## Decision: Ship case-study content changes as Payload data migrations
**Date**: 2026-12-21
**Status**: Accepted
**Context**: Case studies live in the production database. The deploy helper imports seed-work.ts only on the first release; later releases run `npm run migrate` before building. New case studies and removed quotes had to reach production without operator SSH or manual /admin data entry.
**Decision**: Add a content-only migration (src/migrations/20261221_120000_international_case_studies.ts) that creates the new case studies when their slug is absent and clears only quotes that still mention Innodify. Keep the content inline in the migration so it is a frozen snapshot. Remove the same quotes from seed-work.ts so fresh databases match.
**Alternatives Considered**: Re-running seed-work.ts in production needs root access and would not clear quotes. Asking the owner to type four case studies into /admin is slow and error-prone. Changing the deploy helper to always seed would affect a root-owned, reviewed component.
**Consequences**: The content appears in every database that migrates, CI included, so tests can assert it. Covers travel with it as JPEGs in src/migrations/covers and are uploaded through the Media collection (the deploy's build container mounts shared/media). Migrations run inside the deploy's pre-migration backup window. Editors' later /admin edits are never overwritten (existing slugs are skipped). `down` deletes the four studies but does not restore the quotes.

## Decision: The primary CTA opens an external booking page
**Date**: 2026-12-21
**Status**: Accepted
**Context**: The owner chose a booking link as the main button so buyers in other time zones can pick a slot themselves.
**Decision**: Every primary CTA renders src/components/BookingLink.tsx, a plain `<a target="_blank" rel="noopener noreferrer">` to the Google Calendar appointment page set in site.primaryCta.href. /contact keeps the form as the written alternative.
**Alternatives Considered**: Keeping the CTA on /contact with the link inside it adds a click for every buyer. Embedding the calendar in an iframe conflicts with the CSP (frame and script origins) and adds third-party script.
**Consequences**: No CSP change is needed. The booking hours shown on the site (site.callHours, time-zone rows, FAQ) must be edited by hand whenever the calendar's availability changes.

## Decision: Enforce production session-cookie flags at TLS termination
**Date**: 2026-10-14
**Status**: Accepted
**Context**: Real CMS login returned an HttpOnly cookie without Secure under the supplied Payload defaults. Nginx terminates HTTPS for this deployment.
**Decision**: Apply Secure, HttpOnly and SameSite=Lax to payload-token in the exact site's Nginx proxy and verify the real response.
**Alternatives Considered**: Changing shared Payload authentication configuration would also affect local HTTP development and is unnecessary for this hosting change.
**Consequences**: Production sessions gain HTTPS transport protection without changing the application's auth model or local development behavior.

## Decision: Fix Next.js advisories with the smallest patched release, upgraded by hand
**Date**: 2026-12-21
**Status**: Accepted
**Context**: next@16.4.0 had published advisories (ISSUE-008). `next upgrade --agent=security` would move to the newest release of major 16 (16.5.3) and hands the work to an AI agent harness. Merging to main deploys to production.
**Decision**: Upgrade next, eslint-config-next and @next/third-parties together to the smallest release that fixes every advisory, a patch in the current minor (16.4.5), and leave Payload alone while its peer range allows it. Write the lockfile with npm 11 and keep its diff to the Next packages.
**Alternatives Considered**: 16.4.6 adds unrelated backports, including route-handler response compression. 16.5.x is a minor release with new features and needs its own review. `next upgrade --agent` is not needed for a same-major patch.
**Consequences**: Each security release changes as little behaviour as possible, and minor upgrades stay a separate, deliberate task. The local npm 10.8.2 rewrites the lockfile without its `libc` fields, so make lockfile changes with npm 11 (`npx npm@11 install …`) or check the diff for that churn. npm 11.21 holds back package install scripts until they are approved, so run `npm rebuild` afterwards for a working local node_modules.

## Decision: Contact-form email goes through Amazon SES SMTP, not Resend
**Date**: 2026-12-21
**Status**: Accepted
**Context**: Enquiries must reach support@acceleret.com, which Muse (the founder's AI agent) checks ten times a day and reports on WhatsApp. The Resend channel in src/lib/leads.ts was never configured. Acceleret already runs Amazon SES in ap-south-1 for the newsletter (`Kaam kaaj/email marketing`): acceleret.com is verified with DKIM and a custom MAIL FROM, and the account left the sandbox on 2026-12-11. The founder asked for SES.
**Decision**: Send through SES's SMTP endpoint (port 465, implicit TLS) with nodemailer, which Payload's email adapter already installs (10.6.9, now also a direct dependency, so nothing new is downloaded). The credentials are SMTP credentials of an IAM user of the website's own, kept in app.env. Resend support is removed. The leads file stays on as the backup copy, and the visitor sees the thank-you when any channel succeeds.
**Alternatives Considered**: The SES API through @aws-sdk/client-sesv2 adds a large dependency for one message per enquiry. Signing SES API calls by hand (SigV4) is security-sensitive code to maintain. Reusing the newsletter's `listmonk-ses-smtp` IAM user couples the two: revoking one would stop the other. Keeping Resend next to SES leaves an unused, unconfigured provider.
**Consequences**: One more secret in app.env, never in Git, chat or logs. Email depends on outbound port 465 from VPS1, which the newsletter's Listmonk on the same host already uses. A refused or failed email is logged as `[leads] channel failed` and the request survives in the leads file; the visitor is not told. Tests use a fake SES on loopback (tests/fake-ses.ts); plain SMTP is allowed only to a loopback host.

## Decision: Move Payload only as far as production's Node.js allows, and pin nothing by override
**Date**: 2026-12-21
**Status**: Accepted
**Context**: ISSUE-009 listed 31 `npm audit` advisories after the Next.js upgrade. undici is pinned exactly by payload and is fixed only in Payload 3.92.0+, which requires Node `^22.23.4 || >=24.22.1`. Production runs Node 22.23.2 from an image pinned on VPS1 (ISSUE-010), and changing it is VPS operator work outside a dependency PR.
**Decision**: Move payload and every @payloadcms/* package together to 3.91.0: the newest release that still supports Node 22.23.2 (`>=20.18.1`), and the first with nodemailer 10. Fix the other packages only inside their declared ranges, through the lockfile (`npm update <names>`), with no `overrides`. Leave the rest documented in ISSUE-009.
**Alternatives Considered**: Payload 3.92.1 or 3.97.0 would fix undici, but would run on a Node release Payload no longer supports, and CI (newest Node 22) would not catch that. An `overrides` entry pinning undici 7.30.1 under payload 3.91.0 copies what 3.92.0 did, but the combination is one Payload never shipped, and the override has to be removed by hand at the next Payload move. Overriding happy-dom to 21 or dompurify to 3.5 under packages that pin older majors or exact versions risks breaking code that this site never loads anyway. `npm audit fix` changes more than needed.
**Consequences**: The critical and all advisories reachable from the public site are fixed, with no database migration, config change or generated-file change. undici stays exposed only to signed-in CMS users until ISSUE-010 is fixed. The next Payload move should follow the VPS Node update. Lockfile technique: npm cannot move tightly peered packages in place (`ERESOLVE`, because the locked @payloadcms/ui, drizzle and graphql still peer the old payload). Set the exact versions in package.json, remove only the `node_modules/payload` and `node_modules/@payloadcms/*` entries from package-lock.json, run `npx npm@11 install`, then restore any unrelated nested entry that was re-resolved (here payload's @next/env).
