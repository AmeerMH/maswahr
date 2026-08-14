# Mishwar — Build Contract (read this first)

This is the shared contract every build agent follows so the parallel work fits
together. The product is **مشوار (Mishwar)**, a 3-sided car-rental marketplace
for **Jordan & Palestine**: a customer app, an owner dashboard, a public agency
page, and an admin console — all on one Next.js app + a real backend.

The approved design lives in **`docs/design-reference/project/`** (HTML/CSS/JSX
prototypes). **Recreate the visuals faithfully**, but port them to clean React +
TypeScript. Do **not** copy the prototype's `window.X` globals or Babel-script
structure — use real imports.

---

## Golden rules

1. **Small, readable, hand-editable files with comments.** One screen/section per
   file. Add a short top-of-file comment and brief inline comments in Arabic or
   English explaining intent. Prefer clarity over cleverness.
2. **No new npm dependencies** unless explicitly told. Charts/graphs are hand-rolled
   inline SVG (as in the design). Icons are inline SVG (the UI kit). No Tailwind.
3. **Styling = inline styles + the CSS variables** in `app/globals.css`
   (`var(--primary)`, `var(--text)`, `var(--border)`, …). This matches the design
   exactly. Never hardcode the palette hexes when a token exists.
4. **Bilingual + RTL** for the **customer app** and **agency page** (AR/EN, default
   AR). The **owner dashboard** and **admin console** are **Arabic-only, RTL**.
5. **Use `@maswahr/core`** for all domain logic — never re-implement pricing/fees.
6. **Server Components by default**; add `'use client'` only for interactive pieces
   (filters, drawers, forms, toggles). Read data in server components via
   `@/lib/data/*`; mutate via server actions or `/api` routes.
7. Stay inside **your owned paths** (see ownership map) so parallel agents don't
   collide.

---

## Toolchain

- Node 20 (`.nvmrc`), pnpm workspaces + Turborepo. Run web from `apps/web`.
- Next.js 14.2 (App Router) · React 18 · TypeScript · Prisma (SQLite dev / Postgres prod).

---

## `@maswahr/core` (already built — import, don't duplicate)

```ts
import {
  // types
  Localized, Lang, Country, Currency, CategoryId, Gear, Fuel, AgencyStatus,
  Rates, RatePackage, Mileage, Agency, Car, Review, Extra, Category, City,
  // pricing engine
  rateUnits, computePrice, lowestRate, RateUnit, PriceResult,
  // fees / economics
  SERVICE_FEE_RATE, DEPOSIT_RATE, bookingCosts, BookingCosts,
  // money
  currencyLabel, formatPrice,
  // i18n
  STR, StrKey, t, L, dir, makeI18n,
  // catalogs
  CATEGORIES, CATEGORY_TINT, CITIES, CITY_BY_ID, FEATURES, FEATURE_LABEL, EXTRAS,
  // seed data + lookups
  AGENCIES, CARS, REVIEWS, AGENCY_BY_ID, CAR_BY_ID, AGENCY_BY_HANDLE,
  carsByAgency, reviewsByCar,
} from '@maswahr/core';
```

- `computePrice(rates, hours)` → cheapest combo `{ total, breakdown }` or `null`.
- `bookingCosts({ rental, extras?, delivery? })` → `{ subtotal, serviceFee, total, deposit, restOnPickup, … }`.
- `makeI18n(lang)` → `{ lang, dir, t, L }` for components.

---

## Theme tokens (in `app/globals.css`)

`--bg #F5F6F8` · `--surface #FFF` · `--border #ECEEF1` · `--border-strong #DCDFE5`
`--text #131722` · `--text-2 #586173` · `--text-3 #9098A6`
`--primary #2457D6` · `--primary-hover #1C49B8` · `--primary-tint #ECF1FD`
`--green/--green-tint` · `--amber/--amber-tint` · `--red/--red-tint/--red-border`
`--shadow-sm/-card/-lg` · `--font` (Inter + IBM Plex Sans Arabic)

Category tints come from `CATEGORY_TINT` in core. The **admin console** uses a
**dark sidebar** (its own accent) while the body stays on the light theme — match
the `Admin Console` design.

---

## UI kit contract — `apps/web/components/ui/` (built in Phase 1)

Shared presentational primitives, ported from the design's `owner/ui.jsx` +
`customer/ui.jsx`. **All are `'use client'` where they take handlers.** Exports:

