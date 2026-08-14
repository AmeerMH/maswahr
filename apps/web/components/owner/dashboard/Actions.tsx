'use client';
/* ============================================================
   لوحة التحكم — أزرار الإجراء السريع في الترويسة الترحيبيّة.
   «مراجعة الطلبات» ينقل لصفحة الطلبات؛ «تقرير الشهر» إجراء تجريبي.
   ============================================================ */
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export function DashboardActions() {
  const router = useRouter();
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <Button variant="secondary" icon="bar-chart" size="sm">تقرير الشهر</Button>
      <Button icon="inbox" size="sm" onClick={() => router.push('/owner/requests')}>مراجعة الطلبات</Button>
    </div>
  );
}
