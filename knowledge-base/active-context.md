## Current Status
**Last Updated**: 2026-12-21
**Last Agent Session**: Contact-form email through Amazon SES merged as b53fbcd (PR #25); GitHub deployed it automatically (ISSUE-011 cleared the same day), but before the SES credentials existed, so the site still writes only the leads file. Earlier the same day: PRs #20 (f2637c8), #21 (4f7fd26) and #22 (cbcb5fa) were deployed from the owner's PC while GitHub's job could not reach VPS1; #23 (5aadeb1) onward deployed from GitHub. Production runs b53fbcd, verified: pages 200, unknown path 404, container running with no error lines.
**Test Suite Status**: On `contact-email-ses`: typecheck, lint, build and the full local suite pass (135 passed, 39 skipped, 0 failed); 10 deploy-helper tests pass.

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (PR #20, f2637c8); deployed and verified 2026-12-21.
- [x] Next.js 16.4.5 security upgrade (PR #21, 4f7fd26); deployed and verified 2026-12-21.
- [x] Payload 3.91.0 and in-range dependency updates for ISSUE-009 (PR #22, cbcb5fa); deployed and verified 2026-12-21.
- [x] Trust block "Hundreds / projects delivered" (PR #23, 5aadeb1); deployed and verified 2026-12-21.
- [ ] Contact-form email to support@ through SES (ISSUE-001): merged to main. Left: the owner adds the website's SES SMTP credentials to app.env, then a deploy from the owner's PC (on the owner's go), and one labelled live enquiry is confirmed in support@ with Reply-To set to the enquirer.
- [x] Automatic deploys from GitHub work again (ISSUE-011, resolved 2026-12-21).
- [ ] Update the production Node image to 22.24.0 or newer on VPS1 (ISSUE-010; operator work), then move Payload to 3.92.1+ for undici 7.30.1 (rest of ISSUE-009).

## Blocked On
- Contact email: the owner added the SES SMTP credentials to app.env on 2026-12-21 (IAM user acceleret-website-ses-smtp); they load with the release after b53fbcd. Until a release with them is live, LEADS_FILE=1 is the only channel; no email delivery is claimed, and the leads file must be read daily.

## Decisions Needed
- When to update VPS1's pinned Node image (ISSUE-010), which unblocks Payload 3.92+. Until then, the alternative is an `overrides` entry for undici 7.30.1 under Payload 3.91.0 (not done; see decisions.md).

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. After each merge, confirm the main run's Deploy VPS1 job and the X-Acceleret-Release header. If the SSH timeouts of ISSUE-011 return, deploy manually (deployment.md) and check the provider's VPS firewall.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Contact email: once the owner says the SES credentials are in app.env, release a new main commit (a merge deploys automatically; the commit already live cannot be redeployed), send one labelled enquiry from the live form, and confirm it in acceleret.official@gmail.com, where support@ forwards (Inbox, not Spam), with Reply-To set to the enquirer. The Gmail connector can read it, with the owner's OK. Then mark ISSUE-001 resolved.
5. Continue private off-host backup copies and inspect available disk before releases (four releases were added on 2026-12-21; nothing is cleaned up automatically).
6. ISSUE-010: update the Node image, then Payload 3.92.1+. `npm audit` should then drop the undici entries in ISSUE-009.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
