/* ============================================================
   مشوار · Customer — Trips route (server component).
   Reads the customer's bookings. When signed in we scope to that
   customer; otherwise (demo/guest) we show the full booking list so the
   flow is explorable without an account.
   ============================================================ */
import { listBookings } from '@/lib/data';
import { currentUser } from '@/lib/auth';
import { TripsScreen } from '@/components/customer/TripsScreen';

export default async function TripsPage() {
  const user = await currentUser().catch(() => null);
  const bookings = await listBookings(
    user?.role === 'customer' ? { customerId: user.id } : {},
  ).catch(() => []);
  return <TripsScreen bookings={bookings} />;
}
