## Current Status
**Last Updated**: 2026-12-21
**Last Agent Session**: On branch international-buyer-copy (PR open for the owner), implemented the founder-confirmed international buyer changes (copy, trust block, time zones, FAQ, Google Calendar booking CTA, founders, Kliently) and a content migration adding four case studies and removing three Innodify quotes, with designed covers. Committed and pushed; not merged or deployed.
**Test Suite Status**: Local typecheck and lint pass; production build passes (an agent-run build first stops on the Next.js security notice, ISSUE-005, then passes on re-run); full Playwright suite 130 passed with 34 intentional skips on the branch rebased onto main (db3ceab). Migration, including the four cover uploads, verified on production-shaped, fresh, re-run and rolled-back local databases. Production follows main (db3ceab at branch time); this branch is not deployed until the owner merges it.

## In Progress
- [x] Hosting, HTTPS, backups and CI/CD (2026-10-14; see changelog).
- [x] International copy, booking CTA, FAQ, founders, Kliently, four case studies with covers (branch international-buyer-copy, 2026-12-21).
- [ ] Owner reviews and merges the international-buyer-copy PR; then verify the Deploy VPS1 job, the release header, the four new case studies and the cleared quotes on https://acceleret.com.

## Blocked On
- External email/webhook delivery credentials have not been supplied. LEADS_FILE=1 persists requests, with an actual receipt verified; no email delivery is claimed. The site now promises a reply within one business day, so someone must read support@ and the leads file daily.

## Decisions Needed
- Whether to schedule a tested Next.js security upgrade (ISSUE-005).
- Cover images for the four new case studies (ISSUE-007), if wanted.

## Next Steps (for the next agent session)
1. Read content.md before any copy change; publish only confirmed facts.
2. After the PR merges, check the main workflow and live site as in deployment.md, plus /case-studies (11 studies, new four first) and that no case-study quote mentions Innodify.
3. Growth layer from the copy pack, not started: dedicated service pages (CRM, ERP, automation) and industry pages (travel, jewellery, real estate).
4. Configure an approved contact email/webhook provider when credentials are available and verify real provider delivery separately.
5. Continue private off-host backup copies and inspect available disk before releases.

## Do Not Touch
- Other VPS1 containers, data, Nginx hosts and credentials.
- Existing CMS data or uploaded images during updates.
- Partner names (Sai World Travels, Tramily, Dream Vista, Sumit Saluja) stay off the site.
