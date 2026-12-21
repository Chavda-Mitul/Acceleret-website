## Current Status
**Last Updated**: 2026-12-21
**Last Agent Session**: Built contact-form email through Amazon SES and squash-merged it to main (branch `contact-email-ses`); not deployed yet. Earlier the same day: squash-merged PRs #20 (f2637c8), #21 (4f7fd26), #22 (cbcb5fa) and #23 (5aadeb1) and deployed each from the owner's PC, because GitHub's Deploy VPS1 job can no longer reach VPS1 over SSH (ISSUE-011). Production runs 5aadeb1 (main is bba3f92, notes only).
**Test Suite Status**: On `contact-email-ses`: typecheck, lint, build and the full local suite pass (135 passed, 39 skipped, 0 failed); 10 deploy-helper tests pass.

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (PR #20, f2637c8); deployed and verified 2026-12-21.
- [x] Next.js 16.4.5 security upgrade (PR #21, 4f7fd26); deployed and verified 2026-12-21.
- [x] Payload 3.91.0 and in-range dependency updates for ISSUE-009 (PR #22, cbcb5fa); deployed and verified 2026-12-21.
- [x] Trust block "Hundreds / projects delivered" (PR #23, 5aadeb1); deployed and verified 2026-12-21.
- [ ] Contact-form email to support@ through SES (ISSUE-001): merged to main. Left: the owner adds the website's SES SMTP credentials to app.env, then a deploy from the owner's PC (on the owner's go), and one labelled live enquiry is confirmed in support@ with Reply-To set to the enquirer.
- [ ] Restore automatic deploys from GitHub (ISSUE-011).
- [ ] Update the production Node image to 22.24.0 or newer on VPS1 (ISSUE-010; operator work), then move Payload to 3.92.1+ for undici 7.30.1 (rest of ISSUE-009).

## Blocked On
- Contact email: waiting on the owner's SES SMTP credentials in app.env (never through chat). Until a release with them is live, LEADS_FILE=1 is the only channel; no email delivery is claimed, and the leads file must be read daily.
- Automatic deploys: GitHub-hosted runners time out opening SSH to VPS1 (ISSUE-011). The host itself is not blocking them; the owner needs to check the hosting provider's VPS firewall.

## Decisions Needed
- When to update VPS1's pinned Node image (ISSUE-010), which unblocks Payload 3.92+. Until then, the alternative is an `overrides` entry for undici 7.30.1 under Payload 3.91.0 (not done; see decisions.md).

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. Until ISSUE-011 is fixed, after every merge to main deploy manually as in deployment.md ("Manual deploy") and confirm the X-Acceleret-Release header. Once the provider firewall is fixed, re-run the latest main run's Deploy VPS1 job to confirm, then mark ISSUE-011 resolved.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Contact email: once the owner says the SES credentials are in app.env, deploy (with the owner's OK), send one labelled enquiry from the live form, and confirm it in acceleret.official@gmail.com, where support@ forwards (Inbox, not Spam), with Reply-To set to the enquirer. The Gmail connector can read it, with the owner's OK. Then mark ISSUE-001 resolved.
5. Continue private off-host backup copies and inspect available disk before releases (four releases were added on 2026-12-21; nothing is cleaned up automatically).
6. ISSUE-010: update the Node image, then Payload 3.92.1+. `npm audit` should then drop the undici entries in ISSUE-009.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
