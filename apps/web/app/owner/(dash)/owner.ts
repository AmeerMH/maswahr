/* ============================================================
   لوحة المعرض — مساعدات الخادم المشتركة
   Resolve the signed-in owner and their agency once, here, so every
   /owner page reads data scoped to that agency. Owner area is gated by
   requireRole('owner'); if there's no session we fall back to the demo
   agency so the dashboard is browsable in dev.
   ============================================================ */
import 'server-only';

import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { getAgencyById } from '@/lib/data/agencies';
import type { Agency } from '@maswahr/core';

/** The owner context every /owner page needs: who + which agency. */
export type OwnerCtx = { name: string; agency: Agency };

/**
 * Read the owner session and resolve their agency. Real owners carry an
 * agencyId on the session; in dev (no session) we use the seeded "elite"
 * agency so the screens render with live data. A signed-in non-owner is
 * sent to the owner login.
 */
export async function ownerContext(): Promise<OwnerCtx> {
  const user = await currentUser();

  // A signed-in user who isn't an owner shouldn't see this area.
  if (user && user.role !== 'owner') redirect('/owner/login');

  const agencyId = user?.agencyId ?? 'elite'; // dev fallback to the demo معرض
  const agency = await getAgencyById(agencyId);
  if (!agency) redirect('/owner/login');

  return { name: user?.name ?? agency.name.ar, agency };
}
