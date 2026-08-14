/* ============================================================
   مشوار · لوحة المعرض — الرئيسية (نظرة عامة)
   KPIs · إيرادات · جدول اليوم · أداء الأسطول · نشاط
   ============================================================ */

const DB_CUR = 'د.أ';

// ---------- KPI card ----------
function Kpi({ icon, tint, label, value, cur, delta, deltaDir, sub }) {
  const up = deltaDir === 'up';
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
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 12, fontWeight: 700, color: up ? 'var(--green)' : 'var(--red)', background: up ? 'var(--green-tint)' : 'var(--red-tint)', padding: '2px 7px', borderRadius: 999 }}>
            <Icon name={up ? 'arrow-up' : 'arrow-down'} size={12} sw={2.4} />{delta}
          </span>
        )}
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{sub}</span>
      </div>
    </div>
  );
}

// ---------- Revenue bar chart ----------
function RevenueChart() {
  const data = [
    { m: 'نوفمبر', v: 3120 }, { m: 'ديسمبر', v: 3680 }, { m: 'يناير', v: 2940 }, { m: 'فبراير', v: 3510 },
    { m: 'مارس', v: 4120 }, { m: 'أبريل', v: 4760 }, { m: 'مايو', v: 5240 }, { m: 'يونيو', v: 4180, partial: true },
  ];
  const max = Math.max(...data.map(d => d.v));
  const total = data.reduce((s, d) => s + d.v, 0);
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>الإيرادات الشهرية</h3>
          <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>آخر 8 أشهر · صافي بعد العمولة</div>
        </div>
        <div style={{ textAlign: 'start' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 22, fontWeight: 700 }}>{total.toLocaleString()}</span>
            <span style={{ fontSize: 12.5, color: 'var(--text-3)', fontWeight: 600 }}>{DB_CUR}</span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>الإجمالي</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 168, padding: '0 2px' }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: d.partial ? 'var(--text-3)' : 'var(--text-2)' }}>{(d.v / 1000).toFixed(1)}k</span>
            <div title={`${d.v} ${DB_CUR}`} style={{
              width: '100%', maxWidth: 38, height: `${(d.v / max) * 100}%`, borderRadius: '7px 7px 3px 3px',
              background: d.partial ? 'repeating-linear-gradient(45deg,var(--primary-tint),var(--primary-tint) 5px,#DCE7FB 5px,#DCE7FB 10px)' : 'linear-gradient(180deg,#3D6FE6,#2457D6)',
              border: d.partial ? '1px dashed var(--primary)' : 'none', transition: 'height .4s ease',
            }} />
            <span style={{ fontSize: 10.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{d.m.slice(0, 4)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Fleet utilization donut ----------
function FleetDonut() {
  const parts = [
    { l: 'مؤجّرة', v: 5, c: '#2457D6' },
    { l: 'متاحة', v: 9, c: '#16A34A' },
    { l: 'صيانة', v: 2, c: '#D97706' },
  ];
  const total = parts.reduce((s, p) => s + p.v, 0);
  let acc = 0;
  const segs = parts.map(p => { const start = acc / total * 360; acc += p.v; const end = acc / total * 360; return `${p.c} ${start}deg ${end}deg`; }).join(',');
  const util = Math.round(parts[0].v / total * 100);
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 4px' }}>أداء الأسطول</h3>
      <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 16 }}>توزيع حالة السيارات الآن</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ position: 'relative', width: 116, height: 116, flexShrink: 0 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 999, background: `conic-gradient(${segs})` }} />
          <div style={{ position: 'absolute', inset: 14, borderRadius: 999, background: 'var(--surface)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 23, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>{util}%</span>
            <span style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 2 }}>إشغال</span>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 11 }}>
          {parts.map(p => (
            <div key={p.l} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{ width: 9, height: 9, borderRadius: 3, background: p.c }} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>{p.l}</span>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{p.v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ flex: 1, fontSize: 13, color: 'var(--text-3)' }}>إجمالي الأسطول</span>
            <span style={{ fontSize: 13.5, fontWeight: 700 }}>{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Today schedule ----------
const DB_PICKUPS = [
  { name: 'سلمى حدّاد', car: 'هيونداي أكسنت', plate: '42-31875', time: '9:00 ص', receive: 'branch', no: 'B-1183' },
  { name: 'وسيم خوري', car: 'هيونداي توسان', plate: '22-90561', time: '12:00 م', receive: 'branch', no: 'B-1184' },
  { name: 'عُمر دعيبس', car: 'هيونداي ستاريا', plate: '38-50122', time: '2:30 م', receive: 'delivery', no: 'B-1178' },
];
const DB_RETURNS = [
  { name: 'رامي درويش', car: 'هيونداي أكسنت', plate: '42-31875', time: '9:00 ص', late: false, no: 'B-1180' },
  { name: 'ليث ناصر', car: 'كيا بيكانتو', plate: '35-11920', time: '6:00 م', late: true, no: 'B-1176' },
];

function ScheduleCol({ title, icon, tint, items, kind }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={16} color={tint} /></div>
        <h3 style={{ fontSize: 14.5, fontWeight: 700, margin: 0, flex: 1 }}>{title}</h3>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-3)', background: 'var(--bg)', padding: '2px 9px', borderRadius: 999 }}>{items.length}</span>
      </div>
      {items.length ? items.map((it, i) => (
        <div key={i} className="row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderTop: i ? '1px solid var(--border)' : 'none' }}>
          <div style={{ width: 44, textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: it.late ? 'var(--red)' : 'var(--text)' }}>{it.time.split(' ')[0]}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{it.time.split(' ')[1]}</div>
          </div>
          <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--border)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{it.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.car} · {it.plate}</div>
          </div>
          {kind === 'pickup'
            ? <span style={{ fontSize: 11, fontWeight: 600, color: it.receive === 'delivery' ? 'var(--primary)' : 'var(--text-2)', background: it.receive === 'delivery' ? 'var(--primary-tint)' : 'var(--bg)', padding: '4px 9px', borderRadius: 7, display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><Icon name={it.receive === 'delivery' ? 'navigation' : 'store'} size={12} />{it.receive === 'delivery' ? 'توصيل' : 'من المعرض'}</span>
            : it.late
              ? <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--red)', background: 'var(--red-tint)', padding: '4px 9px', borderRadius: 7, whiteSpace: 'nowrap' }}>متأخّر</span>
              : <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', background: 'var(--bg)', padding: '4px 9px', borderRadius: 7, whiteSpace: 'nowrap' }}>في الموعد</span>}
        </div>
      )) : (
        <div style={{ padding: '32px 18px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>لا شيء اليوم</div>
      )}
    </div>
  );
}

// ---------- Top cars ----------
const DB_TOP = [
  { make: 'تويوتا كورولا', cat: 'family', trips: 18, rev: 540, util: 86 },
  { make: 'هيونداي أكسنت', cat: 'economy', trips: 24, rev: 528, util: 81 },
  { make: 'تسلا موديل 3', cat: 'ev', trips: 7, rev: 770, util: 64 },
  { make: 'كيا سبورتاج', cat: 'suv', trips: 11, rev: 495, util: 58 },
];

function TopCars() {
  const max = Math.max(...DB_TOP.map(c => c.rev));
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>الأكثر ربحًا هذا الشهر</h3>
        <Icon name="trending-up" size={18} color="var(--green)" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {DB_TOP.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CarThumb car={{ cat: c.cat }} size={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{c.make}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{c.rev} <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{DB_CUR}</span></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <div style={{ flex: 1, height: 6, borderRadius: 999, background: 'var(--bg)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${c.rev / max * 100}%`, borderRadius: 999, background: 'linear-gradient(90deg,#3D6FE6,#2457D6)' }} />
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{c.trips} رحلة</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Activity feed ----------
const DB_ACTIVITY = [
  { icon: 'inbox', tint: '#D97706', text: 'طلب جديد من سلمى حدّاد على هيونداي أكسنت', when: 'قبل 12 دقيقة' },
  { icon: 'check-circle', tint: '#16A34A', text: 'قبلت طلب أحمد الزعبي · تسلا موديل 3', when: 'قبل ساعة' },
  { icon: 'star', tint: '#2457D6', text: 'تقييم جديد 5 نجوم من نور القاسم', when: 'قبل 3 ساعات' },
  { icon: 'key', tint: '#7C3AED', text: 'تم تسليم كيا سبورتاج لخالد العمري', when: 'أمس · 8:10 ص' },
  { icon: 'wrench', tint: '#B45309', text: 'مرسيدس E200 دخلت الصيانة الدورية', when: 'أمس · 9:30 ص' },
];

function ActivityFeed() {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px' }}>أحدث النشاط</h3>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {DB_ACTIVITY.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < DB_ACTIVITY.length - 1 ? 16 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: a.tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={a.icon} size={15} color={a.tint} /></div>
              {i < DB_ACTIVITY.length - 1 && <div style={{ flex: 1, width: 1.5, background: 'var(--border)', marginTop: 4 }} />}
            </div>
            <div style={{ paddingTop: 2 }}>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{a.text}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{a.when}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// Page
// ============================================================
function DashboardPage({ setPage }) {
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* greeting + quick action */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>أهلًا، معرض النخبة 👋</div>
          <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2 }}>الأحد · 7 يونيو 2026 — عندك 3 طلبات بانتظار ردّك</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="secondary" icon="bar-chart" size="sm">تقرير الشهر</Button>
          <Button icon="inbox" size="sm" onClick={() => setPage && setPage('requests')}>مراجعة الطلبات</Button>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="wallet" tint="#2457D6" label="إيرادات يونيو" value="4,180" cur={DB_CUR} delta="12%" deltaDir="up" sub="عن مايو" />
        <Kpi icon="key" tint="#7C3AED" label="حجوزات نشطة" value="5" delta="2" deltaDir="up" sub="هذا الأسبوع" />
        <Kpi icon="trending-up" tint="#16A34A" label="نسبة الإشغال" value="31%" delta="4%" deltaDir="up" sub="متوسط الأسطول" />
        <Kpi icon="star" tint="#D97706" label="متوسط التقييم" value="4.9" sub="من 212 تقييم" />
      </div>

      {/* revenue + donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        <RevenueChart />
        <FleetDonut />
      </div>

      {/* today schedule */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0 12px' }}>
          <Icon name="calendar" size={18} color="var(--text-2)" />
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>جدول اليوم</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <ScheduleCol title="تسليمات اليوم" icon="corner-down" tint="#2457D6" items={DB_PICKUPS} kind="pickup" />
          <ScheduleCol title="استلامات اليوم" icon="key" tint="#16A34A" items={DB_RETURNS} kind="return" />
        </div>
      </div>

      {/* top cars + activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <TopCars />
        <ActivityFeed />
      </div>
    </div>
  );
}

Object.assign(window, { DashboardPage });
