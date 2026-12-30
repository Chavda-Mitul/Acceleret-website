# Site copy and content

## What this subsystem does
Holds every word and public fact on acceleret.com. Fixed page copy lives in TypeScript files under src/content and ships with a code deploy. Blog posts and case studies live in the Payload CMS database and are edited at /admin; changes that must reach production with code go in as data migrations (see decisions.md).

## How it is structured
| File | What it holds |
|---|---|
| src/content/site.ts | Navigation, contact details, primary CTA (Google Calendar booking link), `callHours`, `replyPromise`, CTA band copy |
| src/content/seo.ts | Built-in page titles and meta descriptions. One entered at /admin → Page titles (`page-seo`, src/lib/page-seo.ts) is shown instead |
| src/content/home.ts | Hero and problem copy |
| src/content/international.ts | Trust block facts, time-zone section and rows, buyers' FAQ (`homeFaqIds` picks the four shown on Home); `markets` writes the trust block's market sentence and the structured data's `areaServed` |
| src/content/services.ts, process.ts | The six services; embed → map → build → run |
| src/content/products.ts | Everything on /products: Kliently's card, its features with screenshots (public/products/kliently), the "Also in" list, plain facts, and the demo and pricing links to kliently.in |
| src/content/team.ts | Founders: role line, photo under public/team, LinkedIn; `mergerLine` is the /team lead |
| src/migrations/20261221_120000_international_case_studies.ts | Four case studies with their covers (src/migrations/covers/*.jpg) and the Innodify-quote removal |
| src/scripts/seed-work.ts | The original seven case studies, imported once on the first deploy |

Components: src/components/international/{TrustBlock,TimeZones,Faq}.tsx and src/components/BookingLink.tsx; styles in src/styles/international.css.

## Conventions and rules
- Publish only facts the founders have confirmed. Confirmed on 2026-12-21: hundreds of projects delivered since 2020 (every website, app, automation and bot under Techgeekz, Innodify and Acceleret; shown as "Hundreds / projects delivered"); 25+ people in Surat; building software since 2020 (Techgeekz → Innodify → Acceleret); NDA signed before discovery, theirs or ours; client owns code and data on final payment and can see code during the build; role-based access and audit trails, a GDPR DPA for UK/EU clients, no SOC 2/ISO certification claimed; reply within one business day; message any time (no live 24/7 promise); comms in Slack, Teams, WhatsApp groups, Meet/Zoom; Kliently is in daily use; Masti Tours and The Travel Nexus may be named.
- Declined or unconfirmed, so not on the site: any count of systems shipped (the founder withdrew "20+ systems shipped" on 2026-12-21 because a small exact count undersells five years of work; don't reintroduce a number), a paid Workflow Map, prices, currencies, support-plan terms, a new-business email (support@ stays), doorway city pages.
- Kliently's details on /products come from its own site, kliently.in (read 2026-12-30). Recheck them there before editing. Its prices are not repeated (the page links to kliently.in/pricing), and neither is the partner agency's name, which kliently.in does publish. Use only screenshots that show sample data.
- /products has no tabs while Kliently is the only product. When other products are added, the page gets tabs (decided 2026-12-30).
- Partner names stay off the site: Sai World Travels, Tramily, Dream Vista and Sumit Saluja. Kliently is "built inside a working travel agency". The hidden "Partner" slot in team.ts must stay `pending`.
- The site's positioning is general (any industry), not travel-only; travel work appears as proof.
- Copy for buyers abroad keeps India-specific terms where both audiences read them (e.g. "Tally, QuickBooks, Xero or Sage").
- When the Google Calendar availability changes, update site.callHours, timeZones.rows and the "where" FAQ answer together.

## Known gotchas
- `main :is(h1, h2, …)` in scenes.css sets headings deep blue with specificity (0,1,1); a heading on a dark panel needs a two-class selector to turn white.
- next/image only serves local paths listed in next.config.ts `images.localPatterns` (/api/media/file/**, /team/** and /products/**). A new folder of local images needs adding there.
- SplitHeading draws headings in on scroll; screenshots taken mid-animation show partial text.
- The time-zone rows are hand-derived from 08:00–02:00 IST (UTC+5:30, no daylight saving).
- The office is 908 International Wealth Center (confirmed 2026-12-21; known-issues.md ISSUE-006).
- The phone stays +91 84900 27163 everywhere (decided 2026-12-21). The office postcode is 395007; the site does not show a postcode today and needs no change for it (both relayed from the founder by the HQ session, 2026-12-21).
- Titles must be 20–60 characters and descriptions 120–160 (tests/e2e/seo.spec.ts). The tests check the built-in texts; for ones entered at /admin the CMS only enforces the upper limits.
- A new fixed page needs a `page-seo` row (added by a migration) as well as an entry in seo.ts, or its title can't be edited at /admin. The home title fits the copy pack's international title into that limit.
- Case-study tags drive the links between a case study and its service (`caseTags` in services.ts): use CRM, ERP, Automation, AI, Portal, Mobile app, Web app, Website, Platform, eCommerce or Integration where they apply.

## How it is tested
tests/e2e/international.spec.ts asserts the title, trust facts, booking links (new tab, noopener), time-zone table, FAQ behaviour and FAQPage JSON-LD, founders, Kliently, and the migrated case studies with no Innodify quote. site.spec.ts covers the CTA and the contact form. Copy accuracy itself is not testable; it is checked against the confirmed facts above.

## Related
[architecture.md](architecture.md), [decisions.md](decisions.md), [testing.md](testing.md), [known-issues.md](known-issues.md), [deployment.md](deployment.md).
