/* ============================================================
   مشوار · محرّك التسعير المرن
   تأجير بالساعة / باقات ساعات / يومي / أسبوعي / شهري
   ============================================================ */

// بناء كائن أسعار مختصر للبيانات الأوّلية
function mkRates({ hour, packages, day, week, month } = {}) {
  return {
    hour: { enabled: hour != null, price: hour || 0 },
    packages: packages || [],            // [{hours, price}]
    day: { enabled: day != null, price: day || 0 },
    week: { enabled: week != null, price: week || 0 },
    month: { enabled: month != null, price: month || 0 },
  };
}
const BLANK_RATES = () => ({ hour: { enabled: false, price: 0 }, packages: [], day: { enabled: true, price: 0 }, week: { enabled: false, price: 0 }, month: { enabled: false, price: 0 } });

const HOURS = { hour: 1, day: 24, week: 168, month: 720 };

// كل الوحدات المفعّلة كقائمة {label, hours, price}
function rateUnits(r) {
  const u = [];
  if (r.hour?.enabled && +r.hour.price > 0) u.push({ key: 'hour', label: 'ساعة', hours: 1, price: +r.hour.price });
  (r.packages || []).forEach((p, i) => { if (+p.hours > 0 && +p.price > 0) u.push({ key: 'pkg' + i, label: `باقة ${p.hours} ساعات`, hours: +p.hours, price: +p.price }); });
  if (r.day?.enabled && +r.day.price > 0) u.push({ key: 'day', label: 'يوم', hours: 24, price: +r.day.price });
  if (r.week?.enabled && +r.week.price > 0) u.push({ key: 'week', label: 'أسبوع', hours: 168, price: +r.week.price });
  if (r.month?.enabled && +r.month.price > 0) u.push({ key: 'month', label: 'شهر', hours: 720, price: +r.month.price });
  return u;
}

// أرخص تركيبة تغطّي المدّة المطلوبة (DP)
function computePrice(rates, hours) {
  if (!rates || hours <= 0) return null;
  const units = rateUnits(rates);
  if (!units.length) return null;
  const N = Math.ceil(hours);
  const cost = new Array(N + 1).fill(Infinity); cost[0] = 0;
  const pick = new Array(N + 1).fill(null);
  for (let h = 1; h <= N; h++) {
    for (const u of units) {
      const prev = Math.max(0, h - u.hours);
      const c = u.price + cost[prev];
      if (c < cost[h]) { cost[h] = c; pick[h] = u; }
    }
  }
  if (!isFinite(cost[N])) return null;
  let h = N; const agg = {};
  while (h > 0 && pick[h]) { const u = pick[h]; (agg[u.key] = agg[u.key] || { label: u.label, count: 0, price: u.price }).count++; h = Math.max(0, h - u.hours); }
  return { total: Math.round(cost[N]), breakdown: Object.values(agg) };
}

// أقل سعر معروض (للعرض في الجدول): "يبدأ من"
function lowestRate(rates) {
  const u = rateUnits(rates);
  if (!u.length) return null;
  // أفضّل عرض الساعة إن وُجدت، وإلا أصغر وحدة
  const hourU = u.find(x => x.key === 'hour');
  if (hourU) return { price: hourU.price, unit: 'ساعة' };
  const dayU = u.find(x => x.key === 'day');
  if (dayU) return { price: dayU.price, unit: 'يوم' };
  const min = u.reduce((a, b) => b.price < a.price ? b : a);
  return { price: min.price, unit: min.label };
}

function enabledUnitTags(rates) {
  const tags = [];
  if (rates.hour?.enabled) tags.push('ساعة');
  if ((rates.packages || []).some(p => +p.hours > 0 && +p.price > 0)) tags.push('باقات');
  if (rates.day?.enabled) tags.push('يومي');
  if (rates.week?.enabled) tags.push('أسبوعي');
  if (rates.month?.enabled) tags.push('شهري');
  return tags;
}

const PRESETS = [
  { l: '4 ساعات', h: 4 }, { l: '12 ساعة', h: 12 }, { l: 'يوم', h: 24 },
  { l: '3 أيام', h: 72 }, { l: 'أسبوع', h: 168 }, { l: 'شهر', h: 720 },
];

// ---------- Toggle ----------
function Toggle({ on, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!on)} style={{
      width: 38, height: 22, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 2, flexShrink: 0,
      background: on ? 'var(--primary)' : 'var(--border-strong)', transition: 'background .16s ease',
      display: 'flex', justifyContent: on ? 'flex-end' : 'flex-start',
    }}>
      <span style={{ width: 18, height: 18, borderRadius: 999, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.2)', transition: 'all .16s ease' }} />
    </button>
  );
}

