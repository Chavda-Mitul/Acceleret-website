## Current Status
**Last Updated**: 2026-12-30
**Last Agent Session**: 2026-12-30: /products now explains Kliently in full (features with screenshots, facts, demo and pricing links), in PR #31 (merged); its heading then dropped "of our own" on branch `products-heading`. Main page titles became editable at /admin (PR #30, merged). Before that, 2026-12-22: branch `international-search-signals` makes the structured data's `areaServed` name the trust block's markets and fixes the stale /contact share card (PR #29, merged). Before that, 2026-12-21: contact-form email through Amazon SES is live: code in b53fbcd (PR #25), credentials loaded by release ca59a51 (PR #26), and a labelled live enquiry reached the Gmail inbox support@ forwards to, with Reply-To set to the enquirer (ISSUE-001 resolved). GitHub deploys automatically again (ISSUE-011 cleared the same day). Earlier the same day: PRs #20 (f2637c8), #21 (4f7fd26) and #22 (cbcb5fa) were deployed from the owner's PC while GitHub's job could not reach VPS1; #23 (5aadeb1) onward deployed from GitHub. Production runs ca59a51 with the SES credentials loaded; container running with no error lines.
**Test Suite Status**: Main 3d6f3ee passed Production checks on a re-run after the pencil test failed once on GitHub (ISSUE-012); branch `fix-pencil-test-flake` fixes that test (10/10 locally, site.spec.ts 57 passed). Last full local suite: 143 passed, 41 skipped, 0 failed (2026-12-30, `kliently-product-page`, CI-like `acceleret_ci` database).

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (PR #20, f2637c8); deployed and verified 2026-12-21.
- [x] Next.js 16.4.5 security upgrade (PR #21, 4f7fd26); deployed and verified 2026-12-21.
- [x] Payload 3.91.0 and in-range dependency updates for ISSUE-009 (PR #22, cbcb5fa); deployed and verified 2026-12-21.
- [x] Trust block "Hundreds / projects delivered" (PR #23, 5aadeb1); deployed and verified 2026-12-21.
- [x] Contact-form email to support@ through SES (ISSUE-001): live and verified 2026-12-21 (PRs #25 and #26).
- [x] Automatic deploys from GitHub work again (ISSUE-011, resolved 2026-12-21).
- [x] /products explains what Kliently does (PR #31, merged 2026-12-30).
- [ ] /products heading drops "of our own" (branch `products-heading`).
- [x] Structured data names the trust block's markets; /contact share card follows the page (PR #29, merged).
- [ ] Update the production Node image to 22.24.0 or newer on VPS1 (ISSUE-010; operator work), then move Payload to 3.92.1+ for undici 7.30.1 (rest of ISSUE-009).

## Blocked On

## Decisions Needed
- When to update VPS1's pinned Node image (ISSUE-010), which unblocks Payload 3.92+. Until then, the alternative is an `overrides` entry for undici 7.30.1 under Payload 3.91.0 (not done; see decisions.md).

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. After each merge, confirm the main run's Deploy VPS1 job and the X-Acceleret-Release header. If the SSH timeouts of ISSUE-011 return, deploy manually (deployment.md) and check the provider's VPS firewall.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Contact email works; if enquiries stop arriving, check the container log for `[leads] channel failed` and the leads file, which keeps every request. Gmail files these emails under the Updates tab, so whoever (or whatever) reads the inbox must not watch only Primary.
5. Continue private off-host backup copies and inspect available disk before releases (four releases were added on 2026-12-21; nothing is cleaned up automatically).
6. ISSUE-010: update the Node image, then Payload 3.92.1+. `npm audit` should then drop the undici entries in ISSUE-009.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