- `Icon({ name, size?, color?, sw?, fill?, style })` — inline-SVG icon set. Include
  every glyph used across the design's two `ui.jsx` icon maps (superset). Unknown
  name renders nothing.
- `Button({ variant, size, icon, iconRight, full, disabled, onClick, children })` —
  variants: `primary | secondary | ghost | danger | whatsapp | dark`.
- `Chip({ active, icon, onClick, children })`
- `Stars({ value, size?, count? })`
- `StatusBadge({ status })` — fleet states: `available | rented | maintenance`.
- `Field({ label, hint, required, full, children })`, `Input(props)`,
  `Select({ value, onChange, options })`, `Textarea(props)`.
- `Segmented({ options, value, onChange, size? })`
- `Sheet({ open, onClose, title, footer, children })` — mobile bottom sheet.
- `Drawer({ open, onClose, title, width?, children, footer })` — right-docked side
  panel for owner/admin (entrance via the `panelIn` keyframe).
- `Toast` helper / `useToast()` — small transient confirmation (used everywhere).
- `CoAvatar({ name, tint, size?, radius? })` — gradient initial avatar.
- `CarImage({ car, height?, big?, radius? })` — Unsplash photo by `car.category`
  (pools from the design), with a graceful tinted placeholder fallback.

Keep prop names stable — surfaces depend on them. Put one component per file plus
an `index.ts` barrel.

---

## Backend contract — `apps/web/lib/` + `apps/web/app/api/` (built in Phase 1)

**App-level types** in `apps/web/lib/types.ts` (Prisma rows mapped to clean domain
objects — JSON fields already parsed):

```ts
export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
export type Booking = {
  id: string; car: Car; agency: Agency; customerName: string; customerPhone: string;
  status: BookingStatus; pickupAt: string; returnAt: string;
  pickupMode: 'branch' | 'delivery'; extras: { id: string; qty: number }[];
  rental: number; extrasTotal: number; deliveryFee: number; serviceFee: number;
  total: number; deposit: number; currency: Currency; note?: string; createdAt: string;
};
export type ReviewRow = { id: string; carId: string; agencyId: string; customerName: string; rating: number; text: string; reply?: string; createdAt: string };
export type Dispute = { id: string; bookingId?: string; agencyId: string; customerName: string; reason: string; status: 'open'|'review'|'resolved'; priority: 'low'|'medium'|'high'; amount: number; summary: string; resolution?: string; createdAt: string };
export type VerificationRequest = { id: string; agencyName: string; city: string; owner: string; phone: string; cars: number; note?: string; docs: { k: string; ok: boolean }[]; status: 'pending'|'approved'|'rejected'; createdAt: string };
export type ChatMessage = { id: string; bookingId: string; sender: 'customer'|'agency'; text: string; createdAt: string };
```

**Data-access layer** `apps/web/lib/data/*.ts` — server-only functions returning the
domain types above (and core `Agency`/`Car`). Parse `rates`/`mileage`/`features`/
`extras`/`docs` JSON inside these mappers so callers get clean objects:

```ts
// agencies.ts
getAgencies(): Promise<Agency[]>
getAgencyByHandle(handle): Promise<Agency | null>
getAgencyById(id): Promise<Agency | null>
// cars.ts
listCars(opts?: { agencyId?; category?; country?; city?; q? }): Promise<Car[]>
getCar(id): Promise<Car | null>
upsertCar(input): Promise<Car>                 // owner add/edit
setCarStatus(id, available): Promise<void>
// bookings.ts
listBookings(opts?: { agencyId?; customerId?; status? }): Promise<Booking[]>
getBooking(id): Promise<Booking | null>
createBooking(input): Promise<Booking>         // customer requests
setBookingStatus(id, status, reason?): Promise<Booking>  // owner accept/reject/handover
// reviews.ts  -> listReviews(agencyId?), createReview(...), replyReview(id, text)
// disputes.ts -> listDisputes(), resolveDispute(id, outcome)
// verification.ts -> listVerifications(), decideVerification(id, 'approved'|'rejected')
// metrics.ts -> agencyDashboard(agencyId), platformOverview()  // KPI numbers for the dashboards
```

**Auth** `apps/web/lib/auth.ts` using **NextAuth/Auth.js v5** (`next-auth@beta`,
JWT session — no DB adapter needed). Add it with `pnpm add next-auth@beta`. Two
sign-in paths via a Credentials provider:
- customer: phone + OTP (accept any 4-digit code in dev; create/lookup the User);
- owner/admin: email + password (scrypt via `node:crypto` — **no** bcrypt native dep).
Export `auth()`, `signIn`, `signOut`, and route `app/api/auth/[...nextauth]/route.ts`.
Session carries `{ id, role, name, agencyId? }`. Provide helpers `requireRole(role)`.

