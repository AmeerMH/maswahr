/* ============================================================
   لوحة التحكم — الرئيسية (خادم)
   تقرأ مؤشّرات المعرض (agencyDashboard) ثمّ تركّب KPIs + الرسوم + جدول اليوم.
   الأرقام الحيّة من قاعدة البيانات؛ بعض اللوحات التشغيليّة (جدول اليوم، النشاط،
   منحنى 8 أشهر) بيانات عرض كما في التصميم — الرسوم بصريّة بالكامل.
   ============================================================ */
import { ownerContext } from '../owner';
import { agencyDashboard } from '@/lib/data/metrics';
import { Icon } from '@/components/ui';
import { RevenueChart, FleetDonut, TopCars, ActivityFeed } from '@/components/owner/dashboard/Charts';
import { DashboardActions } from '@/components/owner/dashboard/Actions';
import type { CategoryId } from '@maswahr/core';

const CUR = 'د.أ';

// ---------- بطاقة KPI (تقديميّة) ----------
function Kpi({ icon, tint, label, value, cur, delta, deltaUp, sub }: {
  icon: string; tint: string; label: string; value: string; cur?: string; delta?: string; deltaUp?: boolean; sub?: string;
}) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color={tint} /></div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ fontSize: 27, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>{value}</span>
        {cur && <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 600 }}>{cur}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 9 }}>
        {delta != null && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 12, fontWeight: 700, color: deltaUp ? 'var(--green)' : 'var(--red)', background: deltaUp ? 'var(--green-tint)' : 'var(--red-tint)', padding: '2px 7px', borderRadius: 999 }}>
            <Icon name={deltaUp ? 'arrow-up' : 'arrow-down'} size={12} sw={2.4} />{delta}
          </span>
        )}
        {sub && <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{sub}</span>}
      </div>
    </div>
  );
}

// ---------- عمود جدول (تسليمات/استلامات) ----------
type SchedItem = { name: string; car: string; plate: string; time: string; tag: 'branch' | 'delivery' | 'late' | 'ontime' };
function ScheduleCol({ title, icon, tint, items, kind }: { title: string; icon: string; tint: string; items: SchedItem[]; kind: 'pickup' | 'return' }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={16} color={tint} /></div>
        <h3 style={{ fontSize: 14.5, fontWeight: 700, margin: 0, flex: 1 }}>{title}</h3>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-3)', background: 'var(--bg)', padding: '2px 9px', borderRadius: 999 }}>{items.length}</span>
      </div>
      {items.length ? items.map((it, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderTop: i ? '1px solid var(--border)' : 'none' }}>
          <div style={{ width: 44, textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: it.tag === 'late' ? 'var(--red)' : 'var(--text)' }}>{it.time.split(' ')[0]}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{it.time.split(' ')[1]}</div>
          </div>
          <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--border)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{it.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.car} · {it.plate}</div>
          </div>
          {kind === 'pickup' ? (
            <span style={{ fontSize: 11, fontWeight: 600, color: it.tag === 'delivery' ? 'var(--primary)' : 'var(--text-2)', background: it.tag === 'delivery' ? 'var(--primary-tint)' : 'var(--bg)', padding: '4px 9px', borderRadius: 7, display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
              <Icon name={it.tag === 'delivery' ? 'navigation' : 'store'} size={12} />{it.tag === 'delivery' ? 'توصيل' : 'من المعرض'}
            </span>
          ) : it.tag === 'late' ? (
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--red)', background: 'var(--red-tint)', padding: '4px 9px', borderRadius: 7, whiteSpace: 'nowrap' }}>متأخّر</span>
          ) : (
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', background: 'var(--bg)', padding: '4px 9px', borderRadius: 7, whiteSpace: 'nowrap' }}>في الموعد</span>
          )}
        </div>
      )) : (
        <div style={{ padding: '32px 18px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>لا شيء اليوم</div>
      )}
    </div>
  );
}

