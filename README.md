# مشوار · Mishwar

A three-sided **car-rental marketplace** for **Jordan & Palestine**. Customers browse
every agency and book with a small deposit; agency owners manage their fleet, pricing,
incoming requests and calendar; the platform admin approves agencies, resolves disputes
and takes a small commission.

Built from an approved [Claude Design](https://claude.ai/design) handoff into a
production monorepo: **Next.js** full-stack web + **Expo (React Native)** mobile shells +
a shared **TypeScript core**. Bilingual **Arabic / English** with full RTL.

> **Portfolio / demo project** — showcased for display. Runs fully locally on seeded
> demo data (no real payments or SMS).

---

## Screenshots

### Customer app (`/app`) — mobile-first, bilingual, RTL

<p align="center">
  <img src="docs/screenshots/customer-explore.png" width="270" alt="Explore" />
  <img src="docs/screenshots/customer-car.png" width="270" alt="Car detail" />
</p>

Browse across every agency, filter by city / category / price / gear / fuel / seats,
open a car, pick a date + time range with a **live price** (cheapest hour/day/week
combination), and book with a 15% deposit online.

### Owner dashboard (`/owner`) — fleet, pricing, requests, calendar

<p align="center">
  <img src="docs/screenshots/owner-requests.png" width="49%" alt="Requests inbox" />
  <img src="docs/screenshots/owner-dashboard.png" width="49%" alt="Dashboard" />
</p>

A request arrives, the engine auto-computes the price, the owner **accepts → it becomes a
confirmed booking** on the calendar (or rejects with a reason). Flexible per-car pricing
(hour / hour-packages / day / week / month), KPIs, revenue and occupancy.

### Public agency page (`/a/[handle]`) & Admin console (`/admin`)

<p align="center">
  <img src="docs/screenshots/agency.png" width="49%" alt="Agency page" />
  <img src="docs/screenshots/admin-overview.png" width="49%" alt="Admin console" />
</p>

The **agency page** is the shareable link-in-bio a shop posts on Instagram/Facebook.
The **admin console** runs the platform: agency approval, disputes, commissions, GMV.

---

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
- **NextAuth / Auth.js v5** — phone + OTP for customers, email + password for owners/admins
- **pnpm** workspaces + **Turborepo**
- **Expo / React Native** WebView shells (`apps/mobile-customer`, `apps/mobile-owner`)
- Shared **`@maswahr/core`** — pricing engine, fees, i18n, types, seed data
- No UI framework — plain inline styles + CSS variables; charts and icons are inline SVG
- Prices in **JOD (د.أ)** / **ILS (₪)** per agency

## Quick start

```bash
make run          # installs, seeds the DB, and starts http://localhost:3000
```

Or step by step:

```bash
nvm use           # Node 20 (see .nvmrc)
corepack enable   # enables pnpm
pnpm install
pnpm db:reset     # create + seed the SQLite dev database
pnpm web          # http://localhost:3000
```

**Demo logins** (after seeding):

| Surface | Login |
|---|---|
| Customer `/app` | phone + **any** 4-digit OTP |
| Owner `/owner` | `owner@elite.rentals` / `mishwar` |
| Admin `/admin` | `admin@mishwar.app` / `mishwar` |

Handy Make targets: `make build` · `make db` · `make typecheck` · `make mobile-customer` ·
`make` (lists everything).

### Mobile shells

The Expo shells are **standalone** (not pnpm-workspace members — React Native pins
React 18.2, which clashes with the web app's React 18.3). Install each on its own:

```bash
cd apps/mobile-customer && npm install && npx expo start   # loads NEXT_PUBLIC_APP_URL/app
cd apps/mobile-owner    && npm install && npx expo start   # loads NEXT_PUBLIC_APP_URL/owner
```

## Production notes

- Switch `apps/web/prisma/schema.prisma` `provider` to `postgresql`, set `DATABASE_URL`,
  run `prisma migrate deploy`, then `pnpm db:seed` (optional).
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
  screenshots/       the images above
  design-reference/  the original approved design prototypes & chat transcripts
```

See **`docs/SPEC.md`** for the full architecture and conventions, and **`CLAUDE.md`**
for working in this repo with Claude Code.
