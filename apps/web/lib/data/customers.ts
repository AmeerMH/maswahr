/* ============================================================
   Customers (server-only) — admin "Customers" page. Additive to the SPEC
   data list. Returns customer users with a few derived booking stats.
   ============================================================ */
import 'server-only';

import { db } from '../db';

export type CustomerRow = {
  id: string;
  name: string;
  phone: string | null;
  city: string;
  verified: boolean;
  trips: number;        // completed/active bookings
  spend: number;        // total of those bookings
  since: string;        // join year
};

/** All customers with derived trip/spend stats (most-active first). */
export async function listCustomers(): Promise<CustomerRow[]> {
  const users = await db.user.findMany({
    where: { role: 'customer' },
    include: { bookings: { select: { total: true, status: true } } },
  });

  return users
    .map((u) => {
      const counted = u.bookings.filter((b) => b.status === 'completed' || b.status === 'active');
      const trips = counted.length;
      const spend = counted.reduce((s, b) => s + b.total, 0);
      return {
        id: u.id,
        name: u.name,
        phone: u.phone,
        city: '—',                       // customers don't carry a city column; admin shows derived/placeholder
        verified: u.verified,
        trips,
        spend,
        since: String(new Date(u.createdAt).getFullYear()),
      };
    })
    .sort((a, b) => b.trips - a.trips);
}
