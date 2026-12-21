# VPS1 deployment

## What this subsystem does
VPS1 hosts the supplied Next.js/Payload application behind its existing Nginx, using an isolated Docker network and PostgreSQL container. The application runs as an unprivileged dedicated Unix UID. Each production release is built in a fresh directory against the production database; the previous release keeps serving until the candidate passes health checks.

## Structure
- Host: srv1922603, 195.35.6.248, Ubuntu 24.04.
- `/opt/acceleret/config.json`: root-owned runtime image digest and application UID/GID.
- `/opt/acceleret/secrets/app.env`, `db.env`, `admin.json`: private configuration; never copy to Git, logs or reports.
- `/opt/acceleret/postgres`: isolated persistent database files, container `acceleret-db`, no published database port.
- `/opt/acceleret/shared/media` and `shared/.data`: persistent CMS uploads and contact archive.
- `/opt/acceleret/releases/<sha>-<timestamp>-<nonce>`: individual source, dependencies and builds.
- `/opt/acceleret/current.json`, `history`: active release identity and retained previous states.
- `/opt/acceleret/nginx-upstream.conf`: exact app port and public X-Acceleret-Release header.
- `/opt/acceleret/backups`: database dumps, media/contact archives and release metadata.
- `deploy/vps/provision.py`: reviewed one-time root setup; refuses an existing installation.
- `deploy/vps/deploy.py`: installed root-owned at `/usr/local/sbin/acceleret-deploy`.
- `deploy/vps/nginx.conf`: HTTPS host template for acceleret.com and www.acceleret.com.

## Conventions and rules
The deployment helper accepts only `deploy <full 40-character SHA>`, `status`, or `backup`. Deployment verifies that the SHA is the current remote main commit both before building and before promotion. It validates archive paths, rejects symlinks/special files, saves a backup before migrations, then installs dependencies and builds in a restricted container. Only the first release imports the seven existing case studies; the example blog seed is never run in production.

The app alternates loopback ports 3210 and 3211. Nginx switches only after public-page and database API checks, a private first-admin bootstrap, and Nginx syntax validation. After signalling reload, the helper waits for HTTP success and the exact new X-Acceleret-Release header, since old workers can still serve briefly. A failed proxy promotion or exhausted HTTPS verification restores the previous proxy configuration. Previous files and stopped containers are retained; no automatic file/image/backup deletion is configured.

Node is pinned by the official node:22.23.2-bookworm-slim image digest captured at provisioning. That release is behind three Node security releases and below the Node floor of Payload 3.92+ (ISSUE-010), so updating it is the next step before a Payload move. Build containers have 1 CPU and 2 GiB RAM (3 GiB including swap); runtime has 1 CPU and 768 MiB RAM. PostgreSQL has 0.25 CPU and 256 MiB RAM. Container logs rotate at three 10 MiB files. The app cannot access the Docker socket or host secrets directory.

DNS is an A record for @ to 195.35.6.248; the owner added it during launch and the observed TTL is 14400. The existing www CNAME points to acceleret.com. Existing mail records and service subdomains remain outside the write scope. Only acceleret.com and www.acceleret.com are in this task's domain scope. acceleret.in is not provisioned by this deployment.

## Backups and recovery
`sudo /usr/local/sbin/acceleret-deploy backup` saves a PostgreSQL custom-format dump and uploads/contact files. The systemd timer `acceleret-backup.timer` runs around 03:00 IST (21:30 UTC) with up to five minutes of jitter. Backups are root-private and retained. Copy them off-host; server-local backups alone do not cover host loss.

An initial post-launch backup was privately copied to the owner's PC on 2026-10-14. pg_restore successfully read the database archive manifest. This establishes archive readability, not a destructive database restore drill. Continue making off-host copies under an approved retention/storage plan.

The existing certbot timer renews the acceleret.com/www certificate. A scoped `certbot renew --dry-run --cert-name acceleret.com --non-interactive` completed successfully on 2026-10-14; the backup and certificate timers were both active after the first automatic release.

To inspect the current release as the deployment account: `ssh acceleret-deploy@195.35.6.248 status`. General shell access is rejected. The operator's existing root SSH access is separate.

**Manual deploy (fallback; used on 2026-12-21 while ISSUE-011 blocked GitHub's job).** From an operator machine with root SSH, once the merge is on main: `ssh root@195.35.6.248 '/usr/local/sbin/acceleret-deploy "deploy <full 40-character main SHA>"'`. The action and SHA must be one quoted argument; unquoted, the helper exits with "Pass exactly one command argument" before doing anything. It takes about five minutes and keeps every safeguard above (it still refuses a SHA that is not the current main). Afterwards, check that `curl -sI https://acceleret.com/` reports the new X-Acceleret-Release and that the pages load.

For manual application rollback, an operator must inspect current.json and the matching history, start the retained previous app container, health-check its loopback port, restore its known proxy configuration, run nginx -t, reload Nginx, then record the new current state. Do not automatically reverse migrations: restoring a database can discard edits received since the backup and requires a deliberate recovery decision.

## Known gotchas
- CMS pages cache data during next build. A CI build containing test content must never be deployed as production output.
- Migrations must remain backward-compatible with the previous live application during a release; app rollback cannot reverse database changes.
- LEADS_FILE=1 keeps every request in a private server file. Email to support@ also needs SES_SMTP_USER and SES_SMTP_PASS in app.env (ISSUE-001); file delivery alone does not establish an email notification.
- Containers read app.env only when they are created, so a change there reaches the site with the next release. `docker restart` keeps the old values.
- The first admin is provisioned privately from root-only admin.json before routing public requests. Its credential must be shared through a private channel.
- Retaining all releases and backups consumes disk. The deploy command refuses to start with less than 6 GiB free. No cleanup is authorized by this workflow.
- Existing unrelated Nginx protocol/OCSP warnings predate this change; successful nginx -t is required.
- On 2026-12-21 GitHub-hosted runners could not open SSH to VPS1 for about three hours (ISSUE-011, resolved the same day); merges were deployed manually as above. Automatic deploys work again.
- Changes to app.env reach the site only with a release of a new main commit: `deploy <sha>` for the commit already live answers "Already serving healthy release" and starts nothing.
- Disk on 2026-12-21: 28 GiB free of 96 GiB (72% used) before that day's releases, 19 GiB free (81%) after the sixth (b53fbcd). Every release and backup is retained, so watch the 6 GiB floor.

## How it is tested
`python -m unittest discover -s deploy/vps -p '*_test.py' -v` covers command rejection, archive containment, port alternation, proxy validation/rollback and waiting for the exact HTTPS release. Python compilation and shell syntax checks cover the installed helpers. Live verification observed all nine public pages, seven case-study pages and original covers, administrator login and denied unauthenticated creation, HTTPS redirects, 404, robots/sitemap, and one labelled contact receipt in persistent storage. All 58 pre-existing containers retain their IDs, start times, images, configuration hashes and running states. See active-context.md for release identity and CI status.

These live checks were repeated after GitHub automatically deployed c85295c20aea5c3132cfa5765c80dcde22633ec1. CMS counts remained one user, seven case studies and zero blog posts; the original labelled contact receipt remained present exactly once. All 58 unrelated containers again matched their pre-launch baseline.

## Related documentation
[CI/CD](ci-cd.md), [Architecture](architecture.md), [Security](security.md), [Testing](testing.md), [Known issues](known-issues.md).
