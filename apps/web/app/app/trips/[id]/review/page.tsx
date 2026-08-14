/* ============================================================
   مشوار · Customer — write-review route (server component).
   Loads the booking (for the car + customer name) and renders the rating
   form. Only completed trips reach here from the booking detail.
   ============================================================ */
import { notFound } from 'next/navigation';
import { getBooking } from '@/lib/data';
import { ReviewScreen } from '@/components/customer/ReviewScreen';

export default async function ReviewPage({ params }: { params: { id: string } }) {
  const booking = await getBooking(params.id).catch(() => null);
  if (!booking) notFound();
  return <ReviewScreen booking={booking} />;
}
