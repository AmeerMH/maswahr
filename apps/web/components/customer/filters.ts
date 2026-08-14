/* ============================================================
   مشوار · Customer — fleet filtering (pure).
   The filter shape + the apply function used by Explore and the
   Filters/Sort sheets. Uses core lowestRate for the price/day filter.
   ============================================================ */
import { AGENCY_BY_ID, lowestRate } from '@maswahr/core';
import type { Car, CategoryId, Gear, Fuel, Lang } from '@maswahr/core';

export type SortKey = 'rec' | 'priceLow' | 'priceHigh' | 'rating';

export type Filters = {
  cats: CategoryId[];
  gear: Gear | 'any';
  fuel: Fuel | 'any';
  seats: number;     // 0 = any, else minimum
  pmax: number;      // 0 = any, else max price/day
  sort: SortKey;
};

export const DEFAULT_FILTERS: Filters = { cats: [], gear: 'any', fuel: 'any', seats: 0, pmax: 0, sort: 'rec' };

/** Filter + sort a list of cars by the active filters and the search query. */
export function applyFilters(cars: Car[], filters: Filters, query: string): Car[] {
  const q = query.trim().toLowerCase();
  let r = cars.filter((c) => {
    if (filters.cats.length && !filters.cats.includes(c.category)) return false;
    if (filters.gear !== 'any' && c.gear !== filters.gear) return false;
    if (filters.fuel !== 'any' && c.fuel !== filters.fuel) return false;
    if (filters.seats && c.seats < filters.seats) return false;
    if (filters.pmax) {
      const lr = lowestRate(c.rates);
      if (lr && lr.unit === 'perDay' && lr.price > filters.pmax) return false;
    }
    if (q) {
      const agency = AGENCY_BY_ID[c.agencyId];
      const hay = (c.name.ar + c.name.en + agency.name.ar + agency.name.en).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const lr = (c: Car) => { const x = lowestRate(c.rates); return x ? x.price : 0; };
  if (filters.sort === 'priceLow') r = [...r].sort((a, b) => lr(a) - lr(b));
  else if (filters.sort === 'priceHigh') r = [...r].sort((a, b) => lr(b) - lr(a));
  else if (filters.sort === 'rating') r = [...r].sort((a, b) => b.rating - a.rating);
  return r;
}

/** How many filters (excluding sort) are active — drives the badge count. */
export function activeFilterCount(f: Filters): number {
  return f.cats.length + (f.gear !== 'any' ? 1 : 0) + (f.fuel !== 'any' ? 1 : 0) + (f.seats ? 1 : 0) + (f.pmax ? 1 : 0);
}
