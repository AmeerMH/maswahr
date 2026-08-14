/* ============================================================
   التقييمات — (خادم)
   يقرأ تقييمات المعرض وخريطة معرّف-السيارة→الاسم لعرض اسم السيارة على كل
   تقييم، ثمّ يمرّرها للقائمة التفاعليّة (ردّ المعرض عبر Server Action).
   ============================================================ */
import { ownerContext } from '../owner';
import { listReviews } from '@/lib/data/reviews';
import { listCars } from '@/lib/data/cars';
import { Reviews } from '@/components/owner/reviews/Reviews';

export default async function ReviewsPage() {
  const { agency } = await ownerContext();
  const [reviews, cars] = await Promise.all([
    listReviews(agency.id),
    listCars({ agencyId: agency.id }),
  ]);
  const carNames = Object.fromEntries(cars.map((c) => [c.id, c.name.ar]));

  return <Reviews reviews={reviews} carNames={carNames} agencyName={agency.name.ar} handle={agency.handle} />;
}
