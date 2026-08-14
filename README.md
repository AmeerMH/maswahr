# مشوار · Mishwar

A 3-sided **car-rental marketplace** for **Jordan & Palestine**. Customers browse
every agency and book with a small deposit; agencies manage their fleet, pricing,
requests and calendar; the platform admin approves agencies, resolves disputes and
takes a small commission.

Built from an approved Claude Design handoff (see `docs/design-reference/`) into a
production monorepo: **Next.js** full-stack web + **Expo (React Native)** mobile
shells + a shared **TypeScript core**.

## Surfaces

| Surface | Who | Where |
|---|---|---|
| Customer app | renters | `/app` (also wrapped by the customer mobile shell) |
| Owner dashboard | agency owners | `/owner` (also the owner mobile shell) |
| Public agency page | renters (shared link) | `/a/[handle]` e.g. `/a/elite.rentals` |
| Admin console | platform operator | `/admin` |

## Stack

- **Next.js 14** (App Router) · React 18 · TypeScript
- **Prisma** — SQLite for local dev, Postgres-ready for production
- **NextAuth / Auth.js v5** — phone+OTP for customers, email+password for owners/admins
- **pnpm** workspaces + **Turborepo**
- **Expo / React Native** WebView shells (`apps/mobile-customer`, `apps/mobile-owner`)
- Shared **`@maswahr/core`** — pricing engine, fees, i18n, types, seed data
- Bilingual **Arabic/English** + RTL; prices in **JOD (د.أ)** / **ILS (₪)**

## Quick start

```bash
nvm use                 # Node 20 (see .nvmrc)
corepack enable         # enables pnpm
pnpm install

# database (SQLite dev): create schema + seed demo data
pnpm db:reset

# run the web app
pnpm web                # http://localhost:3000
```

Demo logins (after seeding): owner `owner@elite.rentals` / `mishwar`, admin
`admin@mishwar.app` / `mishwar`. Customers sign in by phone + any 4-digit OTP.

### Mobile shells

The Expo shells are **standalone** (not pnpm-workspace members — React Native pins
React 18.2, which clashes with the web app's React 18.3). Install each on its own:

```bash
cd apps/mobile-customer && npm install && npx expo start   # loads NEXT_PUBLIC_APP_URL/app
cd apps/mobile-owner    && npm install && npx expo start   # loads NEXT_PUBLIC_APP_URL/owner
```

Or via the Makefile (auto-installs): `make mobile-customer` / `make mobile-owner`.

## Production notes

- Switch `apps/web/prisma/schema.prisma` `provider` to `postgresql`, set
  `DATABASE_URL`, run `prisma migrate deploy`, then `pnpm db:seed` (optional).
- Set `AUTH_SECRET` and `NEXT_PUBLIC_APP_URL` to your domain.
- Deploy `apps/web` to any Node host (Vercel-friendly). Point the mobile shells'
  `NEXT_PUBLIC_APP_URL` at the deployed domain and build with EAS.

## Repo layout

```
apps/
  web/               Next.js full-stack — all four surfaces + API + Prisma
  mobile-customer/   Expo WebView shell (customer)
  mobile-owner/      Expo WebView shell (owner)
packages/
  core/              shared TS: pricing, fees, i18n, types, seed data
docs/
  SPEC.md            the build contract (architecture + conventions)
  design-reference/  the original approved design prototypes & chat transcripts
```

See **`docs/SPEC.md`** for the full architecture and conventions, and
**`CLAUDE.md`** for working in this repo with Claude Code.
