'use client';
/* ============================================================
   الطلبات — صندوق وارد رئيسي/تفصيلي
   تبويبات (جديدة/مقبولة/مرفوضة/الكل) بعدّادات. كل طلب: زبون + مركبة + فترة +
   إضافات + طريقة الاستلام + سعر آليّ (computePrice + bookingCosts). القبول يحوّل
   لحجز مؤكّد (toast + رقم الحجز)؛ الرفض يطلب سببًا. تنبيه توفّر السيارة.
   ============================================================ */
import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  computePrice, bookingCosts, EXTRAS, CITY_BY_ID, SERVICE_FEE_RATE, type Car,
} from '@maswahr/core';
import { Button, Icon, inputBase, useToast } from '@/components/ui';
import { CustomerAvatar } from '../atoms';
import { CarThumb } from '../atoms';
import { durationText, hoursToDays, breakdownText } from '../lib';
import { acceptRequest, rejectRequest } from '@/app/owner/actions';
import type { Booking } from '@/lib/types';

const CUR = 'د.أ';

// خريطة حالة الطلب على واجهة الصندوق.
type ReqStatus = 'pending' | 'accepted' | 'rejected';
function reqStatusOf(b: Booking): ReqStatus {
  if (b.status === 'pending') return 'pending';
  if (b.status === 'cancelled') return 'rejected';
  return 'accepted'; // confirmed / active / completed
}
const ST: Record<ReqStatus, { ar: string; c: string; bg: string; dot: string }> = {
  pending: { ar: 'بانتظار ردّك', c: 'var(--amber)', bg: 'var(--amber-tint)', dot: '#D97706' },
  accepted: { ar: 'مقبول', c: 'var(--green)', bg: 'var(--green-tint)', dot: '#16A34A' },
  rejected: { ar: 'مرفوض', c: 'var(--text-2)', bg: 'var(--bg)', dot: '#9098A6' },
};

// ساعات الفترة من ISO.
function hoursOf(b: Booking): number {
  return Math.max(1, Math.ceil((new Date(b.returnAt).getTime() - new Date(b.pickupAt).getTime()) / 3_600_000));
}
// تنسيق تاريخ/وقت عربي مختصر.
const fmt = new Intl.DateTimeFormat('ar-JO', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
function when(iso: string): string { return fmt.format(new Date(iso)); }

// السعر المحسوب آليًا (نفس منطق core: computePrice ثمّ bookingCosts).
function priceOf(b: Booking) {
  const hours = hoursOf(b);
  const days = hoursToDays(hours);
  const rental = computePrice(b.car.rates, hours);
  const extras = b.extras.map((e) => {
    const def = EXTRAS.find((x) => x.id === e.id);
    const qty = Math.max(1, e.qty || 1);
    const amount = def ? (def.per === 'day' ? def.price * qty * days : def.price * qty) : 0;
    return { id: e.id, label: def?.label.ar ?? e.id, icon: def?.icon ?? 'sparkles', per: def?.per ?? 'trip', unit: def?.price ?? 0, amount };
  });
  const extrasTotal = extras.reduce((s, e) => s + e.amount, 0);
  const costs = bookingCosts({ rental: rental?.total ?? 0, extras: extrasTotal });
  return { hours, days, rental, extras, extrasTotal, costs, hold: b.car.deposit, rest: costs.restOnPickup };
}

// ---------- نجوم مبسّطة ----------
function Stars({ value }: { value: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Icon name="star" size={13} color="#F59E0B" fill />
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{value.toFixed(1)}</span>
    </span>
  );
}

// ---------- عنصر القائمة ----------
function ListItem({ b, active, onClick }: { b: Booking; active: boolean; onClick: () => void }) {
  const p = priceOf(b);
  const rs = reqStatusOf(b);
  const st = ST[rs];
  return (
    <button onClick={onClick} className="row" style={{
      width: '100%', textAlign: 'start', display: 'flex', flexDirection: 'column', gap: 9, padding: '13px 15px', cursor: 'pointer',
      border: 'none', borderInlineStart: '3px solid ' + (active ? 'var(--primary)' : 'transparent'),
      background: active ? 'var(--primary-tint)' : 'transparent', fontFamily: 'inherit', position: 'relative',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%' }}>
        <CustomerAvatar name={b.customerName} size={38} font={15} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.customerName}</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1 }}>{b.car.name.ar} · {durationText(p.hours)}</div>
        </div>
        {rs === 'pending'
          ? <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--primary)', flexShrink: 0 }} />
          : null}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 999, fontSize: 11.5, fontWeight: 600, color: st.c, background: st.bg }}>
          <span style={{ width: 5, height: 5, borderRadius: 99, background: st.dot }} />{st.ar}
        </span>
        <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{p.costs.total} <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-3)' }}>{CUR}</span></span>
      </div>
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

