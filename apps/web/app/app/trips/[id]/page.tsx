/* ============================================================
   مشوار · Customer — booking detail route (server component).
   Loads the booking, and derives whether the trip was already reviewed
   (a review exists for this car under the booking's customer name).
   ============================================================ */
import { notFound } from 'next/navigation';
import { getBooking, listReviews } from '@/lib/data';
import { BookingDetailScreen } from '@/components/customer/BookingDetailScreen';

export default async function BookingDetailPage({ params }: { params: { id: string } }) {
  const booking = await getBooking(params.id).catch(() => null);
  if (!booking) notFound();

  // "already reviewed?" — match by car + customer name within this agency
  const reviews = await listReviews(booking.agency.id).catch(() => []);
  const reviewed = reviews.some((r) => r.carId === booking.car.id && r.customerName === booking.customerName);

  return <BookingDetailScreen booking={booking} reviewed={reviewed} />;
}
