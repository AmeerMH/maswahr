'use client';
/* ============================================================
   السيارات — محرّر التسعير المرن + معاينة الحساب الحيّة
   نفعّل وحدات (ساعة/باقات/يومي/أسبوعي/شهري) ونعاين حساب أرخص تركيبة عبر
   computePrice من @maswahr/core لمدد عيّنة (4س، 12س، يوم، 3 أيام، أسبوع، شهر).
   ============================================================ */
import { computePrice, type Rates } from '@maswahr/core';
import { Icon, inputBase } from '@/components/ui';
import { Toggle } from '../atoms';
import { breakdownText } from '../lib';

const CUR = 'د.أ';

// مدد العيّنة للمعاينة
const PRESETS = [
  { l: '4 ساعات', h: 4 }, { l: '12 ساعة', h: 12 }, { l: 'يوم', h: 24 },
  { l: '3 أيام', h: 72 }, { l: 'أسبوع', h: 168 }, { l: 'شهر', h: 720 },
];

// ---------- صفّ وحدة سعر (مفتاح + سعر) ----------
function RateRow({ on, label, price, suffix, onToggle, onPrice }: {
  on: boolean; label: string; price: number | string; suffix: string;
  onToggle: (v: boolean) => void; onPrice: (v: string) => void;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0' }}>
      <Toggle on={on} onChange={onToggle} size="sm" />
      <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500, color: on ? 'var(--text)' : 'var(--text-3)' }}>{label}</span>
      <div style={{ position: 'relative', width: 132 }}>
        <input
          type="number" value={price || ''} disabled={!on} onChange={(e) => onPrice(e.target.value)} placeholder="0"
          className="inp" style={{ ...inputBase, padding: '8px 11px', fontSize: 13.5, opacity: on ? 1 : 0.5, paddingInlineEnd: 56 }}
        />
        <span style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 11.5, color: 'var(--text-3)', pointerEvents: 'none' }}>{suffix}</span>
      </div>
    </div>
  );
}

// ---------- المحرّر ----------
export function RatesEditor({ value, onChange }: { value: Rates; onChange: (r: Rates) => void }) {
  const r = value;
  const setRate = (k: 'hour' | 'day' | 'week' | 'month', patch: Partial<{ enabled: boolean; price: number }>) =>
    onChange({ ...r, [k]: { ...r[k], ...patch } });
  const setPkg = (i: number, patch: Partial<{ hours: number; price: number }>) =>
    onChange({ ...r, packages: r.packages.map((p, j) => (j === i ? { ...p, ...patch } : p)) });
  const addPkg = () => onChange({ ...r, packages: [...(r.packages || []), { hours: 4, price: 0 }] });
  const delPkg = (i: number) => onChange({ ...r, packages: r.packages.filter((_, j) => j !== i) });

  // المدخلات تُحفظ كأرقام؛ السلسلة الفارغة → 0.
  const num = (v: string) => (v === '' ? 0 : Number(v));

  return (
    <div>
      <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 12, padding: '4px 14px' }}>
        <RateRow on={r.hour.enabled} label="بالساعة" price={r.hour.price} suffix={`${CUR}/ساعة`} onToggle={(v) => setRate('hour', { enabled: v })} onPrice={(v) => setRate('hour', { price: num(v) })} />
        <div style={{ height: 1, background: 'var(--border)' }} />
        <RateRow on={r.day.enabled} label="يومي (24 ساعة)" price={r.day.price} suffix={`${CUR}/يوم`} onToggle={(v) => setRate('day', { enabled: v })} onPrice={(v) => setRate('day', { price: num(v) })} />
        <div style={{ height: 1, background: 'var(--border)' }} />
        <RateRow on={r.week.enabled} label="أسبوعي" price={r.week.price} suffix={`${CUR}/أسبوع`} onToggle={(v) => setRate('week', { enabled: v })} onPrice={(v) => setRate('week', { price: num(v) })} />
        <div style={{ height: 1, background: 'var(--border)' }} />
        <RateRow on={r.month.enabled} label="شهري" price={r.month.price} suffix={`${CUR}/شهر`} onToggle={(v) => setRate('month', { enabled: v })} onPrice={(v) => setRate('month', { price: num(v) })} />
      </div>

      {/* باقات الساعات */}
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>باقات بالساعات</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>مثال: 4 ساعات بسعر مخفّض</div>
        </div>
        <button type="button" onClick={addPkg} className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 13px', fontSize: 13, fontWeight: 600, borderRadius: 11, background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border-strong)', cursor: 'pointer' }}>
          <Icon name="plus" size={16} />أضف باقة
        </button>
      </div>
      {(r.packages || []).length > 0 && (
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {r.packages.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <input type="number" value={p.hours || ''} onChange={(e) => setPkg(i, { hours: num(e.target.value) })} className="inp" style={{ ...inputBase, padding: '8px 11px', fontSize: 13.5, paddingInlineEnd: 44 }} />
                <span style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 11.5, color: 'var(--text-3)' }}>ساعة</span>
              </div>
              <span style={{ color: 'var(--text-3)', fontSize: 13 }}>=</span>
              <div style={{ position: 'relative', flex: 1 }}>
                <input type="number" value={p.price || ''} onChange={(e) => setPkg(i, { price: num(e.target.value) })} placeholder="0" className="inp" style={{ ...inputBase, padding: '8px 11px', fontSize: 13.5, paddingInlineEnd: 40 }} />
                <span style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 11.5, color: 'var(--text-3)' }}>{CUR}</span>
              </div>
              <button type="button" onClick={() => delPkg(i)} className="ic-btn"><Icon name="trash" size={15} color="var(--text-2)" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- معاينة الحساب الحيّة ----------
export function PricePreview({ rates }: { rates: Rates }) {
  const results = PRESETS.map((p) => ({ ...p, r: computePrice(rates, p.h) })).filter((x) => x.r);
  if (!results.length) {
    return <div style={{ fontSize: 12.5, color: 'var(--text-3)', padding: '10px 0' }}>فعّل سعرًا واحدًا على الأقل لرؤية الحساب.</div>;
  }
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
        <Icon name="wallet" size={15} color="var(--primary)" />
        <span style={{ fontSize: 13, fontWeight: 600 }}>معاينة الحساب التلقائي</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {results.map((x) => (
          <div key={x.l} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 11px' }}>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 5 }}>{x.l}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{x.r!.total} <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-3)' }}>{CUR}</span></div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 4, lineHeight: 1.4 }}>{breakdownText(x.r)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
