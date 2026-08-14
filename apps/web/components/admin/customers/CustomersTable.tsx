'use client';
/* ============================================================
   مشوار · كونسول الإدارة — جدول العملاء (تفاعلي).
   منقول من admin/pages2.jsx. بحث + توثيق العميل (يُحفظ عبر Server
   Action على حقل verified) + الإبلاغ للمراجعة.
   ملاحظة: لا يوجد عمود "flag" ولا "rating" للعميل في المخطّط الحالي،
   لذا الإبلاغ مؤشّر في الواجهة فقط (TODO عمود flagged)، والتقييم يُعرض
   كشرطة. يستقبل العملاء من الخادم (CustomerRow).
   ============================================================ */
import { useMemo, useState, useTransition } from 'react';
import type { CustomerRow } from '@/lib/data/customers';
import { currencyLabel } from '@maswahr/core';
import { setCustomerVerifiedAction } from '@/app/admin/actions';
import { useToast } from '@/components/ui';
import Card from '../Card';
import Pill from '../Pill';
import SearchInput from '../SearchInput';
import AdminIcon from '../AdminIcon';
import { Avatar } from '../Marks';

const HEADERS = ['العميل', 'المدينة', 'الرحلات', 'الإنفاق', 'الحالة', ''];

// لون ثابت لصورة العميل من اسمه
const CUST_TINTS = ['#7C3AED', '#0E9F9F', '#15803D', '#D97706', '#DB2777', '#2457D6'];
function custTint(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return CUST_TINTS[h % CUST_TINTS.length];
}

export default function CustomersTable({ customers }: { customers: CustomerRow[] }) {
  const [q, setQ] = useState('');
  // الإبلاغ مؤشّر واجهة فقط (لا عمود في المخطّط) — حالة محليّة بالمعرّف
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [pending, start] = useTransition();
  const { show } = useToast();
  const cur = currencyLabel('JOD', 'ar');

  const shown = customers.filter((c) => !q || c.name.includes(q) || c.city.includes(q));

  function toggleVerify(c: CustomerRow) {
    start(() => void (async () => {
      await setCustomerVerifiedAction(c.id, !c.verified);
      show(c.verified ? `تم إلغاء توثيق ${c.name}` : `تم توثيق ${c.name}`);
    })());
  }
  function toggleFlag(c: CustomerRow) {
    const now = !flagged[c.id];
    setFlagged((f) => ({ ...f, [c.id]: now }));
    show(now ? `تم الإبلاغ عن ${c.name} للمراجعة` : `تمت إزالة الإبلاغ عن ${c.name}`);
  }

  return (
    <Card pad={0}>
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>العملاء</div>
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن عميل" />
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: 'var(--bg)' }}>
            {HEADERS.map((h, i) => (
              <th key={i} style={{ textAlign: 'start', padding: '11px 18px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((c) => {
            const isFlagged = !!flagged[c.id];
            return (
              <tr key={c.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
                <td style={{ padding: '12px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={c.name} tint={custTint(c.name)} size={36} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 14, fontWeight: 600 }}>
                        {c.name}{c.verified && <AdminIcon name="badge-check" size={13} color="var(--primary)" />}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>عضو منذ {c.since}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)' }}>{c.city}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 600 }}>{c.trips}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{Math.round(c.spend)} <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{cur}</span></td>
                <td style={{ padding: '12px 18px' }}>
                  {isFlagged ? <Pill tone="red" icon="flag">مُبلّغ عنه</Pill> : c.verified ? <Pill tone="green" dot>موثّق</Pill> : <Pill tone="amber" dot>غير موثّق</Pill>}
                </td>
                <td style={{ padding: '12px 18px', textAlign: 'end' }}>
                  <div className="row-actions" style={{ display: 'inline-flex', gap: 6 }}>
                    <button className="ic-btn" disabled={pending} title={c.verified ? 'إلغاء التوثيق' : 'توثيق'} onClick={() => toggleVerify(c)}>
                      <AdminIcon name="badge-check" size={15} color={c.verified ? 'var(--primary)' : 'var(--text-2)'} />
                    </button>
                    <button className="ic-btn" title={isFlagged ? 'إزالة الإبلاغ' : 'الإبلاغ'} onClick={() => toggleFlag(c)}>
                      <AdminIcon name="flag" size={15} color={isFlagged ? 'var(--red)' : 'var(--text-2)'} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
          {shown.length === 0 && (
            <tr><td colSpan={HEADERS.length} style={{ padding: '40px 18px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13.5 }}>لا عملاء مطابقون</td></tr>
          )}
        </tbody>
      </table>
    </Card>
  );
}
