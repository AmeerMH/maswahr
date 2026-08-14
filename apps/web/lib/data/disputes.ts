/* ============================================================
   Disputes data access (server-only) — admin "Disputes" page.
   listDisputes() for the queue; resolveDispute(id, outcome) closes one in
   favor of the customer / the agency / a split.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapDispute } from './_map';
import type { Dispute } from '../types';

export type DisputeOutcome = 'customer' | 'agency' | 'split';

/** All disputes (open first, then by recency) for the admin queue. */
export async function listDisputes(): Promise<Dispute[]> {
  const rows = await db.dispute.findMany({ orderBy: [{ status: 'asc' }, { createdAt: 'desc' }] });
  return rows.map(mapDispute);
}

/** Resolve a dispute. The outcome drives a human-readable resolution note. */
export async function resolveDispute(id: string, outcome: DisputeOutcome): Promise<Dispute> {
  const resolution =
    outcome === 'customer'
      ? 'تمّت التسوية لصالح العميل واسترداد كامل المبلغ.'
      : outcome === 'agency'
        ? 'تمّت التسوية لصالح المعرض دون استرداد.'
        : 'تمّت تسوية النزاع بالتقسيم بين الطرفين (50%).';
  const row = await db.dispute.update({
    where: { id },
    data: { status: 'resolved', resolution },
  });
  return mapDispute(row);
}
