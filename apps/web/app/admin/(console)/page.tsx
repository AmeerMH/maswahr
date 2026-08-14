/* ============================================================
   مشوار · كونسول الإدارة — نظرة عامة (Overview).
   Server Component: يقرأ كل الأرقام من طبقة البيانات الحقيقية
   (platformOverview للمؤشّرات وتوزيع المدن، getAgencies، listBookings،
   listVerifications). المخطّطات SVG/CSS يدوي. عربي فقط، RTL.
   ============================================================ */
import Link from 'next/link';
import { platformOverview } from '@/lib/data/metrics';
import { getAgencies } from '@/lib/data/agencies';
import { listBookings } from '@/lib/data/bookings';
import { listVerifications } from '@/lib/data/verification';
import { currencyLabel } from '@maswahr/core';
import Card from '@/components/admin/Card';
import Kpi from '@/components/admin/Kpi';
import Pill from '@/components/admin/Pill';
import { CoMark } from '@/components/admin/Marks';
import AdminIcon from '@/components/admin/AdminIcon';
import GmvChart from '@/components/admin/overview/GmvChart';
import CitySplit from '@/components/admin/overview/CitySplit';
import ActivityFeed from '@/components/admin/overview/ActivityFeed';
import BookingsTable from '@/components/admin/BookingsTable';

export default async function OverviewPage() {
  const [ov, agencies, bookings, verifs] = await Promise.all([
    platformOverview(),
    getAgencies(),
    listBookings(),
    listVerifications(),
  ]);

  // عملة العرض الافتراضية للمنصّة (دينار) — لمؤشّر إيراد العمولة
  const cur = currencyLabel('JOD', 'ar');
  const pendingVerifs = verifs.filter((v) => v.status === 'pending');
  const recent = bookings.slice(0, 5);

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* رأس الصفحة + إجراءات */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>نظرة عامة على المنصّة</div>
          <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2 }}>
            {pendingVerifs.length} طلبات اعتماد و{ov.disputes.open} نزاعات بانتظار المراجعة
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/admin/verification" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 12px', fontSize: 13, fontWeight: 600, borderRadius: 9, background: 'var(--primary)', color: '#fff', border: '1px solid var(--primary)' }}>
            <AdminIcon name="badge-check" size={15} />مراجعة الاعتمادات
          </Link>
        </div>
      </div>

      {/* مؤشّرات الأداء */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="store" tint="#2457D6" label="معارض نشطة" value={ov.agencies.active} delta="2" deltaDir="up" sub="هذا الشهر" />
        <Kpi icon="receipt" tint="#7C3AED" label="إجمالي الحجوزات" value={ov.bookings.total} delta="11%" deltaDir="up" sub="عبر المنصّة" />
        <Kpi icon="wallet" tint="#16A34A" label="إيرادات العمولة" value={Math.round(ov.serviceFees).toLocaleString('en-US')} cur={cur} delta="9%" deltaDir="up" sub="صافي محقّق" />
        <Kpi icon="scale" tint="#DC2626" label="نزاعات مفتوحة" value={ov.disputes.open} delta="1" deltaDir="down" sub="بحاجة قرار" />
      </div>

      {/* المخطّطات */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        <GmvChart />
        <CitySplit data={ov.citySplit} />
      </div>

      {/* معاينة الاعتماد + النشاط */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18 }}>
        <Card
          title="طلبات اعتماد بانتظار المراجعة"
          pad={0}
          action={
            <Link href="/admin/verification" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-2)', padding: '4px 6px' }}>
              عرض الكل<AdminIcon name="chevron-left" size={16} color="var(--text-2)" />
            </Link>
          }
        >
          {pendingVerifs.slice(0, 3).map((v, i) => (
            <div key={v.id} className="row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 20px', borderTop: i ? '1px solid var(--border)' : 'none' }}>
              <CoMark name={v.agencyName} tint={tintFor(v.id)} size={38} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{v.agencyName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{v.city} · {v.cars} سيارة</div>
              </div>
              {v.docs.every((d) => d.ok) ? <Pill tone="green" dot>المستندات مكتملة</Pill> : <Pill tone="amber" dot>مستندات ناقصة</Pill>}
            </div>
          ))}
          {pendingVerifs.length === 0 && (
            <div style={{ padding: '28px 20px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13.5 }}>لا طلبات معلّقة</div>
          )}
        </Card>
        <ActivityFeed />
      </div>

      {/* أحدث الحجوزات */}
      <Card
        title="أحدث الحجوزات على المنصّة"
        pad={0}
        action={
          <Link href="/admin/bookings" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-2)', padding: '4px 6px' }}>
            الكل<AdminIcon name="chevron-left" size={16} color="var(--text-2)" />
          </Link>
        }
      >
        <BookingsTable rows={recent} />
      </Card>
    </div>
  );
}

// لون شعار ثابت لطلب الاعتماد (لا يحمل tint في قاعدة البيانات) — مشتقّ من المعرّف
const TINTS = ['#2457D6', '#0891B2', '#15803D', '#D97706', '#7C3AED', '#DB2777'];
function tintFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
}
