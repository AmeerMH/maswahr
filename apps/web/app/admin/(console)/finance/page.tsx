/* ============================================================
   مشوار · كونسول الإدارة — المالية والعمولات.
   Server Component: مؤشّرات من platformOverview()، وأعلى المعارض من
   getAgencies() (العمولة = gmv × SERVICE_FEE_RATE من النواة). إعدادات
   العمولة نموذج تفاعلي. جدول التحويلات مؤشّر عرضي (لا جدول payouts في
   المخطّط). عربي فقط، RTL.
   ============================================================ */
import { getAgencies } from '@/lib/data/agencies';
import { platformOverview } from '@/lib/data/metrics';
import { L, currencyLabel, SERVICE_FEE_RATE } from '@maswahr/core';
import Card from '@/components/admin/Card';
import Kpi from '@/components/admin/Kpi';
import Pill from '@/components/admin/Pill';
import AdminIcon from '@/components/admin/AdminIcon';
import { CoMark } from '@/components/admin/Marks';
import CommissionSettings from '@/components/admin/finance/CommissionSettings';

// تحويلات عمولات عرضية (لا يوجد جدول payouts في المخطّط الحالي)
const PAYOUTS = [
  { d: '1 يونيو 2026', n: 6, a: 1240 },
  { d: '25 مايو 2026', n: 6, a: 1180 },
  { d: '18 مايو 2026', n: 5, a: 1090 },
  { d: '11 مايو 2026', n: 5, a: 980 },
];

export default async function FinancePage() {
  const [agencies, ov] = await Promise.all([getAgencies(), platformOverview()]);
  const cur = currencyLabel('JOD', 'ar');

  const top = [...agencies].sort((a, b) => b.gmv - a.gmv).slice(0, 5);
  const maxG = top[0]?.gmv || 1;
  const commissionPct = (SERVICE_FEE_RATE * 100).toFixed(1) + '%';

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* المؤشّرات */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="wallet" tint="#16A34A" label="إيرادات العمولة" value={Math.round(ov.serviceFees).toLocaleString('en-US')} cur={cur} delta="9%" deltaDir="up" sub="صافي محقّق" />
        <Kpi icon="receipt" tint="#2457D6" label="GMV تراكمي" value={(ov.gmv / 1000).toFixed(1) + 'k'} cur={cur} delta="11%" deltaDir="up" sub="حجم الحجوزات" />
        <Kpi icon="percent" tint="#7C3AED" label="متوسط العمولة" value={commissionPct} sub="على كل حجز" />
        <Kpi icon="banknote" tint="#D97706" label="تحويلات مستحقّة" value="1,840" cur={cur} sub="الدفعة القادمة 15 يونيو" />
      </div>

      {/* أعلى المعارض + إعدادات العمولة */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
        <Card title="أعلى المعارض من حيث الإيرادات" desc="مساهمة كل معرض في GMV المنصّة">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            {top.map((a) => {
              const name = L(a.name, 'ar');
              return (
                <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CoMark name={name} tint={a.tint} size={36} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 600 }}>{name}</span>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{(a.gmv / 1000).toFixed(1)}k <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{cur}</span></span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                      <div style={{ flex: 1, height: 6, borderRadius: 999, background: 'var(--bg)', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${(a.gmv / maxG) * 100}%`, borderRadius: 999, background: `linear-gradient(90deg,${a.tint}cc,${a.tint})` }} />
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--green)', fontWeight: 700, whiteSpace: 'nowrap' }}>عمولة {Math.round(a.gmv * SERVICE_FEE_RATE)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <CommissionSettings />
      </div>

      {/* آخر التحويلات */}
      <Card title="آخر تحويلات العمولات" pad={0}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg)' }}>
              {['التاريخ', 'عدد المعارض', 'إجمالي التحويل', 'الحالة', ''].map((h, i) => (
                <th key={i} style={{ textAlign: 'start', padding: '11px 20px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PAYOUTS.map((p, i) => (
              <tr key={i} className="row" style={{ borderTop: '1px solid var(--border)' }}>
                <td style={{ padding: '12px 20px', fontSize: 13.5, fontWeight: 600 }}>{p.d}</td>
                <td style={{ padding: '12px 20px', fontSize: 13.5, color: 'var(--text-2)' }}>{p.n} معارض</td>
                <td style={{ padding: '12px 20px', fontSize: 14, fontWeight: 700 }}>{p.a} <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{cur}</span></td>
                <td style={{ padding: '12px 20px' }}><Pill tone="green" icon="check">مكتمل</Pill></td>
                <td style={{ padding: '12px 20px', textAlign: 'end' }}><button className="ic-btn"><AdminIcon name="download" size={15} color="var(--text-2)" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
