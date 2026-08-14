'use client';
/* ============================================================
   مشوار · كونسول الإدارة — النزاعات (ماستر-ديتيل، تفاعلي).
   منقول من admin/pages2.jsx. قائمة مفلترة (مفتوحة/مراجعة/محلولة/الكل)
   + تفاصيل (الطرفان، المبلغ، الملخّص) + فضّ لصالح العميل/المعرض/بالتناصف
   عبر Server Action. يستقبل النزاعات + خريطة أسماء المعارض من الخادم.

   ملاحظة: طبقة البيانات (Dispute) لا تحمل خيط المراسلات، لذا يُعرض قسم
   "المراسلات" فقط حين تتوفّر رسائل (غير متاحة حاليًا) — انظر RETURN.
   ============================================================ */
import { useMemo, useState, useTransition } from 'react';
import { currencyLabel } from '@maswahr/core';
import type { Dispute } from '@/lib/types';
import { resolveDisputeAction } from '@/app/admin/actions';
import { useToast } from '@/components/ui';
import Card from '../Card';
import Tabs from '../Tabs';
import Pill, { type PillTone } from '../Pill';
import AdminButton from '../AdminButton';
import AdminIcon from '../AdminIcon';
import { CoMark, Avatar } from '../Marks';

export type AgencyMini = { name: string; tint: string };

const DISP_ST: Record<Dispute['status'], { l: string; tone: PillTone }> = {
  open: { l: 'مفتوح', tone: 'red' },
  review: { l: 'قيد المراجعة', tone: 'amber' },
  resolved: { l: 'محلول', tone: 'green' },
};
const PRIO: Record<Dispute['priority'], { l: string; tone: PillTone }> = {
  high: { l: 'عالية', tone: 'red' },
  medium: { l: 'متوسطة', tone: 'amber' },
  low: { l: 'منخفضة', tone: 'neutral' },
};

// لون ثابت لصورة العميل من اسمه
const CUST_TINTS = ['#7C3AED', '#0E9F9F', '#D97706', '#15803D', '#2457D6', '#DB2777'];
function custTint(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return CUST_TINTS[h % CUST_TINTS.length];
}

