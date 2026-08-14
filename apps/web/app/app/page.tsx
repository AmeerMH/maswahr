/* ============================================================
   مشوار · Customer — Explore route (server component).
   Reads the fleet + agencies from the data layer, then hands them to the
   interactive client screen (search/filters/location all live there).
   Falls back to the core seed catalog if the DB hasn't been seeded.
   ============================================================ */
import { listCars, getAgencies } from '@/lib/data';
import { CARS, AGENCIES } from '@maswahr/core';
import { ExploreScreen } from '@/components/customer/ExploreScreen';

export default async function ExplorePage() {
  // server reads; gracefully fall back to the seed catalog on a fresh DB
  const [cars, agencies] = await Promise.all([
    listCars().catch(() => CARS),
    getAgencies().catch(() => AGENCIES),
  ]);
  return <ExploreScreen cars={cars.length ? cars : CARS} agencies={agencies.length ? agencies : AGENCIES} />;
}
