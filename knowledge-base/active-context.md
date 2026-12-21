## Current Status
**Last Updated**: 2026-12-21
**Last Agent Session**: Squash-merged PRs #20 (f2637c8), #21 (4f7fd26), #22 (cbcb5fa) and #23 (5aadeb1) and deployed each to acceleret.com from the owner's PC, because GitHub's Deploy VPS1 job can no longer reach VPS1 over SSH (ISSUE-011). Production runs 5aadeb1: Next.js 16.4.5, Payload 3.91.0, the international copy, four new case studies with covers, and the "Hundreds / projects delivered" trust fact. Each release was verified live (see changelog).
**Test Suite Status**: PR #23's Production checks passed on 843325b, whose tree is identical to main 5aadeb1. The last full local run (on #22's branch) was 130 passed, 34 skipped, 0 failed.

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (PR #20, f2637c8); deployed and verified 2026-12-21.
- [x] Next.js 16.4.5 security upgrade (PR #21, 4f7fd26); deployed and verified 2026-12-21.
- [x] Payload 3.91.0 and in-range dependency updates for ISSUE-009 (PR #22, cbcb5fa); deployed and verified 2026-12-21.
- [x] Trust block "Hundreds / projects delivered" (PR #23, 5aadeb1); deployed and verified 2026-12-21.
- [ ] Restore automatic deploys from GitHub (ISSUE-011).
- [ ] Update the production Node image to 22.24.0 or newer on VPS1 (ISSUE-010; operator work), then move Payload to 3.92.1+ for undici 7.30.1 (rest of ISSUE-009).

## Blocked On
- External email/webhook delivery credentials have not been supplied. LEADS_FILE=1 persists requests, with an actual receipt verified; no email delivery is claimed. The site now promises a reply within one business day, so someone must read support@ and the leads file daily.
- Automatic deploys: GitHub-hosted runners time out opening SSH to VPS1 (ISSUE-011). The host itself is not blocking them; the owner needs to check the hosting provider's VPS firewall.

## Decisions Needed
- When to update VPS1's pinned Node image (ISSUE-010), which unblocks Payload 3.92+. Until then, the alternative is an `overrides` entry for undici 7.30.1 under Payload 3.91.0 (not done; see decisions.md).

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. Until ISSUE-011 is fixed, after every merge to main deploy manually as in deployment.md ("Manual deploy") and confirm the X-Acceleret-Release header. Once the provider firewall is fixed, re-run the latest main run's Deploy VPS1 job to confirm, then mark ISSUE-011 resolved.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Configure an approved contact email/webhook provider when credentials are available and verify real provider delivery separately.
5. Continue private off-host backup copies and inspect available disk before releases (four releases were added on 2026-12-21; nothing is cleaned up automatically).
6. ISSUE-010: update the Node image, then Payload 3.92.1+. `npm audit` should then drop the undici entries in ISSUE-009.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
