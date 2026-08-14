/* ============================================================
   مشوار · Customer — booking route (server component).
   Resolves the car + agency and reads the chosen date range from the
   query string (set by the car-detail screen), then renders the flow.
   Without a valid range it bounces back to the car page.
   ============================================================ */
import { notFound, redirect } from 'next/navigation';
import { getCar, getAgencyById } from '@/lib/data';
import { CAR_BY_ID, AGENCY_BY_ID } from '@maswahr/core';
import { BookingScreen } from '@/components/customer/BookingScreen';
import type { DateRange } from '@/components/customer/dates';

export default async function BookPage({
  params, searchParams,
}: { params: { id: string }; searchParams: { start?: string; end?: string; sh?: string; eh?: string } }) {
  const car = (await getCar(params.id).catch(() => null)) ?? CAR_BY_ID[params.id];
  if (!car) notFound();
  const agency = (await getAgencyById(car.agencyId).catch(() => null)) ?? AGENCY_BY_ID[car.agencyId];
  if (!agency) notFound();

  // dates are required to price a booking — send the user back to pick them
  if (!searchParams.start || !searchParams.end) redirect(`/app/car/${car.id}`);

  const dt: DateRange = {
    start: searchParams.start, end: searchParams.end,
    startH: Number(searchParams.sh ?? 10), endH: Number(searchParams.eh ?? 10),
  };
  return <BookingScreen car={car} agency={agency} dt={dt} />;
}
