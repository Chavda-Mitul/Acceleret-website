# Testing

## Test Frameworks in Use
Playwright (@playwright/test ^1.64.0) runs against `next start` on port 3219. TypeScript and ESLint provide static checks.

## How to Run Tests
| Command | What it runs |
|---|---|
| `npm run typecheck` | Next type generation and tsc |
| `npm run lint` | ESLint |
| `npm run build:prod` | Payload migrations and Next production build |
| `npm run test:e2e` | Full desktop and mobile browser suite |
| `npm run check` | Typecheck, lint, build and browser suite |
| `python -m unittest discover -s deploy/vps -p '*_test.py' -v` | Deployment command, archive and rollback contracts |

## Test File Conventions
Existing tests live in tests/e2e and use *.spec.ts. playwright.config.ts starts a fresh production server and enables local lead storage. tests/e2e/international.spec.ts covers the international copy, booking links, FAQ, founders, Kliently and the case studies added by migration 20261221_120000.

Local database: .env points at postgres@127.0.0.1:55432/acceleret_test (no password). A throwaway cluster can be made with `initdb -U postgres --auth=trust` in %TEMP% and started with `pg_ctl -o "-p 55432 -c listen_addresses=127.0.0.1"`. Run `npm run migrate` and the seed scripts with `NODE_ENV=production`: in development mode `payload run` pushes the schema and records a `dev` migration (batch -1), after which `payload migrate` stops on an interactive data-loss prompt.

## What Must Be Tested
Deployments need typecheck, lint, production build and the full browser suite. Infrastructure changes also need syntax validation and focused deployment-contract checks.

## Mocks, Fakes, and Fixtures
Use an isolated PostgreSQL database for validation, never production. `seed:work` imports the seven existing case studies; `seed:blog` adds an example article. SEED_PUBLISH=1 publishes these test fixtures. Production must not receive the example blog seed. Contact tests use LEADS_FILE=1 instead of real outbound notifications.

GitHub uses the dedicated acceleret_ci database, the generated example blog and deterministic src/scripts/seed-ci.ts case study, avoiding external photo downloads. The fixture script refuses other database names or non-CI execution. Deployment helper tests use Python's standard unittest module without new dependencies. Temporary test files are retained locally under the applicable recoverable-removal policy.

## Known Flaky Tests
No known flaky tests. On 2026-12-21 the full local suite passed 130 tests with 34 intentional skips after the international changes (rebased onto the on-page SEO work); an agent-run `npm run build` may first stop on the Next.js security notice (known-issues.md ISSUE-005) and pass when re-run. The full local production suite, final PR run and first merged-main run passed 87 tests with nine intentional device/pure-logic skips. All ten Python deployment tests pass, including the three asynchronous Nginx reload regressions. Seed test content so CMS coverage does not skip. First successful main run: https://github.com/Chavda-Mitul/Acceleret-website/actions/runs/38563913113; see active-context.md for the observed deployment result.

Production verification checked nine public routes, seven case-study pages/covers, redirects, 404, CMS login and forbidden unauthenticated creation, session flags, and an actual labelled contact submission plus its private file receipt. Nginx cookie flags are configuration only; no unit test was added for that directive because actual HTTP login and nginx -t verify its contract. Broader app checks are not repeated locally after a deployment-helper-only change; the release workflow runs the complete app suite on both the PR and merged main. All live HTTP checks and persistent-data checks passed again after automatic deployment, followed by a fresh browser reload. The temporary local PostgreSQL verification process was then stopped with pg_ctl, preserving its files.
