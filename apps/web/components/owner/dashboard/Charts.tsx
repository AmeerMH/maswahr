'use client';
/* ============================================================
   لوحة التحكم — الرسوم (SVG/CSS يدويّة)
   أعمدة الإيرادات (8 أشهر) · دونات حالة الأسطول · الأكثر ربحًا · النشاط.
   كلها بصرية بالكامل — تتلقّى أرقامها من صفحة الخادم (metrics) أو بيانات عرض.
   ============================================================ */
import { Icon } from '@/components/ui';
import { CarThumb } from '../atoms';
import type { CategoryId } from '@maswahr/core';

const CUR = 'د.أ';

// ---------- أعمدة الإيرادات الشهرية ----------
export function RevenueChart({ data }: { data: { m: string; v: number; partial?: boolean }[] }) {
  const max = Math.max(1, ...data.map((d) => d.v));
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
            <span style={{ fontSize: 22, fontWeight: 700 }}>{total.toLocaleString('en-US')}</span>
            <span style={{ fontSize: 12.5, color: 'var(--text-3)', fontWeight: 600 }}>{CUR}</span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>الإجمالي</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 168, padding: '0 2px' }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: d.partial ? 'var(--text-3)' : 'var(--text-2)' }}>{(d.v / 1000).toFixed(1)}k</span>
            <div title={`${d.v} ${CUR}`} style={{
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

// ---------- دونات حالة الأسطول (conic-gradient) ----------
export function FleetDonut({ rented, available, maintenance }: { rented: number; available: number; maintenance: number }) {
  const parts = [
    { l: 'مؤجّرة', v: rented, c: '#2457D6' },
    { l: 'متاحة', v: available, c: '#16A34A' },
    { l: 'صيانة', v: maintenance, c: '#D97706' },
  ];
  const total = Math.max(1, parts.reduce((s, p) => s + p.v, 0));
  let acc = 0;
  const segs = parts.map((p) => { const start = (acc / total) * 360; acc += p.v; const end = (acc / total) * 360; return `${p.c} ${start}deg ${end}deg`; }).join(',');
  const util = Math.round((rented / total) * 100);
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
          {parts.map((p) => (
            <div key={p.l} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{ width: 9, height: 9, borderRadius: 3, background: p.c }} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>{p.l}</span>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{p.v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ flex: 1, fontSize: 13, color: 'var(--text-3)' }}>إجمالي الأسطول</span>
            <span style={{ fontSize: 13.5, fontWeight: 700 }}>{rented + available + maintenance}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- الأكثر ربحًا هذا الشهر ----------
export function TopCars({ cars }: { cars: { name: string; cat: CategoryId; trips: number; rev: number }[] }) {
  const max = Math.max(1, ...cars.map((c) => c.rev));
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>الأكثر ربحًا هذا الشهر</h3>
        <Icon name="trending-up" size={18} color="var(--green)" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {cars.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CarThumb category={c.cat} size={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{c.name}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{c.rev} <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{CUR}</span></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <div style={{ flex: 1, height: 6, borderRadius: 999, background: 'var(--bg)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(c.rev / max) * 100}%`, borderRadius: 999, background: 'linear-gradient(90deg,#3D6FE6,#2457D6)' }} />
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

// ---------- النشاط الأخير ----------
export function ActivityFeed({ items }: { items: { icon: string; tint: string; text: string; when: string }[] }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px' }}>أحدث النشاط</h3>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {items.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < items.length - 1 ? 16 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: a.tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={a.icon} size={15} color={a.tint} /></div>
              {i < items.length - 1 && <div style={{ flex: 1, width: 1.5, background: 'var(--border)', marginTop: 4 }} />}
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