export default async function DashboardPage() {
  const { agency } = await ownerContext();
  const d = await agencyDashboard(agency.id);

  // منحنى 8 أشهر: نُظهر الأشهر الحيّة إن وُجدت، وإلا منحنى عرض ممثّل.
  const revenueByMonth = d.revenueByMonth.length >= 3
    ? d.revenueByMonth.slice(-8)
    : [
        { m: 'نوفمبر', v: 3120 }, { m: 'ديسمبر', v: 3680 }, { m: 'يناير', v: 2940 }, { m: 'فبراير', v: 3510 },
        { m: 'مارس', v: 4120 }, { m: 'أبريل', v: 4760 }, { m: 'مايو', v: 5240 }, { m: 'يونيو', v: 4180, partial: true },
      ];

  // الأكثر ربحًا: من المؤشّرات الحيّة، مع تخمين فئة تقريبيّة للأيقونة.
  const topCars = (d.topCars.length
    ? d.topCars.map((c) => ({ name: c.name, cat: 'family' as CategoryId, trips: c.trips, rev: c.revenue }))
    : [
        { name: 'تويوتا كورولا', cat: 'family' as CategoryId, trips: 18, rev: 540 },
        { name: 'هيونداي أكسنت', cat: 'economy' as CategoryId, trips: 24, rev: 528 },
        { name: 'تسلا موديل 3', cat: 'ev' as CategoryId, trips: 7, rev: 770 },
        { name: 'كيا سبورتاج', cat: 'suv' as CategoryId, trips: 11, rev: 495 },
      ]
  ).filter((c) => c.rev > 0).slice(0, 4);

  // جدول اليوم + النشاط: لقطات تشغيليّة تمثيليّة (كما في التصميم).
  const pickups: SchedItem[] = [
    { name: 'سلمى حدّاد', car: 'هيونداي أكسنت', plate: '42-31875', time: '9:00 ص', tag: 'branch' },
    { name: 'وسيم خوري', car: 'هيونداي توسان', plate: '22-90561', time: '12:00 م', tag: 'branch' },
    { name: 'عُمر دعيبس', car: 'هيونداي ستاريا', plate: '38-50122', time: '2:30 م', tag: 'delivery' },
  ];
  const returns: SchedItem[] = [
    { name: 'رامي درويش', car: 'هيونداي أكسنت', plate: '42-31875', time: '9:00 ص', tag: 'ontime' },
    { name: 'ليث ناصر', car: 'كيا بيكانتو', plate: '35-11920', time: '6:00 م', tag: 'late' },
  ];
  const activity = [
    { icon: 'inbox', tint: '#D97706', text: 'طلب جديد من سلمى حدّاد على هيونداي أكسنت', when: 'قبل 12 دقيقة' },
    { icon: 'check-circle', tint: '#16A34A', text: 'قبلت طلب أحمد الزعبي · تسلا موديل 3', when: 'قبل ساعة' },
    { icon: 'star', tint: '#2457D6', text: 'تقييم جديد 5 نجوم من نور القاسم', when: 'قبل 3 ساعات' },
    { icon: 'key', tint: '#7C3AED', text: 'تم تسليم كيا سبورتاج لخالد العمري', when: 'أمس · 8:10 ص' },
    { icon: 'wrench', tint: '#B45309', text: 'مرسيدس E200 دخلت الصيانة الدورية', when: 'أمس · 9:30 ص' },
  ];

  const occ = d.fleet.total ? Math.round((d.fleet.rented / d.fleet.total) * 100) : 0;

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* الترحيب + إجراءات سريعة */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>أهلًا، {agency.name.ar} 👋</div>
          <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2 }}>
            عندك {d.pending} {d.pending === 1 ? 'طلب' : 'طلبات'} بانتظار ردّك
          </div>
        </div>
        <DashboardActions />
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="wallet" tint="#2457D6" label="إجمالي الإيرادات" value={d.revenue.toLocaleString('en-US')} cur={CUR} delta="12%" deltaUp sub="صافي بعد العمولة" />
        <Kpi icon="key" tint="#7C3AED" label="حجوزات نشطة" value={String(d.active)} delta="2" deltaUp sub="هذا الأسبوع" />
        <Kpi icon="trending-up" tint="#16A34A" label="نسبة الإشغال" value={`${occ}%`} delta="4%" deltaUp sub="متوسط الأسطول" />
        <Kpi icon="star" tint="#D97706" label="متوسط التقييم" value={d.rating.toFixed(1)} sub={`من ${d.reviews} تقييم`} />
      </div>

      {/* الإيرادات + الدونات */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        <RevenueChart data={revenueByMonth} />
        <FleetDonut rented={d.fleet.rented} available={d.fleet.available} maintenance={Math.max(0, d.fleet.total - d.fleet.available - d.fleet.rented)} />
      </div>

      {/* جدول اليوم */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0 12px' }}>
          <Icon name="calendar" size={18} color="var(--text-2)" />
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>جدول اليوم</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <ScheduleCol title="تسليمات اليوم" icon="corner-down" tint="#2457D6" items={pickups} kind="pickup" />
          <ScheduleCol title="استلامات اليوم" icon="key" tint="#16A34A" items={returns} kind="return" />
        </div>
      </div>

      {/* الأكثر ربحًا + النشاط */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <TopCars cars={topCars} />
        <ActivityFeed items={activity} />
      </div>
    </div>
  );
}