// ---------- عنوان قسم ----------
function Section({ icon, title, extra, children }: { icon: string; title: string; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name={icon} size={16} color="var(--text-2)" />
          <h3 style={{ fontSize: 13.5, fontWeight: 700, margin: 0, color: 'var(--text)' }}>{title}</h3>
        </div>
        {extra}
      </div>
      {children}
    </div>
  );
}

// ---------- صورة وثيقة ----------
function DocThumb({ label }: { label: string }) {
  return (
    <div style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface)' }}>
      <div style={{ height: 64, background: 'linear-gradient(135deg,#EEF1F6,#E2E7EF)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Icon name="id-card" size={24} color="#A9B2C2" />
        <span style={{ position: 'absolute', top: 7, insetInlineEnd: 7, display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 600, color: 'var(--green)', background: '#fff', borderRadius: 999, padding: '2px 7px', boxShadow: 'var(--shadow-sm)' }}>
          <Icon name="check" size={10} color="var(--green)" />موثّقة
        </span>
      </div>
      <div style={{ padding: '7px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)' }}>{label}</span>
        <span style={{ fontSize: 11.5, color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>عرض</span>
      </div>
    </div>
  );
}

// ---------- صفّ سعر ----------
function PriceLine({ label, sub, value, strong, accent }: { label: string; sub?: string; value: number; strong?: boolean; accent?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0' }}>
      <div style={{ minWidth: 0 }}>
        <span style={{ fontSize: strong ? 14.5 : 13, fontWeight: strong ? 700 : 500, color: strong ? 'var(--text)' : 'var(--text-2)' }}>{label}</span>
        {sub && <span style={{ display: 'block', fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{sub}</span>}
      </div>
      <span style={{ fontSize: strong ? 16 : 13.5, fontWeight: strong ? 700 : 600, color: accent || 'var(--text)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
        {value} <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-3)' }}>{CUR}</span>
      </span>
    </div>
  );
}

// ---------- لوحة التفاصيل ----------
function Detail({ b, rentedIds, onAccept, onReject, pending }: {
  b: Booking | null; rentedIds: Set<string>;
  onAccept: (b: Booking) => void; onReject: (b: Booking, reason: string) => void; pending: boolean;
}) {
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState('السيارة غير متاحة في هذه الفترة');

  if (!b) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)', gap: 12 }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="inbox" size={26} color="var(--text-3)" /></div>
        <div style={{ fontSize: 14 }}>اختر طلبًا لعرض تفاصيله</div>
      </div>
    );
  }

  const p = priceOf(b);
  const rs = reqStatusOf(b);
  const st = ST[rs];
  const recv = b.pickupMode === 'delivery';
  const city = CITY_BY_ID[b.agency.city]?.ar ?? b.agency.city;
  // تعارض التوفّر: السيارة مؤجّرة أو غير متاحة بينما الطلب بانتظار الردّ.
  const conflict = rs === 'pending' && (rentedIds.has(b.car.id) || !b.car.available);
  const conflictMsg = !b.car.available ? 'هذه السيارة حالتها «تحت الصيانة» حاليًا.' : 'هذه السيارة مؤجّرة حاليًا — تأكّد من تفريغها قبل القبول.';

  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* الترويسة */}
      <div style={{ flexShrink: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '18px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <CustomerAvatar name={b.customerName} size={46} font={18} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{b.customerName}</h2>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5, fontWeight: 600, color: 'var(--primary)', background: 'var(--primary-tint)', borderRadius: 999, padding: '2px 8px' }}><Icon name="badge-check" size={13} />موثّق</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>طلب {b.id} · {when(b.createdAt)}</div>
          </div>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 999, fontSize: 13, fontWeight: 600, color: st.c, background: st.bg }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: st.dot }} />{st.ar}
        </span>
      </div>

      {/* الجسم */}
      <div style={{ flex: 1, overflow: 'auto', padding: '22px 26px' }}>
        {rs === 'accepted' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--green-tint)', border: '1px solid #BFE6CC', borderRadius: 12, padding: '13px 16px', marginBottom: 20 }}>
            <Icon name="corner-down" size={20} color="var(--green)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green)' }}>تم تحويل الطلب إلى حجز مؤكّد</div>
              <div style={{ fontSize: 12, color: '#3F7A55', marginTop: 1 }}>حجز رقم {b.id} · أُضيف إلى التقويم مع مواعيد الاستلام والتسليم</div>
            </div>
          </div>
        )}
        {rs === 'rejected' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--red-tint)', border: '1px solid var(--red-border)', borderRadius: 12, padding: '13px 16px', marginBottom: 20 }}>
            <Icon name="x" size={18} color="var(--red)" />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--red)' }}>تم رفض الطلب</div>
              {b.note && <div style={{ fontSize: 12, color: '#A33', marginTop: 1 }}>السبب: {b.note}</div>}
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {/* يسار */}
          <div>
            <Section icon="car" title="السيارة المطلوبة">
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 13 }}>
                <CarThumb category={b.car.category} size={52} radius={10} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text)' }}>{b.car.name.ar}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1 }}>{b.car.name.en} · {b.car.year}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 7, color: 'var(--text-2)' }}>
                    <span style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="users" size={13} color="var(--text-3)" />{b.car.seats}</span>
                    <span style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name={b.car.fuel === 'electric' ? 'zap' : 'fuel'} size={13} color="var(--text-3)" />{b.car.fuel === 'electric' ? 'كهرباء' : b.car.fuel === 'hybrid' ? 'هايبرد' : b.car.fuel === 'diesel' ? 'ديزل' : 'بنزين'}</span>
                  </div>
                </div>
              </div>
              {/* تنبيه التوفّر */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 10, padding: '9px 12px', borderRadius: 10, background: conflict ? 'var(--amber-tint)' : 'var(--green-tint)', border: '1px solid ' + (conflict ? '#F0D9A8' : '#BFE6CC') }}>
                <Icon name={conflict ? 'alert-triangle' : 'shield-check'} size={16} color={conflict ? 'var(--amber)' : 'var(--green)'} />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: conflict ? 'var(--amber)' : 'var(--green)' }}>
                  {conflict ? conflictMsg : 'السيارة متاحة في الفترة المطلوبة — لا تعارض في التقويم.'}
                </span>
              </div>
            </Section>

            <Section icon="calendar" title="فترة الإيجار">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <InfoRow icon="calendar" label="الاستلام">{when(b.pickupAt)}</InfoRow>
                <InfoRow icon="calendar" label="التسليم">{when(b.returnAt)}</InfoRow>
                <InfoRow icon="clock" label="المدّة الإجمالية">{durationText(p.hours)}</InfoRow>
                <InfoRow icon={recv ? 'navigation' : 'map-pin'} label={recv ? 'توصيل إلى الموقع' : 'الاستلام من المعرض'}>
                  {recv ? 'موقع الزبون' : `فرع ${city} الرئيسي`}
                </InfoRow>
              </div>
            </Section>

            {b.note && rs !== 'rejected' && (
              <Section icon="message-square" title="ملاحظة الزبون">
                <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7 }}>{b.note}</div>
              </Section>
            )}
          </div>

          {/* يمين */}
          <div>
            <Section icon="user" title="بيانات الزبون">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 13, padding: '4px 2px' }}>
                <div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>التقييم</div><div style={{ marginTop: 3 }}><Stars value={4.8} /></div></div>
                <div style={{ width: 1, height: 26, background: 'var(--border)' }} />
                <div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>رحلات سابقة</div><div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>6</div></div>
                <div style={{ width: 1, height: 26, background: 'var(--border)' }} />
                <div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>طريقة الدفع</div><div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>بطاقة</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <InfoRow icon="phone" label="رقم الجوال"><span dir="ltr" style={{ fontVariantNumeric: 'tabular-nums' }}>{b.customerPhone}</span></InfoRow>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 13 }}>
                <DocThumb label="رخصة القيادة" />
                <DocThumb label="الهوية" />
              </div>
            </Section>

            {p.extras.length > 0 && (
              <Section icon="sparkles" title="إضافات وخدمات">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {p.extras.map((e) => (
                    <span key={e.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 11px' }}>
                      <Icon name={e.icon} size={14} color="var(--primary)" />{e.label}
                    </span>
                  ))}
                </div>
              </Section>
            )}

            <Section icon="wallet" title="التسعير المحسوب آليًا"
              extra={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: 'var(--primary)', background: 'var(--primary-tint)', borderRadius: 999, padding: '3px 9px' }}><Icon name="clock-fast" size={12} />تلقائي</span>}>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '6px 16px' }}>
                <PriceLine label="الإيجار" sub={breakdownText(p.rental)} value={p.rental?.total ?? 0} />
                {p.extras.map((e) => (
                  <div key={e.id}><div style={{ height: 1, background: 'var(--border)' }} /><PriceLine label={e.label} sub={e.per === 'day' ? `${e.unit} × ${p.days} يوم` : 'للرحلة'} value={e.amount} /></div>
                ))}
                <div style={{ height: 1, background: 'var(--border)' }} />
                <PriceLine label="رسوم خدمة المنصّة" sub={`${Math.round(SERVICE_FEE_RATE * 100)}%`} value={p.costs.serviceFee} />
                <div style={{ height: 1, background: 'var(--border-strong)' }} />
                <PriceLine label="الإجمالي" value={p.costs.total} strong />
              </div>
              <div style={{ marginTop: 10, background: 'var(--primary-tint)', border: '1px solid #D5E1FB', borderRadius: 12, padding: '6px 16px' }}>
                <PriceLine label="العربون المدفوع أونلاين" sub="حجزه الزبون لتأكيد الطلب" value={p.costs.deposit} accent="var(--green)" />
                <div style={{ height: 1, background: '#D5E1FB' }} />
                <PriceLine label="يُحصّل عند الاستلام" value={p.rest} />
                <div style={{ height: 1, background: '#D5E1FB' }} />
                <PriceLine label="تأمين مسترد (يُحجز)" sub="يُعاد عند تسليم السيارة سليمة" value={p.hold} />
              </div>
            </Section>
          </div>
        </div>
      </div>

      {/* footer الإجراءات */}
      {rs === 'pending' && (
        <div style={{ flexShrink: 0, background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '14px 26px' }}>
          {rejecting ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>سبب الرفض:</span>
              <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
                <select value={reason} onChange={(e) => setReason(e.target.value)} className="inp" style={{ ...inputBase, appearance: 'none', cursor: 'pointer', paddingInlineStart: 36, padding: '9px 12px' }}>
                  {['السيارة غير متاحة في هذه الفترة', 'التواريخ محجوزة مسبقًا', 'بيانات الزبون غير مكتملة', 'خارج نطاق التوصيل', 'سبب آخر'].map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <Icon name="chevron-down" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              </div>
              <Button variant="secondary" onClick={() => setRejecting(false)} disabled={pending}>تراجع</Button>
              <Button variant="danger" icon="x" onClick={() => onReject(b, reason)} disabled={pending}>تأكيد الرفض</Button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Button variant="secondary" icon="message-square">مراسلة الزبون</Button>
              <div style={{ flex: 1 }} />
              <Button variant="danger" icon="x" onClick={() => setRejecting(true)} disabled={pending}>رفض الطلب</Button>
              <Button icon="check" onClick={() => onAccept(b)} style={{ minWidth: 168 }} disabled={pending}>قبول وتحويل لحجز</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// الصفحة
// ============================================================
export function RequestsInbox({ bookings, rentedIds }: { bookings: Booking[]; rentedIds: string[] }) {
  const rented = useMemo(() => new Set(rentedIds), [rentedIds]);
  const [filter, setFilter] = useState<'pending' | 'accepted' | 'rejected' | 'all'>('pending');
  const [selId, setSelId] = useState<string | null>(bookings.find((b) => b.status === 'pending')?.id ?? bookings[0]?.id ?? null);
  const [isPending, startTransition] = useTransition();
  const { show } = useToast();
  const router = useRouter();

  const counts = useMemo(() => ({
    all: bookings.length,
    pending: bookings.filter((b) => reqStatusOf(b) === 'pending').length,
    accepted: bookings.filter((b) => reqStatusOf(b) === 'accepted').length,
    rejected: bookings.filter((b) => reqStatusOf(b) === 'rejected').length,
  }), [bookings]);

  const shown = bookings.filter((b) => (filter === 'all' ? true : reqStatusOf(b) === filter));
  const selected = bookings.find((b) => b.id === selId) ?? null;

  function accept(b: Booking) {
    // startTransition's callback must stay synchronous; run the async work inside it.
    startTransition(() => void (async () => {
      try {
        const res = await acceptRequest(b.id);
        show(`تم قبول طلب ${b.customerName} وتحويله إلى حجز ${res.bookingNo}`);
        router.refresh();
      } catch { show('تعذّر قبول الطلب'); }
    })());
  }
  function reject(b: Booking, reason: string) {
    startTransition(() => void (async () => {
      try {
        await rejectRequest(b.id, reason);
        show(`تم رفض الطلب وإشعار ${b.customerName}`);
        router.refresh();
      } catch { show('تعذّر رفض الطلب'); }
    })());
  }

  const tabs: { id: typeof filter; l: string }[] = [
    { id: 'pending', l: 'جديدة' }, { id: 'accepted', l: 'مقبولة' }, { id: 'rejected', l: 'مرفوضة' }, { id: 'all', l: 'الكل' },
  ];

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      {/* عمود القائمة */}
      <div style={{ width: 340, flexShrink: 0, borderInlineStart: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 15px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 9, padding: 3, gap: 2, width: '100%' }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setFilter(t.id)} style={{
                flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5, padding: '6px 6px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600,
                background: filter === t.id ? 'var(--surface)' : 'transparent', color: filter === t.id ? 'var(--text)' : 'var(--text-2)', boxShadow: filter === t.id ? 'var(--shadow-sm)' : 'none',
              }}>
                {t.l}<span style={{ fontSize: 11, fontWeight: 700, color: filter === t.id ? 'var(--primary)' : 'var(--text-3)' }}>{counts[t.id]}</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {shown.length ? shown.map((b, i) => (
            <div key={b.id} style={{ borderBottom: i < shown.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <ListItem b={b} active={b.id === selId} onClick={() => setSelId(b.id)} />
            </div>
          )) : (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-3)' }}>
              <Icon name="inbox" size={28} color="var(--text-3)" style={{ marginBottom: 10 }} />
              <div style={{ fontSize: 13.5 }}>لا طلبات في هذا التبويب</div>
            </div>
          )}
        </div>
      </div>

      {/* عمود التفاصيل */}
      <Detail b={selected} rentedIds={rented} onAccept={accept} onReject={reject} pending={isPending} />
    </div>
  );
}