**Seed** `apps/web/prisma/seed.ts` (run with `pnpm db:seed`): import `AGENCIES`,
`CARS`, `REVIEWS` from core; also seed demo **bookings, disputes, verification
queue, customers, messages** from the admin dataset in
`docs/design-reference/project/admin/data.jsx` (port those arrays into the seed).
Create demo logins: one owner per agency (email `owner@<handle>` / password
`mishwar`), one admin (`admin@mishwar.app` / `mishwar`). JSON-encode `rates`,
`mileage`, `features`, `extras`, `docs` when writing rows.

A focused **REST surface** under `app/api/` mirrors the key mutations (create
booking, set booking status, upsert car, decide verification, resolve dispute) so
the mobile/native future and external callers have an entry point. Validate input
with light hand-written guards (or `zod` if you add it).

---

## Route map & file ownership (Phase 2 — one agent per surface)

| Surface | URL | Owns (web) | Port from design |
|---|---|---|---|
| Customer app | `/app/**` | `app/app/**`, `components/customer/**` | `customer/*.jsx` |
| Owner dashboard | `/owner/**` | `app/owner/**`, `components/owner/**` | `owner/*.jsx`, `Owner Dashboard.html` |
| Admin console | `/admin/**` | `app/admin/**`, `components/admin/**` | `admin/*.jsx`, `Admin Console.html` |
| Agency page | `/a/[handle]` | `app/a/**`, `components/agency/**` | `Agency Page.html` |
| Mobile shells | — | `apps/mobile-customer/**`, `apps/mobile-owner/**` | webview of `/app` and `/owner` |

Shared/foundation paths (already mine, don't overwrite): root configs,
`packages/core/**`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx`,
`lib/db.ts`, `prisma/schema.prisma`. Phase-1 owns `components/ui/**`, `lib/**`,
`app/api/**`, `prisma/seed.ts`.

### Customer app surface notes
Screens (one file each under `components/customer/` or `app/app/.../page.tsx`):
location/onboarding, **Explore** (search + agency/car tabs + rails), **Filters**
sheet, **Agency page** (in-app), **Car detail** (specs, requirements, reviews,
date+time range), **Booking** flow (extras steppers → pickup/delivery → driver KYC
→ payment with deposit+commission breakdown) → **Confirmation**, **Trips**
(upcoming/active/past), **Booking detail**, **Chat**, **Write review**, **Saved**,
**Account** + **Login (phone+OTP)**. Bottom nav: Explore/Trips/Saved/Account.
A `LangProvider` ('use client') holds `lang` + toggles `dir`. On desktop, present
the app inside a centered phone frame (max-width ~430px) over a soft radial bg; on
mobile/webview it fills the screen.

### Owner dashboard surface notes
Left sidebar (RTL) + pages: **Dashboard** (KPIs, revenue bars, fleet-status donut,
today's handovers, top cars, activity), **Cars** (table + add/edit **Drawer** with
the flexible-pricing editor + live price preview using `computePrice`), **Requests**
(master-detail inbox; accept→booking / reject with reason; auto price via core),
**Calendar** (Gantt occupancy, status colors, booking drawer with status
transitions), **Public page** (preview + share link/QR), **Reviews** (reply),
**Settings**. Default landing: Requests.

### Admin console surface notes
**Dark sidebar.** Pages: **Overview** (platform KPIs, GMV chart, city split,
activity), **Agencies** (suspend/activate, open public page), **Verification**
(master-detail, approve/reject), **Bookings** (with commission per booking),
**Disputes** (resolve in favor of customer/agency/split), **Finance** (commission
%, payouts), **Customers**, **Settings**.

### Agency page (`/a/[handle]`)
Public link-in-bio: cover + verified identity + stats, action buttons
(browse / WhatsApp / call / share), category filter, fleet grid with a per-car
detail modal, book-via-WhatsApp, reviews, location & hours. Bilingual.

---

## Mobile shells (Expo / React Native — webview)
Two tiny Expo apps that load the deployed web app:
`mobile-customer` → `${NEXT_PUBLIC_APP_URL}/app`, `mobile-owner` → `…/owner`.
Native niceties only: splash, status-bar color (`#2457D6` / `#131722`), pull
config, back-handling, a thin `WebView`. Keep each app a handful of small files.
