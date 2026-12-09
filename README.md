# Venkoi

Venkoi is a software product initiative focused on practical tools for small businesses. **Venkoi Serve** supports restaurant inventory, purchasing, menu, and sales workflows.

**What this repository contains:** The bilingual Venkoi marketing and product website. The Android applications and several platform services are maintained separately.

**My role:** Independent software engineer responsible for product requirements, architecture, and coordinating implementation and validation across Android, web, and backend components.

**Highlights**
- Next.js, React, TypeScript, and English/Spanish localization.
- Server-side contact and demo request processing with PostgreSQL and transactional email.
- Automated regression checks, accessibility, and a structured production delivery workflow.

[Product website](https://venkoi.com) · [Venkoi Terminal on GitHub](https://github.com/hmartinezd/terminal)

Some companion repositories remain private because they contain proprietary product work.

## Technical documentation

## Stack

- Node.js 24 (see `.nvmrc`)
- Next.js 16 App Router, with Server Components by default
- React 19 and TypeScript 5
- Tailwind CSS 4
- next-intl 4 for English and Spanish localization through `src/proxy.ts`
- Zod 4 and ESLint 10
- Neon Serverless PostgreSQL and Resend for the lead pipeline
- Vercel deployment, BotID, Analytics, and Speed Insights

## Local setup

The marketing site renders locally without production lead-service secrets.

1. Use Node.js 24; `.nvmrc` is the preferred local runtime indicator.
2. Install the committed dependency graph with `npm ci`.
3. Only when testing local lead infrastructure, copy `.env.example` to `.env.local` and supply appropriate local/test configuration.
4. Run `npm run dev`.

## Lead infrastructure status

Production Contact and Demo persistence is operationally configured and manually verified: Vercel Production receives the server-only `DATABASE_URL` through the Neon integration, migrations `001` → `002` → `003` are applied, and controlled production submissions produced the expected Neon rows. New Demo persistence uses the `serve` product slug; migrations `004`, `005`, and `006` are prepared for owner review and must not be applied to Production by this coding task.

Standard Demo and Request Access share the product lead architecture without changing persistence types: both store `lead_type = DEMO`; `early_access_interest = false` represents Demo and `true` represents Request Access. The field name is a stable technical identifier, not the public program label.

Resend production transactional delivery is configured and manually verified. Live English Contact and Request Access submissions confirmed both internal lead notifications and customer acknowledgements through the verified Venkoi sending domain. The application uses server-only `RESEND_API_KEY` and `RESEND_EMAIL_DOMAIN`, derives `Venkoi <notifications@{RESEND_EMAIL_DOMAIN}>`, sends internal notifications to the owner-configured `LEADS_NOTIFICATION_EMAIL`, and renders source-owned React Email templates—no Resend-hosted template IDs are used. Automated tests cover Standard Demo and Request Access in English and Spanish; Spanish production delivery has not been manually verified.

Database persistence is required for a successful submission. A database failure produces `SUBMISSION_ERROR`. If persistence succeeds but email delivery is unavailable or fails, the submission remains successful because the lead has already been stored; the email issue is logged.

Lead attribution uses `source_path` for the form submission route without its query string. `referrer` is a normalized external HTTP(S) document referrer with query and fragment removed; same-origin Venkoi referrers are intentionally discarded. It is not a previous SPA route, and V1 does not implement internal customer-journey tracking.

The persisted acquisition contract is `source_path`, `referrer`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `gbraid`, and `wbraid`. Lead status uses the canonical lifecycle `NEW`, `QUALIFIED`, `DISQUALIFIED`, `WON`, and `LOST`; qualification and business outcomes are owner-operated, not automatically inferred.

See the [launch runbook](docs/LAUNCH.md) for the environment contract, migration sequence, service configuration, and manual production verification. The [technical data-handling inventory](docs/DATA-HANDLING.md) records the V1 lead-data flow and unresolved governance decisions; it is not a legal policy.

## Important commands

- `npm run dev` — start the local development server
- `npm run lint` — run ESLint, including deprecated API detection
- `npm run typecheck` — run TypeScript checking
- `npm run test:regression` — run the combined regression suite
- `npm run quality` — run lint, typecheck, the regression suite, and a Next production build
- `npm run build:next` — run the Next.js production build

`package.json` is the source of truth for focused test commands.

## Quality architecture

The regression suite covers these stable areas without duplicating every individual script here:

- Routing & Navigation
- Product Configuration
- Lead & Contact Flow
- Data Governance & Documentation
- SEO & Accessibility
- Rendering Boundaries
- Page Structure
- Platform Modernization
- Insights & Content Consistency, including English/Spanish parity

The GitHub Actions `Quality` workflow runs `npm ci` and `npm run quality` with Node.js 24 on pushes to `main` and pull requests targeting `main`. Run `npm run quality` locally before merging.
