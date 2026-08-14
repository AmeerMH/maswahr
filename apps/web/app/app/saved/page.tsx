/* ============================================================
   مشوار · Customer — Saved route (server component).
   Loads the full catalog; the client screen filters it by the
   localStorage favorites (saved cars are a per-device preference).
   ============================================================ */
import { listCars } from '@/lib/data';
import { CARS } from '@maswahr/core';
import { SavedScreen } from '@/components/customer/SavedScreen';

export default async function SavedPage() {
  const cars = await listCars().catch(() => CARS);
  return <SavedScreen cars={cars.length ? cars : CARS} />;
}
