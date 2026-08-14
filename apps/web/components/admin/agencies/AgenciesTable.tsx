'use client';
/* ============================================================
   مشوار · كونسول الإدارة — جدول المعارض (تفاعلي).
   منقول من admin/pages1.jsx. فلاتر تبويب (الكل/نشطة/معلّقة) + بحث،
   وأزرار: فتح الصفحة العامة (/a/handle) وتعليق/تفعيل عبر Server Action.
   يستقبل قائمة المعارض من الخادم (Agency من @maswahr/core).
   ============================================================ */
import { useMemo, useState, useTransition } from 'react';
import { L } from '@maswahr/core';
import type { Agency } from '@maswahr/core';
import { setAgencyStatusAction } from '@/app/admin/actions';
import { useToast } from '@/components/ui';
import Card from '../Card';
import Tabs from '../Tabs';
import Pill from '../Pill';
import SearchInput from '../SearchInput';
import AdminIcon from '../AdminIcon';
import { CoMark } from '../Marks';

const HEADERS = ['المعرض', 'المدينة', 'الأسطول', 'الحجوزات', 'GMV', 'التقييم', 'الحالة', ''];

export default function AgenciesTable({ agencies }: { agencies: Agency[] }) {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [pending, start] = useTransition();
  const { show } = useToast();

  const counts = useMemo(
    () => ({
      all: agencies.length,
      active: agencies.filter((a) => a.status === 'active').length,
      suspended: agencies.filter((a) => a.status === 'suspended').length,
    }),
    [agencies],
  );

  // تصفية بالحالة + بحث بالاسم/المدينة/المالك
  const shown = agencies.filter((a) => {
    if (filter !== 'all' && a.status !== filter) return false;
    if (!q) return true;
    const name = L(a.name, 'ar');
    return name.includes(q) || a.city.includes(q) || a.owner.includes(q);
  });

  // تعليق/تفعيل: نقلب الحالة عبر الإجراء ثم نومض تأكيدًا
  function toggle(a: Agency) {
    const next = a.status === 'active' ? 'suspended' : 'active';
    start(() => void (async () => {
      await setAgencyStatusAction(a.id, next);
      show(next === 'suspended' ? `تم تعليق «${L(a.name, 'ar')}»` : `تم تفعيل «${L(a.name, 'ar')}»`);
    })());
  }

  return (
    <Card pad={0} style={{ opacity: pending ? 0.7 : 1, transition: 'opacity .15s ease' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
        <Tabs
          tabs={[{ id: 'all', l: 'الكل' }, { id: 'active', l: 'نشطة' }, { id: 'suspended', l: 'معلّقة' }]}
          value={filter}
          onChange={setFilter}
          counts={counts}
        />
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم المعرض أو المالك" />
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: 'var(--bg)' }}>
            {HEADERS.map((h, i) => (
              <th key={i} style={{ textAlign: 'start', padding: '11px 18px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((a) => {
            const name = L(a.name, 'ar');
            return (
              <tr key={a.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
                <td style={{ padding: '12px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <CoMark name={name} tint={a.tint} size={40} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 14, fontWeight: 600 }}>
                        {name}{a.verified && <AdminIcon name="badge-check" size={14} color="var(--primary)" />}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{a.owner} · انضمّ {a.since}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)' }}>{a.city}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 600 }}>{a.carsCount}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)' }}>{a.trips}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{(a.gmv / 1000).toFixed(1)}k</td>
                <td style={{ padding: '12px 18px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}>
                    <AdminIcon name="star" size={13} color="#F59E0B" fill />{a.rating}
                  </span>
                </td>
                <td style={{ padding: '12px 18px' }}>
                  {a.status === 'active' ? <Pill tone="green" dot>نشط</Pill> : <Pill tone="red" dot>معلّق</Pill>}
                </td>
                <td style={{ padding: '12px 18px', whiteSpace: 'nowrap' }}>
                  <div className="row-actions" style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    <a className="ic-btn" href={`/a/${a.handle}`} target="_blank" rel="noreferrer" title="فتح الصفحة العامة">
                      <AdminIcon name="external" size={15} color="var(--text-2)" />
                    </a>
                    <button className="ic-btn" disabled={pending} title={a.status === 'active' ? 'تعليق' : 'تفعيل'} onClick={() => toggle(a)}>
                      <AdminIcon name={a.status === 'active' ? 'ban' : 'check'} size={15} color={a.status === 'active' ? 'var(--red)' : 'var(--green)'} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
          {shown.length === 0 && (
            <tr><td colSpan={HEADERS.length} style={{ padding: '40px 18px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13.5 }}>لا معارض مطابقة</td></tr>
          )}
        </tbody>
      </table>
    </Card>
  );
}
