'use client';
/* ============================================================
   التقييمات — قائمة + ردّ المعرض
   ملخّص (متوسط + توزيع نجوم + نسبة الردّ) ثمّ بطاقات تقييم؛ لكلّ تقييم بلا ردّ
   محرّر ردّ ينشر عبر postReviewReply (Server Action). الاسم/التقييم حقيقيّان.
   ============================================================ */
import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Icon, inputBase, useToast } from '@/components/ui';
import { avatarTint } from '../lib';
import { postReviewReply } from '@/app/owner/actions';
import type { ReviewRow } from '@/lib/types';

// ---------- نجوم ملوّنة ----------
function RvStars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1.5 }}>
      {[1, 2, 3, 4, 5].map((i) => <Icon key={i} name="star" size={size} color={i <= value ? '#F5A524' : '#DDE1E8'} fill />)}
    </span>
  );
}

// ---------- ملخّص ----------
function Summary({ reviews }: { reviews: ReviewRow[] }) {
  const total = reviews.length || 1;
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length }));
  const replied = reviews.filter((r) => r.reply).length;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 18, marginBottom: 22 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>{avg.toFixed(1)}</div>
        <div style={{ marginTop: 10 }}><RvStars value={Math.round(avg)} size={18} /></div>
        <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 8 }}>بناءً على {reviews.length} تقييم</div>
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9 }}>
        {dist.map((d) => (
          <div key={d.n} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, width: 30, fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)' }}>{d.n}<Icon name="star" size={11} color="#F5A524" fill /></span>
            <div style={{ flex: 1, height: 8, borderRadius: 999, background: 'var(--bg)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${(d.c / total) * 100}%`, borderRadius: 999, background: '#F5A524', transition: 'width .4s ease' }} />
            </div>
            <span style={{ width: 22, textAlign: 'start', fontSize: 12.5, color: 'var(--text-3)', fontWeight: 600 }}>{d.c}</span>
          </div>
        ))}
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}><span style={{ fontSize: 26, fontWeight: 800 }}>{Math.round((replied / total) * 100)}%</span></div>
          <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>نسبة الردّ على التقييمات</div>
        </div>
        <div style={{ height: 1, background: 'var(--border)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text-2)' }}>
          <Icon name="message-square" size={15} color="var(--text-3)" />ردّيت على {replied} من {reviews.length} — {reviews.length - replied} بانتظار ردّك
        </div>
      </div>
    </div>
  );
}

// ---------- بطاقة تقييم ----------
function Card({ r, carName, agencyName }: { r: ReviewRow; carName: string; agencyName: string }) {
  const [open, setOpen] = useState(false);
  const [txt, setTxt] = useState('');
  const [isPending, startTransition] = useTransition();
  const { show } = useToast();
  const router = useRouter();
  const tint = avatarTint(r.customerName);

  function send() {
    if (!txt.trim()) return;
    startTransition(() => void (async () => {
      try {
        await postReviewReply(r.id, txt.trim());
        show('تم نشر ردّك على التقييم');
        setOpen(false); setTxt('');
        router.refresh();
      } catch { show('تعذّر نشر الردّ'); }
    })());
  }

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ width: 42, height: 42, borderRadius: 999, background: tint, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 17, flexShrink: 0 }}>{r.customerName.trim()[0]}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{r.customerName}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, fontWeight: 600, color: 'var(--green)', background: 'var(--green-tint)', padding: '2px 7px', borderRadius: 999 }}><Icon name="check-circle" size={11} />حجز موثّق</span>
            </div>
            <span style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{new Date(r.createdAt).toLocaleDateString('ar-JO', { day: 'numeric', month: 'long' })}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 6 }}>
            <RvStars value={r.rating} size={14} />
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-2)', fontWeight: 600 }}><Icon name="car-front" size={13} color="var(--text-3)" />{carName}</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text)', lineHeight: 1.65, margin: '10px 0 0' }}>{r.text}</p>

          {/* الردّ المنشور */}
          {r.reply && (
            <div style={{ marginTop: 12, padding: 12, background: 'var(--primary-tint)', borderRadius: 11, borderInlineStart: '3px solid var(--primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                <Icon name="reply" size={13} color="var(--primary)" />
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>ردّ {agencyName}</span>
              </div>
              <p style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>{r.reply}</p>
            </div>
          )}

          {/* محرّر الردّ */}
          {!r.reply && !open && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <Button variant="secondary" size="sm" icon="reply" onClick={() => setOpen(true)}>ردّ</Button>
              <Button variant="ghost" size="sm" icon="flag">إبلاغ</Button>
            </div>
          )}
          {!r.reply && open && (
            <div style={{ marginTop: 12 }}>
              <textarea autoFocus value={txt} onChange={(e) => setTxt(e.target.value)} rows={2} placeholder="اكتب ردًّا لطيفًا للعميل…" className="inp" style={{ ...inputBase, resize: 'vertical', lineHeight: 1.6, fontSize: 13.5 }} />
              <div style={{ display: 'flex', gap: 8, marginTop: 9 }}>
                <Button size="sm" icon="send" onClick={send} disabled={!txt.trim() || isPending}>نشر الردّ</Button>
                <Button variant="ghost" size="sm" onClick={() => { setOpen(false); setTxt(''); }}>إلغاء</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Reviews({ reviews, carNames, agencyName, handle }: {
  reviews: ReviewRow[]; carNames: Record<string, string>; agencyName: string; handle: string;
}) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'replied'>('all');

  const counts = useMemo(() => ({
    all: reviews.length,
    pending: reviews.filter((r) => !r.reply).length,
    replied: reviews.filter((r) => r.reply).length,
  }), [reviews]);

  const shown = reviews.filter((r) => (filter === 'all' ? true : filter === 'pending' ? !r.reply : !!r.reply));
  const tabs: { id: typeof filter; l: string }[] = [{ id: 'all', l: 'الكل' }, { id: 'pending', l: 'بانتظار الردّ' }, { id: 'replied', l: 'تم الردّ' }];

  return (
    <div style={{ padding: 28 }}>
      <Summary reviews={reviews} />

      {/* شريط الأدوات */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'inline-flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 9, padding: 3, gap: 2 }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setFilter(t.id)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
              background: filter === t.id ? 'var(--primary)' : 'transparent', color: filter === t.id ? '#fff' : 'var(--text-2)',
            }}>
              {t.l}<span style={{ fontSize: 11, fontWeight: 700, color: filter === t.id ? '#fff' : 'var(--text-3)', background: filter === t.id ? 'rgba(255,255,255,0.22)' : 'var(--bg)', padding: '1px 7px', borderRadius: 999 }}>{counts[t.id]}</span>
            </button>
          ))}
        </div>
        <Button variant="secondary" size="sm" icon="external" onClick={() => window.open(`/a/${handle}`, '_blank')}>عرض على صفحتي العامة</Button>
      </div>

      {/* القائمة */}
      {shown.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {shown.map((r) => <Card key={r.id} r={r} carName={carNames[r.carId] ?? 'سيارة'} agencyName={agencyName} />)}
        </div>
      ) : (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '60px 20px', textAlign: 'center' }}>
          <Icon name="star" size={28} color="var(--text-3)" style={{ margin: '0 auto 10px' }} fill />
          <div style={{ fontSize: 14, color: 'var(--text-3)' }}>لا تقييمات في هذا التبويب</div>
        </div>
      )}
    </div>
  );
}
