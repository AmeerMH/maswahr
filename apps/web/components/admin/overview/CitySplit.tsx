/* ============================================================
   مشوار · كونسول الإدارة — توزيع الحجوزات حسب المدينة (donut).
   منقول من admin/pages1.jsx. القيم حقيقية: تأتي من platformOverview().
   citySplit (عدد الحجوزات لكل مدينة معرض)، وتُحوَّل هنا إلى نسب مئوية
   وإلى conic-gradient. ألوان ثابتة لكل مدينة معروفة.
   ============================================================ */
import Card from '../Card';

// لوحة ألوان المدن (تطابق التصميم) مع لون احتياطي
const CITY_COLOR: Record<string, string> = {
  'عمّان': '#2457D6', 'رام الله': '#15803D', 'نابلس': '#D97706', 'إربد': '#0E9F9F',
  'الزرقاء': '#DB2777', 'العقبة': '#0891B2', 'بيت لحم': '#7C3AED', 'الخليل': '#B45309',
};
const FALLBACK = '#9098A6';

export default function CitySplit({ data }: { data: { city: string; count: number }[] }) {
  const total = data.reduce((s, p) => s + p.count, 0) || 1;
  // النسبة المئوية لكل مدينة (مدوّرة)
  const rows = data.map((p) => ({ l: p.city, v: Math.round((p.count / total) * 100), c: CITY_COLOR[p.city] ?? FALLBACK }));

  // بناء قطاعات conic-gradient
  let acc = 0;
  const segs = rows
    .map((p) => {
      const a = (acc / 100) * 360;
      acc += p.v;
      return `${p.c} ${a}deg ${(acc / 100) * 360}deg`;
    })
    .join(',');

  return (
    <Card title="توزيع الحجوزات حسب المدينة">
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ position: 'relative', width: 116, height: 116, flexShrink: 0 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 999, background: `conic-gradient(${segs})` }} />
          <div style={{ position: 'absolute', inset: 16, borderRadius: 999, background: 'var(--surface)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 20, fontWeight: 800 }}>100%</span>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {rows.map((p) => (
            <div key={p.l} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{ width: 9, height: 9, borderRadius: 3, background: p.c }} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>{p.l}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{p.v}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
