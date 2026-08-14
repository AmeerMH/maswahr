/* ============================================================
   صفحتي العامة — (خادم)
   يقرأ المعرض وأبرز سياراته ويحسب سعر «من/يوم» لكلّ سيارة عبر lowestRate
   (من @maswahr/core)، ثمّ يمرّرها للمعاينة وأدوات المشاركة.
   ============================================================ */
import { ownerContext } from '../owner';
import { listCars } from '@/lib/data/cars';
import { lowestRate, type CategoryId } from '@maswahr/core';
import { PublicPage } from '@/components/owner/page/PublicPage';

export default async function OwnerPublicPage() {
  const { agency } = await ownerContext();
  const cars = await listCars({ agencyId: agency.id });

  // أبرز 6 سيارات للمعاينة، بسعر «من» (تقريب لليوم).
  const preview = cars.slice(0, 6).map((c) => {
    const low = lowestRate(c.rates);
    // إن كان السعر بالساعة، نقرّبه ليوم تقريبًا للعرض المختصر.
    const price = low ? (low.unit === 'perHour' ? low.price * 8 : low.price) : 0;
    return { name: c.name.ar, cat: c.category as CategoryId, price, rating: c.rating };
  });

  return <PublicPage agency={agency} cars={preview} />;
}
