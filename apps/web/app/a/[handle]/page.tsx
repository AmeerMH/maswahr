/* ============================================================
   /a/[handle] — صفحة المعرض العامة (link-in-bio).
   Server component: loads the agency by its public handle (404 if missing),
   its fleet, and its reviews, then hands everything to the interactive
   AgencyPage shell. Bilingual AR/EN + RTL, default Arabic.
   ============================================================ */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { L } from '@maswahr/core';
import { getAgencyByHandle } from '@/lib/data/agencies';
import { listCars } from '@/lib/data/cars';
import { listReviews } from '@/lib/data/reviews';
import AgencyPage from '@/components/agency/AgencyPage';

type Params = { params: { handle: string } };

/** Title/description from the agency name (Arabic-first, "· مشوار" suffix). */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const agency = await getAgencyByHandle(params.handle);
  if (!agency) return { title: 'مشوار · Mishwar' };
  const name = L(agency.name, 'ar');
  return {
    title: `${name} · مشوار`,
    description: L(agency.about, 'ar'),
    openGraph: { title: `${name} · مشوار`, description: L(agency.about, 'ar') },
  };
}

export default async function Page({ params }: Params) {
  const agency = await getAgencyByHandle(params.handle);
  if (!agency) notFound();

  // fleet + reviews for this agency, loaded server-side
  const [cars, reviews] = await Promise.all([
    listCars({ agencyId: agency.id }),
    listReviews(agency.id),
  ]);

  return <AgencyPage agency={agency} cars={cars} reviews={reviews} />;
}
