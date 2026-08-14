'use client';
/* ============================================================
   التقويم — جدول إشغال (Gantt)
   صفّ لكل سيارة · أعمدة أيام · أشرطة ملوّنة بالحالة (نشط/قادم/متأخر/مُكتمل +
   صيانة مُهشّرة). اليوم مبرز، عطلة نهاية الأسبوع مظلّلة. درج لكل حجز مع نقل
   الحالة (تأكيد التسليم قادم→نشط، تسجيل الاسترجاع نشط→مُكتمل) عبر moveBooking.
   ============================================================ */
import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Icon, useToast } from '@/components/ui';
import { CarThumb } from '../atoms';
import { CAL_ST, CAL_MONTHS, CAL_WD, CAL_WDS, avatarTint, type CalStatus } from '../lib';
import { moveBooking } from '@/app/owner/actions';
import type { CategoryId } from '@maswahr/core';

const DAY = 86400000;
const DAYS = 14;

// عنصر التقويم: حجز أو فترة صيانة، بحدود يوم مضبوطة.
export type CalEntry = {
  id: string; carId: string; name: string; phone?: string;
  start: number; end: number; status: CalStatus; pickT?: string; retT?: string;
  receive?: 'branch' | 'delivery'; maint?: boolean;
  bookingStatus?: 'confirmed' | 'active'; // الحالة الحقيقية للنقل
};
export type CalCar = { id: string; name: string; category: CategoryId };

