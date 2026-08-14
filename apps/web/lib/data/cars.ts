/* ============================================================
   Cars data access (server-only).
   listCars filters by agency / category / country / city / free-text;
   getCar fetches one; upsertCar is the owner add/edit (serializes the
   flexible Rates + Mileage to JSON and features to a CSV); setCarStatus
   flips availability.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapCar } from './_map';
import type { Car, CategoryId, Country, Rates, Mileage } from '@maswahr/core';
import type { Prisma } from '@prisma/client';

/** Options for the fleet/search list. country & city are matched on the
 *  parent agency (cars don't store location themselves). */
export type ListCarsOpts = {
  agencyId?: string;
  category?: CategoryId;
  country?: Country;
  city?: string;
  q?: string;          // free text over the car name (ar/en)
};

export async function listCars(opts: ListCarsOpts = {}): Promise<Car[]> {
  const where: Prisma.CarWhereInput = {};
  if (opts.agencyId) where.agencyId = opts.agencyId;
  if (opts.category) where.category = opts.category;

  // country / city live on the agency relation
  const agencyFilter: Prisma.AgencyWhereInput = {};
  if (opts.country) agencyFilter.country = opts.country;
  if (opts.city) agencyFilter.city = opts.city;
  if (Object.keys(agencyFilter).length) where.agency = { is: agencyFilter };

  if (opts.q && opts.q.trim()) {
    const q = opts.q.trim();
    where.OR = [
      { nameAr: { contains: q } },
      { nameEn: { contains: q } },
    ];
  }

  const rows = await db.car.findMany({ where, orderBy: [{ available: 'desc' }, { rating: 'desc' }] });
  return rows.map(mapCar);
}

export async function getCar(id: string): Promise<Car | null> {
  const row = await db.car.findUnique({ where: { id } });
  return row ? mapCar(row) : null;
}

/** Shape the owner form sends. id present -> update, absent -> create. */
export type CarInput = {
  id?: string;
  agencyId: string;
  name: { ar: string; en: string };
  year: number;
  category: CategoryId;
  seats: number;
  gear: 'auto' | 'manual';
  fuel: 'petrol' | 'diesel' | 'hybrid' | 'electric';
  available?: boolean;
  features: string[];
  rates: Rates;
  deposit: number;
  mileage: Mileage;
};

/** Owner add/edit a car. Rates & Mileage are JSON-encoded, features CSV-joined. */
export async function upsertCar(input: CarInput): Promise<Car> {
  const data = {
    agencyId: input.agencyId,
    nameAr: input.name.ar,
    nameEn: input.name.en,
    year: input.year,
    category: input.category,
    seats: input.seats,
    gear: input.gear,
    fuel: input.fuel,
    available: input.available ?? true,
    features: input.features.join(','),
    rates: JSON.stringify(input.rates),
    deposit: input.deposit,
    mileage: JSON.stringify(input.mileage),
  };

  const row = input.id
    ? await db.car.update({ where: { id: input.id }, data })
    : await db.car.create({ data: { id: `c-${Date.now()}`, ...data } });
  return mapCar(row);
}

/** Flip a car's availability (owner fleet toggle / maintenance). */
export async function setCarStatus(id: string, available: boolean): Promise<void> {
  await db.car.update({ where: { id }, data: { available } });
}
