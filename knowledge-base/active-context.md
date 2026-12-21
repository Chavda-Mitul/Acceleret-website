## Current Status
**Last Updated**: 2026-12-21
**Last Agent Session**: On branch claude/next-security-upgrade-93aa8b (PR #21, open for the owner), upgraded Next.js 16.4.0 → 16.4.5 (with eslint-config-next and @next/third-parties) for the published advisories in ISSUE-008, then merged main f2637c8 (the international buyer copy, PR #20) into the branch. Not merged or deployed.
**Test Suite Status**: On 16.4.5 with main f2637c8 merged in, on a fresh local database (three migrations, then both seeds): typecheck, lint, ten Python deployment tests and the production build pass, the build with no security notice. The full Playwright suite passed 130 with 34 intentional skips, 0 failed. Before merging main, 16.4.0 and 16.4.5 gave identical results on db3ceab (112 passed, 34 skipped).

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (PR #20, merged to main as f2637c8 on 2026-12-21).
- [ ] Verify the Deploy VPS1 job for f2637c8, the release header, the four new case studies and the cleared quotes on https://acceleret.com.
- [x] Next.js 16.4.5 security upgrade (PR #21, branch claude/next-security-upgrade-93aa8b).
- [ ] Owner reviews and merges PR #21; then confirm the Deploy VPS1 job and that the X-Acceleret-Release header matches the merge commit.
- [ ] Update the remaining audited dependencies (ISSUE-009) in a separate, tested change.
- [ ] Trust block "Hundreds / projects delivered" (branch trust-hundreds-projects from main 4f7fd26, 2026-12-21). typecheck, lint, the production build and the trust-block e2e (desktop and mobile) pass locally. Committed and pushed; PR open for the owner to merge. After merging, check that acceleret.com no longer shows "systems shipped".

## Blocked On
- External email/webhook delivery credentials have not been supplied. LEADS_FILE=1 persists requests, with an actual receipt verified; no email delivery is claimed. The site now promises a reply within one business day, so someone must read support@ and the leads file daily.

## Decisions Needed
- Whether and when to update the dependencies flagged in ISSUE-009 (mostly Payload's dependency tree).
- Cover images for the four new case studies (ISSUE-007), if wanted.

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. After the PR merges, check the main workflow and live site as in deployment.md, plus /case-studies (11 studies, new four first) and that no case-study quote mentions Innodify.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Configure an approved contact email/webhook provider when credentials are available and verify real provider delivery separately.
5. Continue private off-host backup copies and inspect available disk before releases.
6. After PR #21 merges, confirm the deployed release runs Next.js 16.4.5 (Deploy VPS1 job and release header). `npm audit` should no longer list next.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