export default function DisputesConsole({ disputes, agencyById }: { disputes: Dispute[]; agencyById: Record<string, AgencyMini> }) {
  const [list, setList] = useState(disputes);
  const [filter, setFilter] = useState('open');
  const [selId, setSelId] = useState<string | null>(disputes[0]?.id ?? null);
  const [pending, start] = useTransition();
  const { show } = useToast();

  const counts = useMemo(
    () => ({
      all: list.length,
      open: list.filter((d) => d.status === 'open').length,
      review: list.filter((d) => d.status === 'review').length,
      resolved: list.filter((d) => d.status === 'resolved').length,
    }),
    [list],
  );

  const shown = filter === 'all' ? list : list.filter((d) => d.status === filter);
  const sel = list.find((d) => d.id === selId) ?? null;
  const cur = currencyLabel('JOD', 'ar');

  function agency(id: string): AgencyMini {
    return agencyById[id] ?? { name: 'معرض', tint: '#9098A6' };
  }

  // الفضّ: نحدّث الحالة محليًا (متفائل) ثم ننادي الإجراء
  function resolve(d: Dispute, kind: 'customer' | 'agency' | 'split') {
    const txt =
      kind === 'customer' ? `لصالح العميل — استرداد ${d.amount} ${cur}`
        : kind === 'agency' ? 'لصالح المعرض'
          : `تسوية بالتناصف — ${Math.round(d.amount / 2)} ${cur} لكل طرف`;
    start(() => void (async () => {
      await resolveDisputeAction(d.id, kind);
      setList((l) => l.map((x) => (x.id === d.id ? { ...x, status: 'resolved', resolution: 'تمّ حلّ النزاع ' + txt + '.' } : x)));
      show(`تم حلّ النزاع ${d.id} (${txt})`);
    })());
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      {/* القائمة (ماستر) */}
      <div style={{ width: 336, flexShrink: 0, borderInlineStart: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '13px 15px', borderBottom: '1px solid var(--border)' }}>
          <Tabs
            tabs={[{ id: 'open', l: 'مفتوحة' }, { id: 'review', l: 'مراجعة' }, { id: 'resolved', l: 'محلولة' }, { id: 'all', l: 'الكل' }]}
            value={filter}
            onChange={setFilter}
            counts={counts}
          />
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {shown.length ? (
            shown.map((d, i) => {
              const p = PRIO[d.priority];
              const ag = agency(d.agencyId);
              return (
                <button
                  key={d.id}
                  onClick={() => setSelId(d.id)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'start', padding: '13px 16px', border: 'none',
                    borderBottom: i < shown.length - 1 ? '1px solid var(--border)' : 'none',
                    borderInlineEnd: d.id === selId ? '3px solid var(--primary)' : '3px solid transparent',
                    background: d.id === selId ? 'var(--primary-tint)' : 'transparent', cursor: 'pointer', fontFamily: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 12.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{d.id}</span>
                    <Pill tone={p.tone}>{p.l}</Pill>
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, margin: '7px 0 5px' }}>{d.reason}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-3)' }}>
                    <Avatar name={d.customerName} tint={custTint(d.customerName)} size={18} />{d.customerName}
                    <AdminIcon name="x" size={10} color="var(--text-3)" />
                    <CoMark name={ag.name} tint={ag.tint} size={18} radius={5} />{ag.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 7 }}>
                    <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>نزاع {d.bookingId ?? '—'}</span>
                    {d.status === 'resolved' && <Pill tone="green" icon="check">محلول</Pill>}
                  </div>
                </button>
              );
            })
          ) : (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-3)' }}>
              <AdminIcon name="scale" size={28} color="var(--text-3)" style={{ marginBottom: 10 }} />
              <div style={{ fontSize: 13.5 }}>لا نزاعات هنا</div>
            </div>
          )}
        </div>
      </div>

      {/* التفاصيل (ديتيل) */}
      <div style={{ flex: 1, minWidth: 0, overflow: 'auto', background: 'var(--bg)' }}>
        {sel && (
          <div style={{ padding: 28, maxWidth: 760 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>{sel.reason}</h2>
                <Pill tone={PRIO[sel.priority].tone}>{PRIO[sel.priority].l}</Pill>
              </div>
              <Pill tone={DISP_ST[sel.status].tone} dot>{DISP_ST[sel.status].l}</Pill>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 20 }}>{sel.id}{sel.bookingId ? ` · حجز ${sel.bookingId}` : ''}</div>

            {/* الطرفان */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
              <Card pad={16}>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 9 }}>العميل</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={sel.customerName} tint={custTint(sel.customerName)} size={38} /><span style={{ fontSize: 14, fontWeight: 600 }}>{sel.customerName}</span></div>
              </Card>
              <Card pad={16}>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 9 }}>المعرض</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><CoMark name={agency(sel.agencyId).name} tint={agency(sel.agencyId).tint} size={38} /><span style={{ fontSize: 14, fontWeight: 600 }}>{agency(sel.agencyId).name}</span></div>
              </Card>
            </div>

            {/* المبلغ + الملخّص */}
            <Card pad={18} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 600 }}>المبلغ محل النزاع</span>
                <span style={{ fontSize: 20, fontWeight: 800 }}>{sel.amount} <span style={{ fontSize: 13, color: 'var(--text-3)' }}>{cur}</span></span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.7, margin: 0 }}>{sel.summary}</p>
            </Card>

            {/* القرار / التسوية */}
            {sel.status === 'resolved' ? (
              <div style={{ display: 'flex', gap: 10, padding: 16, background: 'var(--green-tint)', borderRadius: 14, border: '1px solid #BFE6CC' }}>
                <AdminIcon name="check-circle" size={20} color="var(--green)" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green)', marginBottom: 3 }}>تمّت التسوية</div>
                  <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{sel.resolution}</div>
                </div>
              </div>
            ) : (
              <Card title="اتخاذ قرار" desc="القرار نهائي ويُطبَّق على رصيد الطرفين فورًا" pad={18}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <AdminButton variant="secondary" size="lg" icon="arrow-left" disabled={pending} onClick={() => resolve(sel, 'customer')} style={{ justifyContent: 'flex-start' }}>لصالح العميل — استرداد {sel.amount} {cur}</AdminButton>
                  <AdminButton variant="secondary" size="lg" icon="arrow-right" disabled={pending} onClick={() => resolve(sel, 'agency')} style={{ justifyContent: 'flex-start' }}>لصالح المعرض — رفض الاسترداد</AdminButton>
                  <AdminButton variant="secondary" size="lg" icon="scale" disabled={pending} onClick={() => resolve(sel, 'split')} style={{ justifyContent: 'flex-start' }}>تسوية بالتناصف — {Math.round(sel.amount / 2)} {cur} لكل طرف</AdminButton>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
