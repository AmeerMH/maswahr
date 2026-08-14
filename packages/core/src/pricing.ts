/* ============================================================
   Pricing engine — the heart of the system.
   Given a car's flexible rates (hour / packages / day / week / month),
   find the CHEAPEST combination that covers a requested duration.
   Ported 1:1 from the approved design prototype.
   ============================================================ */

import type { Rates } from './types';

/** A single "buy `hours` for `price`" option the engine can combine freely. */
export type RateUnit = { key: string; hours: number; price: number };

/** Flatten a Rates object into the list of enabled, usable units. */
export function rateUnits(r: Rates): RateUnit[] {
  const u: RateUnit[] = [];
  if (r.hour?.enabled && +r.hour.price > 0) u.push({ key: 'hour', hours: 1, price: +r.hour.price });
  (r.packages || []).forEach((p, i) => {
    if (+p.hours > 0 && +p.price > 0) u.push({ key: 'pkg' + i, hours: +p.hours, price: +p.price });
  });
  if (r.day?.enabled && +r.day.price > 0) u.push({ key: 'day', hours: 24, price: +r.day.price });
  if (r.week?.enabled && +r.week.price > 0) u.push({ key: 'week', hours: 168, price: +r.week.price });
  if (r.month?.enabled && +r.month.price > 0) u.push({ key: 'month', hours: 720, price: +r.month.price });
  return u;
}

export type PriceBreakdownItem = { key: string; hours: number; count: number };
export type PriceResult = { total: number; breakdown: PriceBreakdownItem[] };

/**
 * Cheapest cost to cover `hours`, using each enabled unit any number of times
 * (classic unbounded "coin change" dynamic program). Also reports which units
 * were chosen, so the UI can show "1 week + 2 days" style breakdowns.
 * Returns null when the car has no usable pricing.
 */
export function computePrice(rates: Rates, hours: number): PriceResult | null {
  if (!rates || hours <= 0) return null;
  const units = rateUnits(rates);
  if (!units.length) return null;

  const N = Math.ceil(hours);
  const cost = new Array<number>(N + 1).fill(Infinity);
  const pick = new Array<RateUnit | null>(N + 1).fill(null);
  cost[0] = 0;

  for (let h = 1; h <= N; h++) {
    for (const u of units) {
      const prev = cost[Math.max(0, h - u.hours)] ?? Infinity;
      const c = u.price + prev;
      if (c < (cost[h] ?? Infinity)) { cost[h] = c; pick[h] = u; }
    }
  }
  const totalCost = cost[N] ?? Infinity;
  if (!isFinite(totalCost)) return null;

  // Walk the chosen units back to a {unit -> count} summary.
  let h = N;
  const agg: Record<string, PriceBreakdownItem> = {};
  while (h > 0) {
    const u = pick[h];
    if (!u) break;
    (agg[u.key] = agg[u.key] ?? { key: u.key, hours: u.hours, count: 0 }).count++;
    h = Math.max(0, h - u.hours);
  }
  return { total: Math.round(totalCost), breakdown: Object.values(agg) };
}

/** The "from X / unit" headline price shown on cards and lists. */
export function lowestRate(r: Rates): { price: number; unit: 'perHour' | 'perDay' } | null {
  const u = rateUnits(r);
  if (!u.length) return null;
  const hour = u.find((x) => x.key === 'hour');
  if (hour) return { price: hour.price, unit: 'perHour' };
  const day = u.find((x) => x.key === 'day');
  if (day) return { price: day.price, unit: 'perDay' };
  const cheapest = u.reduce((a, b) => (b.price < a.price ? b : a));
  return { price: cheapest.price, unit: 'perDay' };
}
