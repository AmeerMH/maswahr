/* ============================================================
   مشوار · كونسول الإدارة — Kpi (بطاقة مؤشّر أداء).
   منقولة من admin/ui.jsx. أيقونة ملوّنة + قيمة كبيرة + دلتا اختياري.
   ============================================================ */
import AdminIcon from './AdminIcon';

export type KpiProps = {
  icon: string;
  tint: string;            // hex — يُستخدم بشفافية للخلفية ولون الأيقونة
  label: string;
  value: string | number;
  cur?: string;            // وحدة عملة اختيارية
  delta?: string;          // قيمة التغيّر (نص)
  deltaDir?: 'up' | 'down';
  sub?: string;            // وصف صغير أسفل القيمة
};

export default function Kpi({ icon, tint, label, value, cur, delta, deltaDir, sub }: KpiProps) {
  const up = deltaDir === 'up';
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AdminIcon name={icon} size={18} color={tint} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ fontSize: 27, fontWeight: 700, letterSpacing: '-0.01em' }}>{value}</span>
        {cur && <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 600 }}>{cur}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 9 }}>
        {delta != null && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 12, fontWeight: 700, color: up ? 'var(--green)' : 'var(--red)', background: up ? 'var(--green-tint)' : 'var(--red-tint)', padding: '2px 7px', borderRadius: 999 }}>
            <AdminIcon name={up ? 'arrow-up' : 'arrow-down'} size={12} sw={2.4} />{delta}
          </span>
        )}
        {sub && <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{sub}</span>}
      </div>
    </div>
  );
}