// ---------- Rates editor ----------
function RateRow({ on, label, price, suffix, onToggle, onPrice }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0' }}>
      <Toggle on={on} onChange={onToggle} />
      <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500, color: on ? 'var(--text)' : 'var(--text-3)' }}>{label}</span>
      <div style={{ position: 'relative', width: 132 }}>
        <input type="number" value={price || ''} disabled={!on} onChange={e => onPrice(e.target.value)} placeholder="0"
          className="inp" style={{ ...inputStyle, padding: '8px 11px', fontSize: 13.5, opacity: on ? 1 : 0.5, paddingInlineEnd: 56 }} />
        <span style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 11.5, color: 'var(--text-3)', pointerEvents: 'none' }}>{suffix}</span>
      </div>
    </div>
  );
}

function RatesEditor({ value, onChange, cur }) {
  const r = value;
  const setRate = (k, patch) => onChange({ ...r, [k]: { ...r[k], ...patch } });
  const setPkg = (i, patch) => onChange({ ...r, packages: r.packages.map((p, j) => j === i ? { ...p, ...patch } : p) });
  const addPkg = () => onChange({ ...r, packages: [...(r.packages || []), { hours: 4, price: '' }] });
  const delPkg = (i) => onChange({ ...r, packages: r.packages.filter((_, j) => j !== i) });

  return (
    <div>
      <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 12, padding: '4px 14px' }}>
        <RateRow on={r.hour.enabled} label="بالساعة" price={r.hour.price} suffix={`${cur}/ساعة`} onToggle={v => setRate('hour', { enabled: v })} onPrice={v => setRate('hour', { price: v })} />
        <div style={{ height: 1, background: 'var(--border)' }} />
        <RateRow on={r.day.enabled} label="يومي (24 ساعة)" price={r.day.price} suffix={`${cur}/يوم`} onToggle={v => setRate('day', { enabled: v })} onPrice={v => setRate('day', { price: v })} />
        <div style={{ height: 1, background: 'var(--border)' }} />
        <RateRow on={r.week.enabled} label="أسبوعي" price={r.week.price} suffix={`${cur}/أسبوع`} onToggle={v => setRate('week', { enabled: v })} onPrice={v => setRate('week', { price: v })} />
        <div style={{ height: 1, background: 'var(--border)' }} />
        <RateRow on={r.month.enabled} label="شهري" price={r.month.price} suffix={`${cur}/شهر`} onToggle={v => setRate('month', { enabled: v })} onPrice={v => setRate('month', { price: v })} />
      </div>

      {/* packages */}
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>باقات بالساعات</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>مثال: 4 ساعات بسعر مخفّض</div>
        </div>
        <Button variant="secondary" size="sm" icon="plus" onClick={addPkg}>أضف باقة</Button>
      </div>
      {(r.packages || []).length > 0 && (
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {r.packages.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <input type="number" value={p.hours} onChange={e => setPkg(i, { hours: e.target.value })} className="inp" style={{ ...inputStyle, padding: '8px 11px', fontSize: 13.5, paddingInlineEnd: 44 }} />
                <span style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 11.5, color: 'var(--text-3)' }}>ساعة</span>
              </div>
              <span style={{ color: 'var(--text-3)', fontSize: 13 }}>=</span>
              <div style={{ position: 'relative', flex: 1 }}>
                <input type="number" value={p.price} onChange={e => setPkg(i, { price: e.target.value })} placeholder="0" className="inp" style={{ ...inputStyle, padding: '8px 11px', fontSize: 13.5, paddingInlineEnd: 40 }} />
                <span style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 11.5, color: 'var(--text-3)' }}>{cur}</span>
              </div>
              <button onClick={() => delPkg(i)} className="ic-btn" type="button"><Icon name="trash" size={15} color="var(--text-2)" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Live price preview ----------
function PricePreview({ rates, cur }) {
  const results = PRESETS.map(p => ({ ...p, r: computePrice(rates, p.h) })).filter(x => x.r);
  if (!results.length) return (
    <div style={{ fontSize: 12.5, color: 'var(--text-3)', padding: '10px 0' }}>فعّل سعرًا واحدًا على الأقل لرؤية الحساب.</div>
  );
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
        <Icon name="wallet" size={15} color="var(--primary)" />
        <span style={{ fontSize: 13, fontWeight: 600 }}>معاينة الحساب التلقائي</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {results.map(x => (
          <div key={x.l} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 11px' }}>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 5 }}>{x.l}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{x.r.total} <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-3)' }}>{cur}</span></div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 4, lineHeight: 1.4 }}>
              {x.r.breakdown.map(b => `${b.count}×${b.label}`).join(' + ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { mkRates, BLANK_RATES, computePrice, rateUnits, lowestRate, enabledUnitTags, PRESETS, Toggle, RatesEditor, PricePreview });
