## Current Status
**Last Updated**: 2026-12-21
**Last Agent Session**: On branch claude/dependency-advisories (rebased onto main 4f7fd26, after PR #21 merged), moved Payload 3.90.2 → 3.91.0 and patched flagged transitive packages in range (ISSUE-009 narrowed from 31 to 18 audit entries). Recorded ISSUE-010: production Node 22.23.2 is behind three Node security releases and blocks Payload 3.92+. Its PR is open for the owner; not merged or deployed. Before that, PR #21 upgraded Next.js 16.4.0 → 16.4.5 (ISSUE-008) and was squash-merged as 4f7fd26.
**Test Suite Status**: On claude/dependency-advisories (Payload 3.91.0) with a fresh local database (three migrations, then both seeds): typecheck, lint, ten Python deployment tests and the production build pass; Playwright 130 passed, 34 skipped, 0 failed, the same per-test outcomes as the #21 baseline, before and after the rebase. /admin login, a draft post and /api/case-studies checked by hand.

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (PR #20, merged to main as f2637c8 on 2026-12-21).
- [ ] Verify the Deploy VPS1 job for f2637c8, the release header, the four new case studies and the cleared quotes on https://acceleret.com.
- [x] Next.js 16.4.5 security upgrade (PR #21, branch claude/next-security-upgrade-93aa8b).
- [x] Owner merged PR #21 (squash 4f7fd26, 2026-12-21).
- [ ] Confirm the Deploy VPS1 job and that the X-Acceleret-Release header matches the merge commit.
- [x] Payload 3.91.0 and in-range dependency updates for ISSUE-009 (PR #22, squash-merged as cbcb5fa, 2026-12-21).
- [ ] Update the production Node image to 22.24.0 or newer on VPS1 (ISSUE-010; operator work), then move Payload to 3.92.1+ for undici 7.30.1 (rest of ISSUE-009).
- [ ] Trust block "Hundreds / projects delivered" (branch trust-hundreds-projects from main 4f7fd26, 2026-12-21). typecheck, lint, the production build and the trust-block e2e (desktop and mobile) pass locally. Committed and pushed; PR open for the owner to merge. After merging, check that acceleret.com no longer shows "systems shipped".

## Blocked On
- External email/webhook delivery credentials have not been supplied. LEADS_FILE=1 persists requests, with an actual receipt verified; no email delivery is claimed. The site now promises a reply within one business day, so someone must read support@ and the leads file daily.

## Decisions Needed
- When to update VPS1's pinned Node image (ISSUE-010), which unblocks Payload 3.92+. Until then, the alternative is an `overrides` entry for undici 7.30.1 under Payload 3.91.0 (not done; see decisions.md).
- Cover images for the four new case studies (ISSUE-007), if wanted.

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. After the PR merges, check the main workflow and live site as in deployment.md, plus /case-studies (11 studies, new four first) and that no case-study quote mentions Innodify.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Configure an approved contact email/webhook provider when credentials are available and verify real provider delivery separately.
5. Continue private off-host backup copies and inspect available disk before releases.
6. After PR #21 merges, confirm the deployed release runs Next.js 16.4.5 (Deploy VPS1 job and release header). `npm audit` should no longer list next.
7. After the dependency PR merges, confirm the Deploy VPS1 job, the release header and /admin login on https://acceleret.com. `npm audit` should list the 18 entries in ISSUE-009.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