function dayStart(ms: number): number { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
function dayOff(ms: number, base: number): number { return Math.round((dayStart(ms) - base) / DAY); }
function fmtDate(ms: number): string { const d = new Date(ms); return `${CAL_WD[d.getDay()]} ${d.getDate()} ${CAL_MONTHS[d.getMonth()]}`; }
function nights(e: CalEntry): number { return Math.max(1, Math.round((dayStart(e.end) - dayStart(e.start)) / DAY)); }

// ---------- شريط حجز ----------
function Bar({ e, base, dayPct, onClick }: { e: CalEntry; base: number; dayPct: number; onClick: () => void }) {
  const s = CAL_ST[e.status];
  const off = dayOff(e.start, base);
  const endOff = dayOff(e.end, base);
  const clipStart = Math.max(0, off);
  const clipEnd = Math.min(DAYS, endOff);
  if (clipEnd <= 0 || clipStart >= DAYS) return null;
  const span = clipEnd - clipStart;
  const truncS = off < 0, truncE = endOff > DAYS;
  return (
    <button onClick={onClick} title={`${e.name} · ${e.id}`} style={{
      position: 'absolute', top: 7, height: 38, insetInlineStart: `calc(${clipStart * dayPct}% + 4px)`, width: `calc(${span * dayPct}% - 8px)`,
      background: e.maint ? 'repeating-linear-gradient(135deg,#F7E8CF,#F7E8CF 7px,#FCEFD6 7px,#FCEFD6 14px)' : s.barBg,
      border: '1px solid ' + s.barBd, borderInlineStart: '3px solid ' + s.bar,
      borderStartStartRadius: truncS ? 0 : 8, borderEndStartRadius: truncS ? 0 : 8, borderStartEndRadius: truncE ? 0 : 8, borderEndEndRadius: truncE ? 0 : 8,
      cursor: 'pointer', padding: '0 9px', display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden', fontFamily: 'inherit', textAlign: 'start',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: s.bar, flexShrink: 0 }} />
      <span style={{ fontSize: 12.5, fontWeight: 600, color: s.bar, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.name}</span>
    </button>
  );
}

// ---------- صفّ معلومة ----------
function InfoRow({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={16} color="var(--text-2)" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{children}</div>
      </div>
    </div>
  );
}

// ---------- درج تفاصيل الحجز ----------
function CalDrawer({ e, car, onClose, onMove, pending }: {
  e: CalEntry | null; car: CalCar | null; onClose: () => void;
  onMove: (e: CalEntry, next: 'active' | 'done') => void; pending: boolean;
}) {
  if (!e || !car) return null;
  const s = CAL_ST[e.status];
  const n = nights(e);
  const nLabel = e.maint ? `${n} يوم` : n === 1 ? 'يوم' : n === 2 ? 'يومان' : `${n} أيام`;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 80, display: 'flex', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(16,22,30,0.42)', animation: 'fadeIn .2s ease' }} />
      <div style={{ position: 'relative', insetInlineEnd: 0, width: '100%', maxWidth: 420, height: '100%', background: 'var(--surface)', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', animation: 'panelIn .26s cubic-bezier(.2,.8,.2,1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--border)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{e.maint ? 'فترة صيانة' : `حجز ${e.id}`}</h2>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, color: s.c, background: s.bg }}>
                <span style={{ width: 5, height: 5, borderRadius: 99, background: s.bar }} />{s.ar}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{car.name}</div>
          </div>
          <button onClick={onClose} className="ic-btn"><Icon name="x" size={19} color="var(--text-2)" /></button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: 22 }}>
          {!e.maint && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: avatarTint(e.name) + '18', color: avatarTint(e.name), display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18 }}>{e.name.trim()[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{e.name}</div>
                {e.phone && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }} dir="ltr">{e.phone}</div>}
              </div>
              <Button variant="secondary" size="sm" icon="phone">اتصال</Button>
            </div>
          )}

          {/* timeline استلام/تسليم */}
          <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4 }}>الاستلام</div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{fmtDate(e.start)}</div>
                {e.pickT && <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{e.pickT}</div>}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 12px' }}>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--primary)', background: 'var(--primary-tint)', borderRadius: 999, padding: '2px 9px' }}>{nLabel}</span>
                <Icon name="arrow-left" size={16} color="var(--text-3)" style={{ marginTop: 6 }} />
              </div>
              <div style={{ flex: 1, textAlign: 'end' }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4 }}>التسليم</div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{fmtDate(e.end)}</div>
                {e.retT && <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{e.retT}</div>}
              </div>
            </div>
          </div>

          {e.status === 'late' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 14, padding: '11px 14px', borderRadius: 10, background: 'var(--red-tint)', border: '1px solid var(--red-border)' }}>
              <Icon name="alert-triangle" size={17} color="var(--red)" />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--red)' }}>تجاوز موعد التسليم — يُفضّل التواصل مع الزبون.</span>
            </div>
          )}

          {!e.maint && (
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 11 }}>
              <InfoRow icon={e.receive === 'delivery' ? 'navigation' : 'map-pin'} label={e.receive === 'delivery' ? 'طريقة الاستلام' : 'مكان الاستلام'}>
                {e.receive === 'delivery' ? 'توصيل إلى موقع الزبون' : 'فرع المعرض الرئيسي'}
              </InfoRow>
            </div>
          )}
        </div>

        {/* الإجراءات حسب الحالة */}
        {!e.maint && e.status !== 'done' && (
          <div style={{ display: 'flex', gap: 10, padding: '16px 22px', borderTop: '1px solid var(--border)' }}>
            {e.status === 'upcoming' ? (
              <>
                <Button variant="secondary" onClick={onClose} style={{ flex: 1 }} disabled={pending}>إغلاق</Button>
                <Button icon="check" onClick={() => onMove(e, 'active')} style={{ flex: 2 }} disabled={pending}>تأكيد تسليم السيارة</Button>
              </>
            ) : (
              <>
                <Button variant="secondary" onClick={onClose} style={{ flex: 1 }} disabled={pending}>إغلاق</Button>
                <Button icon="corner-down" onClick={() => onMove(e, 'done')} style={{ flex: 2 }} disabled={pending}>تسجيل استرجاع السيارة</Button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// الصفحة
// ============================================================
export function Calendar({ cars, entries, todayMs }: { cars: CalCar[]; entries: CalEntry[]; todayMs: number }) {
  // المرساة: بداية أسبوع التقويم (نبدأ قبل اليوم بقليل لإظهار الجاري).
  const [anchorMs, setAnchorMs] = useState(() => dayStart(todayMs) - 3 * DAY);
  const [selId, setSelId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { show } = useToast();
  const router = useRouter();

  const base = anchorMs;
  const days = Array.from({ length: DAYS }, (_, i) => base + i * DAY);
  const dayPct = 100 / DAYS;
  const todayOff = dayOff(todayMs, base);

  const stats = useMemo(() => {
    const out = entries.filter((e) => !e.maint && (e.status === 'active' || e.status === 'late')).length;
    const late = entries.filter((e) => e.status === 'late').length;
    const upcoming = entries.filter((e) => e.status === 'upcoming').length;
    const occ = cars.length ? Math.round((out / cars.length) * 100) : 0;
    return { out, late, upcoming, occ };
  }, [entries, cars.length]);

  function move(e: CalEntry, next: 'active' | 'done') {
    // التقويم→قاعدة البيانات: نشط→active، مُكتمل→completed.
    const dbStatus = next === 'active' ? 'active' : 'completed';
    startTransition(() => void (async () => {
      try {
        await moveBooking(e.id, dbStatus);
        show(next === 'active' ? `تم تسليم السيارة إلى ${e.name} — الحجز الآن نشط` : `تم استرجاع السيارة من ${e.name} — اكتمل الحجز`);
        setSelId(null);
        router.refresh();
      } catch { show('تعذّر تحديث الحجز'); }
    })());
  }
  function shift(dir: number) { setAnchorMs((a) => a + dir * 7 * DAY); }
  function goToday() { setAnchorMs(dayStart(todayMs) - 3 * DAY); }

  const selected = entries.find((e) => e.id === selId) ?? null;
  const carOf = (id: string) => cars.find((c) => c.id === id) ?? null;
  const lastDay = days[DAYS - 1];
  const rangeLabel = `${new Date(base).getDate()} ${CAL_MONTHS[new Date(base).getMonth()]} — ${new Date(lastDay).getDate()} ${CAL_MONTHS[new Date(lastDay).getMonth()]}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
      {/* إحصاءات */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, padding: '22px 28px 8px' }}>
        {[
          { icon: 'key', tint: '#2457D6', label: 'مؤجّرة الآن', value: String(stats.out), sub: `من ${cars.length} سيارات` },
          { icon: 'trending-up', tint: '#16A34A', label: 'نسبة الإشغال اليوم', value: stats.occ + '%', sub: 'من الأسطول' },
          { icon: 'alert-triangle', tint: '#DC2626', label: 'تسليمات متأخرة', value: String(stats.late), sub: 'تحتاج متابعة' },
          { icon: 'calendar', tint: '#7C3AED', label: 'حجوزات قادمة', value: String(stats.upcoming), sub: 'بانتظار الاستلام' },
        ].map((c) => (
          <div key={c.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{c.label}</span>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: c.tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={c.icon} size={18} color={c.tint} /></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>{c.value}</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{c.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* بطاقة التقويم */}
      <div style={{ flex: 1, minHeight: 0, margin: '12px 28px 24px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* شريط الأدوات + المفتاح */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '13px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => shift(-1)} className="ic-btn"><Icon name="chevron-right" size={17} color="var(--text-2)" /></button>
              <button onClick={() => shift(1)} className="ic-btn"><Icon name="chevron-left" size={17} color="var(--text-2)" /></button>
            </div>
            <Button variant="secondary" size="sm" onClick={goToday}>اليوم</Button>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text)' }}>{rangeLabel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            {(['active', 'upcoming', 'late', 'done', 'maint'] as CalStatus[]).map((k) => (
              <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-2)' }}>
                <span style={{ width: 11, height: 11, borderRadius: 3, background: CAL_ST[k].barBg, border: '1px solid ' + CAL_ST[k].barBd, borderInlineStart: '3px solid ' + CAL_ST[k].bar }} />{CAL_ST[k].ar}
              </span>
            ))}
          </div>
        </div>

        {/* الشبكة */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {/* ترويسة الأيام */}
          <div style={{ display: 'flex', position: 'sticky', top: 0, zIndex: 5, background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 196, flexShrink: 0, padding: '10px 16px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', borderInlineEnd: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>السيارة</div>
            <div style={{ flex: 1, display: 'flex' }}>
              {days.map((ms, i) => {
                const d = new Date(ms);
                const wknd = d.getDay() === 5 || d.getDay() === 6;
                const today = i === todayOff;
                return (
                  <div key={i} style={{ flex: 1, padding: '7px 2px', textAlign: 'center', borderInlineStart: i ? '1px solid var(--border)' : 'none', background: today ? 'var(--primary-tint)' : wknd ? '#FAFAFB' : 'transparent' }}>
                    <div style={{ fontSize: 10.5, color: today ? 'var(--primary)' : 'var(--text-3)', fontWeight: today ? 700 : 500 }}>{CAL_WDS[d.getDay()]}</div>
                    <div style={{ fontSize: 14, fontWeight: today ? 800 : 600, color: today ? 'var(--primary)' : 'var(--text)', marginTop: 1, fontVariantNumeric: 'tabular-nums' }}>{d.getDate()}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* صفوف السيارات */}
          {cars.map((car) => {
            const rows = entries.filter((e) => e.carId === car.id);
            return (
              <div key={car.id} style={{ display: 'flex', borderBottom: '1px solid var(--border)', minHeight: 52 }}>
                <div style={{ width: 196, flexShrink: 0, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 10, borderInlineEnd: '1px solid var(--border)' }}>
                  <CarThumb category={car.category} size={34} radius={8} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{car.name}</div>
                  </div>
                </div>
                <div style={{ flex: 1, position: 'relative' }}>
                  {/* أعمدة الخلفية */}
                  <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
                    {days.map((ms, i) => {
                      const d = new Date(ms);
                      const wknd = d.getDay() === 5 || d.getDay() === 6;
                      const today = i === todayOff;
                      return <div key={i} style={{ flex: 1, borderInlineStart: i ? '1px solid var(--border)' : 'none', background: today ? 'rgba(36,87,214,0.05)' : wknd ? '#FAFAFB' : 'transparent' }} />;
                    })}
                  </div>
                  {/* الأشرطة */}
                  {rows.map((e) => <Bar key={e.id} e={e} base={base} dayPct={dayPct} onClick={() => setSelId(e.id)} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CalDrawer e={selected} car={selected ? carOf(selected.carId) : null} onClose={() => setSelId(null)} onMove={move} pending={isPending} />
    </div>
  );
}
