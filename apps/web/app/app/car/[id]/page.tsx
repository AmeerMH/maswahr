/* ============================================================
   مشوار · Customer — car detail route (server component).
   Resolves the car, its agency and the car's reviews (localized seed copy)
   then renders the interactive detail/date screen.
   ============================================================ */
import { notFound } from 'next/navigation';
import { getCar, getAgencyById } from '@/lib/data';
import { CAR_BY_ID, AGENCY_BY_ID, reviewsByCar } from '@maswahr/core';
import { CarScreen } from '@/components/customer/CarScreen';

export default async function CarPage({ params }: { params: { id: string } }) {
  const car = (await getCar(params.id).catch(() => null)) ?? CAR_BY_ID[params.id];
  if (!car) notFound();

  const agency = (await getAgencyById(car.agencyId).catch(() => null)) ?? AGENCY_BY_ID[car.agencyId];
  if (!agency) notFound();

  const reviews = reviewsByCar(car.id);
  return <CarScreen car={car} agency={agency} reviews={reviews} />;
}
