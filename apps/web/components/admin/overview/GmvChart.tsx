/* ============================================================
   مشوار · كونسول الإدارة — مخطّط GMV (آخر 8 أشهر) — SVG/CSS يدوي.
   منقول من admin/pages1.jsx. السلسلة الشهرية مؤشّر اتجاه عرضيّ (ليست
   كيانات في قاعدة البيانات؛ metrics لا تُصدِر GMV شهري للمنصّة)، لذا
   تبقى ثابتة هنا كبيانات مخطّط. آخر شهر "جزئي" يُرسم متقطّعًا.
   ============================================================ */
import Card from '../Card';

// قيم بآلاف الدنانير — مؤشّر اتجاه عرضي للمخطّط
const SERIES = [
  { m: 'نوفمبر', v: 38 }, { m: 'ديسمبر', v: 44 }, { m: 'يناير', v: 41 }, { m: 'فبراير', v: 52 },
  { m: 'مارس', v: 61 }, { m: 'أبريل', v: 73 }, { m: 'مايو', v: 88 }, { m: 'يونيو', v: 64, partial: true },
];

export default function GmvChart() {
  const max = Math.max(...SERIES.map((d) => d.v));
  return (
    <Card title="إجمالي قيمة الحجوزات (GMV)" desc="آخر 8 أشهر · بآلاف الدنانير">
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 176 }}>
        {SERIES.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: d.partial ? 'var(--text-3)' : 'var(--text-2)' }}>{d.v}k</span>
            <div style={{
              width: '100%', maxWidth: 40, height: `${(d.v / max) * 100}%`, borderRadius: '7px 7px 3px 3px',
              background: d.partial ? 'repeating-linear-gradient(45deg,var(--primary-tint),var(--primary-tint) 5px,#DCE7FB 5px,#DCE7FB 10px)' : 'linear-gradient(180deg,#3D6FE6,#2457D6)',
              border: d.partial ? '1px dashed var(--primary)' : 'none',
            }} />
            <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{d.m.slice(0, 4)}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
