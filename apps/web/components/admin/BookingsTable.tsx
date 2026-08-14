/* ============================================================
   مشوار · كونسول الإدارة — جدول الحجوزات (مشترك: نظرة عامة + الحجوزات).
   منقول من admin/pages1.jsx (TxnTable). يعرض حجوزات حقيقية (Booking)
   مع العمولة لكل حجز (serviceFee من @maswahr/core)، وأسماء السيارات
   مُعرَّبة عبر L، والعملة عبر currencyLabel. وقت نسبي بسيط من createdAt.
   ============================================================ */
import { L, currencyLabel } from '@maswahr/core';
import type { Booking, BookingStatus } from '@/lib/types';
import Pill, { type PillTone } from './Pill';
import { Avatar } from './Marks';

// تسميات الحالة ونغماتها
const ST: Record<BookingStatus, { l: string; tone: PillTone }> = {
  pending: { l: 'بانتظار', tone: 'amber' },
  confirmed: { l: 'مؤكّد', tone: 'blue' },
  active: { l: 'نشط', tone: 'green' },
  completed: { l: 'مكتمل', tone: 'neutral' },
  cancelled: { l: 'ملغى', tone: 'red' },
};

// لون ثابت لصورة العميل مشتقّ من الاسم (لا يوجد tint للعميل في الحجز)
const CUST_TINTS = ['#2457D6', '#7C3AED', '#0E9F9F', '#15803D', '#D97706', '#DB2777'];
function custTint(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return CUST_TINTS[h % CUST_TINTS.length];
}

// وقت نسبي مختصر بالعربية من ISO
function ago(iso: string): string {
  const mins = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 60) return `قبل ${mins || 1} د`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `قبل ${hrs} س`;
  const days = Math.floor(hrs / 24);
  return `قبل ${days} ي`;
}

const HEADERS = ['رقم الحجز', 'العميل', 'المعرض', 'السيارة', 'القيمة', 'العمولة', 'الحالة', 'الوقت'];

export default function BookingsTable({ rows }: { rows: Booking[] }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: 'var(--bg)' }}>
          {HEADERS.map((h, i) => (
            <th key={i} style={{ textAlign: 'start', padding: '10px 20px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const s = ST[r.status];
          const cur = currencyLabel(r.currency, 'ar');
          return (
            <tr key={r.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
              <td style={{ padding: '12px 20px', fontSize: 13, fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>{r.id}</td>
              <td style={{ padding: '12px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Avatar name={r.customerName} tint={custTint(r.customerName)} size={28} />
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{r.customerName}</span>
                </div>
              </td>
              <td style={{ padding: '12px 20px', fontSize: 13.5, color: 'var(--text-2)' }}>{L(r.agency.name, 'ar')}</td>
              <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--text-3)' }}>{L(r.car.name, 'ar')}</td>
              <td style={{ padding: '12px 20px', fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>
                {Math.round(r.total)} <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{cur}</span>
              </td>
              <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--green)', fontWeight: 600, whiteSpace: 'nowrap' }}>+{Math.round(r.serviceFee)}</td>
              <td style={{ padding: '12px 20px' }}><Pill tone={s.tone}>{s.l}</Pill></td>
              <td style={{ padding: '12px 20px', fontSize: 12, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{ago(r.createdAt)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
