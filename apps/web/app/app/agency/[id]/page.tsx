/* ============================================================
   مشوار · Customer — agency page route (server component).
   Resolves the agency + its fleet from the data layer; reviews come from
   the core seed catalog (localized copy) for the public-facing display.
   ============================================================ */
import { notFound } from 'next/navigation';
import { getAgencyById, listCars } from '@/lib/data';
import { AGENCY_BY_ID, carsByAgency, REVIEWS } from '@maswahr/core';
import { AgencyScreen } from '@/components/customer/AgencyScreen';

export default async function AgencyPage({ params }: { params: { id: string } }) {
  const agency = (await getAgencyById(params.id).catch(() => null)) ?? AGENCY_BY_ID[params.id];
  if (!agency) notFound();

  const fleet = await listCars({ agencyId: agency.id }).catch(() => carsByAgency(agency.id));
  const fleetCars = fleet.length ? fleet : carsByAgency(agency.id);

  // localized reviews for any of this agency's cars (display copy)
  const fleetIds = new Set(fleetCars.map((c) => c.id));
  const reviews = REVIEWS.filter((r) => fleetIds.has(r.carId)).slice(0, 3);

  return <AgencyScreen agency={agency} fleet={fleetCars} reviews={reviews} />;
}
