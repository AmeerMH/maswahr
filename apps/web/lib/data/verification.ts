/* ============================================================
   Verification queue data access (server-only) — admin "Verification".
   listVerifications() for the master-detail queue; decideVerification(id, …)
   approves or rejects a pending agency application.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapVerification } from './_map';
import type { VerificationRequest } from '../types';

/** All verification requests (pending first, then newest). */
export async function listVerifications(): Promise<VerificationRequest[]> {
  const rows = await db.verificationRequest.findMany({
    orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
  });
  return rows.map(mapVerification);
}

/** Admin approves or rejects a verification request. */
export async function decideVerification(
  id: string,
  decision: 'approved' | 'rejected',
): Promise<VerificationRequest> {
  const row = await db.verificationRequest.update({ where: { id }, data: { status: decision } });
  return mapVerification(row);
}
