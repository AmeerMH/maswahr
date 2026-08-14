# CLAUDE.md — working in the Mishwar repo

Orientation for Claude Code (and humans). Read `docs/SPEC.md` for the full
contract; this is the short version.

## What this is

مشوار (Mishwar) — a car-rental marketplace for Jordan & Palestine. One Next.js
app serves four surfaces (`/app` customer, `/owner` dashboard, `/a/[handle]`
public agency page, `/admin` console), backed by Prisma + NextAuth, with two Expo
WebView shells for mobile. Shared domain logic lives in `@maswahr/core`.

## Conventions (please keep these)

- **Small, readable, hand-editable files** — one screen/section per file, with a
  short top comment and brief inline comments (Arabic or English).
- **No new dependencies** without good reason. Charts and icons are inline SVG.
  No Tailwind — style with **inline styles + the CSS variables** in
  `apps/web/app/globals.css` (`var(--primary)`, `var(--text)`, …).
- **Domain logic comes from `@maswahr/core`** — pricing (`computePrice`), fees
  (`bookingCosts`), money (`formatPrice`), i18n (`t`, `L`, `makeI18n`). Never
  re-implement these.
- **Bilingual + RTL** for the customer app and agency page (AR default, EN toggle);
  **Arabic-only RTL** for owner & admin.
- **Server Components** read data via `apps/web/lib/data/*`; **client components**
  (`'use client'`) handle interactivity; mutations go through server actions or
  `apps/web/app/api/*`.

## Toolchain & commands

```bash
nvm use            # Node 20 (.nvmrc)
pnpm install
pnpm db:reset      # (re)create + seed the SQLite dev database
pnpm web           # dev server at :3000
pnpm typecheck     # tsc across the workspace
pnpm build         # production build
```

## Map

- `packages/core/src/` — `types.ts`, `pricing.ts`, `fees.ts`, `currency.ts`,
  `constants.ts`, `i18n.ts`, `data.ts` (seed source of truth).
- `apps/web/`
  - `app/` — `layout.tsx`, `globals.css`, `page.tsx` (hub), then per-surface
    folders `app/app`, `app/owner`, `app/admin`, `app/a/[handle]`, and `app/api`.
  - `components/` — `ui/` (shared kit), `customer/`, `owner/`, `admin/`, `agency/`.
  - `lib/` — `db.ts`, `auth.ts`, `types.ts`, `data/*`.
  - `prisma/` — `schema.prisma`, `seed.ts`.
- `docs/design-reference/` — the original approved prototypes; **match the visuals**
  but port to real React/TS (ignore the `window.X` global wiring).

## The design intent in one paragraph

Owners list cars with **flexible pricing** (hour / hour-packages / day / week /
month); the engine always charges the **cheapest combination**. Customers book
with a **15% deposit** online and pay the rest on pickup; the platform keeps a
**6% service fee**. Look & feel: clean, light, professional — blue `#2457D6`, IBM
Plex Sans Arabic. (Not the dark "linksx" theme in the design-system folder — the
client rejected it.)
