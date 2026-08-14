/* ============================================================
   Agencies data access (server-only).
   Returns clean core `Agency` objects. carsCount is the live count of
   the agency's fleet (Prisma _count), so dashboards reflect reality.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapAgency } from './_map';
import type { Agency } from '@maswahr/core';

const withCount = { _count: { select: { cars: true } } } as const;

/** All agencies (active first, then by rating) for the admin/list views. */
export async function getAgencies(): Promise<Agency[]> {
  const rows = await db.agency.findMany({
    include: withCount,
    orderBy: [{ status: 'asc' }, { rating: 'desc' }],
  });
  return rows.map(mapAgency);
}

/** Look up one agency by its public handle (e.g. "elite.rentals"). */
export async function getAgencyByHandle(handle: string): Promise<Agency | null> {
  const row = await db.agency.findUnique({ where: { handle }, include: withCount });
  return row ? mapAgency(row) : null;
}

/** Look up one agency by id. */
export async function getAgencyById(id: string): Promise<Agency | null> {
  const row = await db.agency.findUnique({ where: { id }, include: withCount });
  return row ? mapAgency(row) : null;
}
