'use client';
/* ============================================================
   السيارات — جدول الأسطول
   بطاقات إحصاء + تبويبات/فلترة + بحث + جدول. كل صفّ: مواصفات + تسعير «من» +
   شارة حالة (تبديل متاحة↔صيانة عبر setCarAvailability) + تعديل (يفتح الدرج).
   حالة «مؤجّرة» مشتقّة من الحجوزات النشطة (غير قابلة للتبديل يدويًا).
   ============================================================ */
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CATEGORIES, type Car } from '@maswahr/core';
import { Button, StatusBadge, Icon, inputBase, useToast, type FleetStatus } from '@/components/ui';
import { CarThumb } from '../atoms';
import { fromRate, enabledTags } from '../lib';
import { CarDrawer } from './CarDrawer';
import { setCarAvailability } from '@/app/owner/actions';

const CUR = 'د.أ';
const CAT_AR = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.ar]));

// الحالة المعروضة لكلّ سيارة: مؤجّرة (نشطة) ← صيانة ← متاحة.
function displayStatus(car: Car, rentedIds: Set<string>): FleetStatus {
  if (rentedIds.has(car.id)) return 'rented';
  return car.available ? 'available' : 'maintenance';
}

// خليّة التسعير «يبدأ من X + وسوم الوحدات».
function PriceCell({ car }: { car: Car }) {
  const low = fromRate(car.rates);
  const tags = enabledTags(car.rates);
  if (!low) return <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>—</span>;
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>من</span>
        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{low.price}</span>
        <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{CUR}/{low.unit}</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 5 }}>
        {tags.map((t) => <span key={t} style={{ fontSize: 10.5, color: 'var(--text-2)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '1px 7px', borderRadius: 6 }}>{t}</span>)}
      </div>
    </div>
  );
}

// بطاقة إحصاء صغيرة.
function StatCard({ icon, tint, label, value, sub }: { icon: string; tint: string; label: string; value: number; sub: string }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color={tint} /></div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>{value}</span>
        <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{sub}</span>
      </div>
    </div>
  );
}

export function FleetTable({ cars, rentedIds }: { cars: Car[]; rentedIds: string[] }) {
  const rented = useMemo(() => new Set(rentedIds), [rentedIds]);
  const [filter, setFilter] = useState<'all' | FleetStatus>('all');
  const [q, setQ] = useState('');
  const [drawer, setDrawer] = useState<{ open: boolean; car: Car | null }>({ open: false, car: null });
  const [busy, setBusy] = useState<string | null>(null);
  const { show } = useToast();
  const router = useRouter();

  const withStatus = useMemo(() => cars.map((c) => ({ car: c, status: displayStatus(c, rented) })), [cars, rented]);

  const counts = useMemo(() => ({
    all: cars.length,
    available: withStatus.filter((x) => x.status === 'available').length,
    rented: withStatus.filter((x) => x.status === 'rented').length,
    maintenance: withStatus.filter((x) => x.status === 'maintenance').length,
  }), [cars.length, withStatus]);

  const shown = withStatus.filter(({ car, status }) => {
    if (filter !== 'all' && status !== filter) return false;
    if (q) { const s = q.trim().toLowerCase(); if (!(`${car.name.ar}`.includes(s) || car.name.en.toLowerCase().includes(s))) return false; }
    return true;
  });

  // تبديل متاحة ↔ صيانة (الحالة «مؤجّرة» مشتقّة ولا تُبدَّل).
  async function toggleStatus(car: Car, status: FleetStatus) {
    if (status === 'rented' || busy) return;
    setBusy(car.id);
    try {
      await setCarAvailability(car.id, !car.available);
      show(car.available ? 'حُوِّلت السيارة إلى الصيانة' : 'أصبحت السيارة متاحة');
      router.refresh();
    } catch {
      show('تعذّر تغيير الحالة');
    } finally {
      setBusy(null);
    }
  }

  const tabs: { id: 'all' | FleetStatus; l: string }[] = [
    { id: 'all', l: 'الكل' }, { id: 'available', l: 'متاحة' }, { id: 'rented', l: 'مؤجّرة' }, { id: 'maintenance', l: 'صيانة' },
  ];

  return (
    <div style={{ padding: 28 }}>
      {/* إحصاءات */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard icon="car" tint="#2457D6" label="إجمالي السيارات" value={counts.all} sub="في الأسطول" />
        <StatCard icon="check-circle" tint="#16A34A" label="متاحة الآن" value={counts.available} sub="جاهزة للتأجير" />
        <StatCard icon="key" tint="#7C3AED" label="مؤجّرة حاليًا" value={counts.rented} sub="قيد الاستخدام" />
        <StatCard icon="wrench" tint="#D97706" label="تحت الصيانة" value={counts.maintenance} sub="غير متاحة" />
      </div>

      {/* بطاقة الجدول */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        {/* شريط الأدوات */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 9, padding: 3, gap: 2 }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setFilter(t.id)} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
                background: filter === t.id ? 'var(--surface)' : 'transparent', color: filter === t.id ? 'var(--text)' : 'var(--text-2)', boxShadow: filter === t.id ? 'var(--shadow-sm)' : 'none',
              }}>
                {t.l}<span style={{ fontSize: 11.5, color: filter === t.id ? 'var(--primary)' : 'var(--text-3)', fontWeight: 700 }}>{counts[t.id]}</span>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ position: 'relative' }}>
              <Icon name="search" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 11, top: '50%', transform: 'translateY(-50%)' }} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالاسم" className="inp" style={{ ...inputBase, width: 240, padding: '8px 12px', paddingInlineStart: 34, fontSize: 13 }} />
            </div>
            <Button icon="plus" onClick={() => setDrawer({ open: true, car: null })}>أضف سيارة</Button>
          </div>
        </div>

        {/* الجدول */}
        {shown.length ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg)' }}>
                {['السيارة', 'الفئة', 'المواصفات', 'التسعير', 'الحالة', ''].map((h, i) => (
                  <th key={i} style={{ textAlign: 'start', padding: '11px 18px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map(({ car, status }) => (
                <tr key={car.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <CarThumb category={car.category} />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{car.name.ar}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{car.name.en} · {car.year}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ fontSize: 12.5, color: 'var(--text-2)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: 7, whiteSpace: 'nowrap' }}>{CAT_AR[car.category]}</span>
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 13, color: 'var(--text-2)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name="gear" size={14} color="var(--text-3)" />{car.gear === 'auto' ? 'أوتو' : 'يدوي'}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name={car.fuel === 'electric' ? 'zap' : 'fuel'} size={14} color="var(--text-3)" />{car.fuel === 'electric' ? 'كهرباء' : car.fuel === 'hybrid' ? 'هايبرد' : car.fuel === 'diesel' ? 'ديزل' : 'بنزين'}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name="users" size={14} color="var(--text-3)" />{car.seats}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', whiteSpace: 'nowrap' }}><PriceCell car={car} /></td>
                  <td style={{ padding: '12px 18px' }}>
                    <button onClick={() => toggleStatus(car, status)} title={status === 'rented' ? 'مؤجّرة — تُدار من الحجوزات' : 'اضغط لتبديل متاحة/صيانة'} disabled={status === 'rented' || busy === car.id} style={{ background: 'none', border: 'none', cursor: status === 'rented' ? 'default' : 'pointer', padding: 0, opacity: busy === car.id ? 0.6 : 1 }}>
                      <StatusBadge status={status} />
                    </button>
                  </td>
                  <td style={{ padding: '12px 18px', whiteSpace: 'nowrap' }}>
                    <div className="row-actions" style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button onClick={() => setDrawer({ open: true, car })} className="ic-btn" title="تعديل"><Icon name="pencil" size={16} color="var(--text-2)" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ padding: '64px 20px', textAlign: 'center' }}>
            <div style={{ width: 54, height: 54, borderRadius: 14, background: 'var(--bg)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}><Icon name="car" size={26} color="var(--text-3)" /></div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 5 }}>لا توجد سيارات مطابقة</div>
            <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 16 }}>جرّب تغيير الفلتر أو أضف سيارة جديدة</div>
            <Button icon="plus" onClick={() => setDrawer({ open: true, car: null })}>أضف سيارة</Button>
          </div>
        )}
      </div>
      <div style={{ marginTop: 14, fontSize: 12.5, color: 'var(--text-3)', textAlign: 'center' }}>عرض {shown.length} من {cars.length} سيارة</div>

      <CarDrawer open={drawer.open} car={drawer.car} onClose={() => setDrawer({ open: false, car: null })} />
    </div>
  );
}
