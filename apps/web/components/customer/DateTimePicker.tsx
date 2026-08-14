'use client';
/* ============================================================
   مشوار · Customer — pickup/return date+time range picker.
   A month calendar (tap start, then end) plus two hour selectors.
   Value is carried as ISO strings so it can ride along in component
   state without serialization headaches.
   ============================================================ */
import { useMemo, useState } from 'react';
import { Icon } from '@/components/ui';
import { inputBase } from '@/components/ui';
import { useI18n } from './LangProvider';
import { MONTHS, WD, fmtTime, type DateRange, toDate } from './dates';

export function DateTimePicker({ value, onChange }: { value: DateRange; onChange: (v: DateRange) => void }) {
  const { lang, t } = useI18n();
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const start = toDate(value.start);
  const end = toDate(value.end);
  const startH = value.startH ?? 10;
  const endH = value.endH ?? 10;

  const y = view.getFullYear(), m = view.getMonth();
  const firstWd = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstWd; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(y, m, d));

  const same = (a: Date | null, b: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();
  const inRange = (d: Date) => !!start && !!end && d > start && d < end;

  function pick(d: Date) {
    if (d < today) return;
    const iso = d.toISOString();
    if (!start || (start && end)) { onChange({ ...value, start: iso, end: null }); return; }
    if (d < start) { onChange({ ...value, start: iso, end: null }); return; }
    onChange({ ...value, end: iso });
  }

  const nb = { width: 34, height: 34, borderRadius: 9, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } as const;

  const TimeSel = ({ val, onSet, label }: { val: number; onSet: (h: number) => void; label: string }) => (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 5 }}>{label}</div>
      <div style={{ position: 'relative' }}>
        <select value={val} onChange={(e) => onSet(+e.target.value)} className="inp" style={{ ...inputBase, padding: '9px 12px', appearance: 'none', cursor: 'pointer' }}>
          {Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{fmtTime(h)}</option>)}
        </select>
        <Icon name="clock" size={14} color="var(--text-3)" style={{ position: 'absolute', insetInlineEnd: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        {/* next month (RTL: the start-side chevron advances) */}
        <button onClick={() => setView(new Date(y, m + 1, 1))} style={nb}><Icon name="chevron-left" size={17} color="var(--text-2)" /></button>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{MONTHS[lang][m]} {y}</div>
        <button onClick={() => { const pv = new Date(y, m - 1, 1); if (pv >= new Date(today.getFullYear(), today.getMonth(), 1)) setView(pv); }} style={nb}><Icon name="chevron-right" size={17} color="var(--text-2)" /></button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2, marginBottom: 5 }}>
        {WD[lang].map((w, i) => <div key={i} style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--text-3)', fontWeight: 600 }}>{w}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const past = d < today; const isS = same(d, start), isE = same(d, end), mid = inRange(d);
          return (
            <button key={i} onClick={() => pick(d)} disabled={past} style={{
              aspectRatio: '1', border: 'none', cursor: past ? 'default' : 'pointer', fontSize: 13,
              fontWeight: isS || isE ? 700 : 500, borderRadius: isS || isE ? 9 : (mid ? 0 : 9),
              background: isS || isE ? 'var(--primary)' : (mid ? 'var(--primary-tint)' : 'transparent'),
              color: past ? 'var(--text-3)' : (isS || isE ? '#fff' : 'var(--text)'), opacity: past ? 0.4 : 1,
            }}>{d.getDate()}</button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
        <TimeSel val={startH} onSet={(h) => onChange({ ...value, startH: h })} label={t('pickup')} />
        <TimeSel val={endH} onSet={(h) => onChange({ ...value, endH: h })} label={t('ret')} />
      </div>
    </div>
  );
}
