'use client';
/* ============================================================
   مشوار · كونسول الإدارة — طلبات الاعتماد (ماستر-ديتيل، تفاعلي).
   منقول من admin/pages1.jsx. قائمة على اليمين + تفاصيل المتقدّم
   (المالك، الرابط المطلوب، المستندات، ملاحظة) + اعتماد/رفض عبر Server
   Action يزيله من قائمة الانتظار. يستقبل الطلبات المعلّقة من الخادم.
   ============================================================ */
import { useState, useTransition } from 'react';
import type { VerificationRequest } from '@/lib/types';
import { decideVerificationAction } from '@/app/admin/actions';
import { useToast } from '@/components/ui';
import Card from '../Card';
import Pill from '../Pill';
import AdminButton from '../AdminButton';
import AdminIcon from '../AdminIcon';
import { CoMark } from '../Marks';

// لون شعار ثابت مشتقّ من المعرّف (لا يوجد tint في قاعدة البيانات)
const TINTS = ['#2457D6', '#0891B2', '#15803D', '#D97706', '#7C3AED', '#DB2777'];
function tintFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
}

export default function VerificationConsole({ initial }: { initial: VerificationRequest[] }) {
  // نُبقي نسخة محليّة لإزالة المعتمَد/المرفوض فورًا (متفائلة)
  const [queue, setQueue] = useState(initial);
  const [selId, setSelId] = useState<string | null>(initial[0]?.id ?? null);
  const [pending, start] = useTransition();
  const { show } = useToast();
  const sel = queue.find((v) => v.id === selId) ?? null;

  function decide(v: VerificationRequest, ok: boolean) {
    start(() => void (async () => {
      await decideVerificationAction(v.id, ok ? 'approved' : 'rejected');
      const rest = queue.filter((x) => x.id !== v.id);
      setQueue(rest);
      setSelId(rest[0]?.id ?? null);
      show(ok ? `تم اعتماد «${v.agencyName}» ونشر صفحته` : `تم رفض طلب «${v.agencyName}»`);
    })());
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      {/* القائمة (ماستر) */}
      <div style={{ width: 320, flexShrink: 0, borderInlineStart: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '15px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>طلبات الاعتماد</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{queue.length} بانتظار المراجعة</div>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {queue.length ? (
            queue.map((v, i) => (
              <button
                key={v.id}
                onClick={() => setSelId(v.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 11, width: '100%', textAlign: 'start', padding: '13px 18px',
                  border: 'none', borderBottom: i < queue.length - 1 ? '1px solid var(--border)' : 'none',
                  borderInlineEnd: v.id === selId ? '3px solid var(--primary)' : '3px solid transparent',
                  background: v.id === selId ? 'var(--primary-tint)' : 'transparent', cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                <CoMark name={v.agencyName} tint={tintFor(v.id)} size={38} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{v.agencyName}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{v.city} · {v.cars} سيارة</div>
                </div>
              </button>
            ))
          ) : (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-3)' }}>
              <AdminIcon name="check-circle" size={30} color="var(--green)" style={{ marginBottom: 10 }} />
              <div style={{ fontSize: 13.5 }}>لا طلبات معلّقة — أحسنت!</div>
            </div>
          )}
        </div>
      </div>

      {/* التفاصيل (ديتيل) */}
      <div style={{ flex: 1, minWidth: 0, overflow: 'auto', background: 'var(--bg)' }}>
        {sel ? (
          <div style={{ padding: 28, maxWidth: 720 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
              <CoMark name={sel.agencyName} tint={tintFor(sel.id)} size={60} radius={15} />
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: 21, fontWeight: 800, margin: 0 }}>{sel.agencyName}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, fontSize: 13, color: 'var(--text-2)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><AdminIcon name="map-pin" size={14} color="var(--text-3)" />{sel.city}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><AdminIcon name="car" size={14} color="var(--text-3)" />{sel.cars} سيارة</span>
                </div>
              </div>
              <Pill tone="amber" dot>بانتظار المراجعة</Pill>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
              <Card title="بيانات المالك" pad={16}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><AdminIcon name="users" size={16} color="var(--text-3)" /><span style={{ fontSize: 13.5, fontWeight: 600 }}>{sel.owner}</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><AdminIcon name="phone" size={16} color="var(--text-3)" /><span style={{ fontSize: 13.5, direction: 'ltr' }}>{sel.phone}</span></div>
                </div>
              </Card>
              <Card title="الرابط المطلوب" pad={16}>
                <div style={{ fontSize: 13.5, fontFamily: 'ui-monospace,monospace', color: 'var(--primary)', fontWeight: 600 }}>mishwar.app/{sel.agencyName.replace(/\s/g, '-')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 6 }}>يُنشر تلقائيًا عند الاعتماد</div>
              </Card>
            </div>

            <Card title="المستندات المرفقة" desc="راجع كل مستند قبل اتخاذ القرار" pad={0}>
              {sel.docs.map((d, i) => (
                <div key={i} className="row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 18px', borderTop: i ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: d.ok ? 'var(--green-tint)' : 'var(--amber-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <AdminIcon name={d.ok ? 'file-text' : 'alert-triangle'} size={17} color={d.ok ? 'var(--green)' : 'var(--amber)'} />
                  </div>
                  <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600 }}>{d.k}</span>
                  {d.ok ? <Pill tone="green" icon="check">مُرفق</Pill> : <Pill tone="amber">غير مكتمل</Pill>}
                  <button className="ic-btn"><AdminIcon name="eye" size={15} color="var(--text-2)" /></button>
                </div>
              ))}
            </Card>

            {sel.note && (
              <div style={{ marginTop: 16, padding: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, display: 'flex', gap: 10 }}>
                <AdminIcon name="message-square" size={16} color="var(--text-3)" style={{ marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 3 }}>ملاحظة المتقدّم</div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6 }}>{sel.note}</div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              <AdminButton variant="green" size="lg" icon="badge-check" disabled={pending} onClick={() => decide(sel, true)} style={{ flex: 1 }}>اعتماد ونشر المعرض</AdminButton>
              <AdminButton variant="danger" size="lg" icon="x-circle" disabled={pending} onClick={() => decide(sel, false)}>رفض</AdminButton>
              <AdminButton variant="secondary" size="lg" icon="message-square">مراسلة</AdminButton>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-3)', gap: 12 }}>
            <AdminIcon name="check-circle" size={40} color="var(--green)" />
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-2)' }}>كل الطلبات تمّت مراجعتها</div>
          </div>
        )}
      </div>
    </div>
  );
}
