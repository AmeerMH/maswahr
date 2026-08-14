/* ============================================================
   الطلبات — صندوق الوارد (خادم)
   يقرأ حجوزات المعرض كلّها (طلبات + محوّلة + مرفوضة) ويشتقّ السيارات
   المؤجّرة حاليًا لتنبيه التوفّر، ثمّ يرتّب الطلبات الجديدة أولًا.
   ============================================================ */
import { ownerContext } from '../owner';
import { listBookings } from '@/lib/data/bookings';
import { RequestsInbox } from '@/components/owner/requests/RequestsInbox';
import type { Booking } from '@/lib/types';

// ترتيب العرض: pending أولًا، ثمّ الأحدث.
function order(a: Booking, b: Booking): number {
  const pa = a.status === 'pending' ? 0 : 1;
  const pb = b.status === 'pending' ? 0 : 1;
  if (pa !== pb) return pa - pb;
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}

export default async function RequestsPage() {
  const { agency } = await ownerContext();
  const bookings = (await listBookings({ agencyId: agency.id })).sort(order);
  const rentedIds = [...new Set(bookings.filter((b) => b.status === 'active' || b.status === 'confirmed').map((b) => b.car.id))];

  return <RequestsInbox bookings={bookings} rentedIds={rentedIds} />;
}
