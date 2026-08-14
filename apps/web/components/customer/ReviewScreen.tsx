'use client';
/* ============================================================
   مشوار · Customer — write a review.
   Star rating with a live label, quick "what stood out" tags, and an
   optional comment. Posts via a server action (creates the review on the
   trip's car) then returns to the booking detail.
   ============================================================ */
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, CarImage } from '@/components/ui';
import { inputBase } from '@/components/ui';
import { AGENCY_BY_ID } from '@maswahr/core';
import type { Booking } from '@/lib/types';
import { useI18n } from './LangProvider';
import { BackHeader } from './parts';
import { submitReviewAction } from '@/app/app/actions';

export function ReviewScreen({ booking }: { booking: Booking }) {
  const { L, T } = useI18n();
  const router = useRouter();
  const car = booking.car;
  const agency = booking.agency ?? AGENCY_BY_ID[car.agencyId];

  const [rating, setRating] = useState(0);
  const [txt, setTxt] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [pending, startTransition] = useTransition();

  const TAGS = [T('نظيفة', 'Clean'), T('تسليم سريع', 'Fast handover'), T('سعر ممتاز', 'Great price'), T('تواصل راقٍ', 'Great comms'), T('كما الوصف', 'As described')];
  const labels = ['', T('سيئة', 'Poor'), T('مقبولة', 'Fair'), T('جيدة', 'Good'), T('ممتازة', 'Great'), T('رائعة!', 'Amazing!')];
  const toggleTag = (tg: string) => setTags((p) => (p.includes(tg) ? p.filter((x) => x !== tg) : [...p, tg]));

  function submit() {
    if (!rating) return;
    // fold the chosen tags into the comment so the agency sees them
    const text = [tags.join(' · '), txt.trim()].filter(Boolean).join(' — ');
    startTransition(() => void (async () => {
      await submitReviewAction({ bookingId: booking.id, carId: car.id, customerName: booking.customerName, rating, text });
      router.back();
      router.refresh();
    })());
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--surface)' }}>
      <BackHeader title={T('أضف تقييمًا', 'Write a review')} onBack={() => router.back()} />
      <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 22 }}>
          <div style={{ width: 64 }}><CarImage car={car} height={44} radius={9} /></div>
          <div><div style={{ fontSize: 15, fontWeight: 700 }}>{L(car.name)}</div><div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{L(agency.name)}</div></div>
        </div>

        <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>{T('كيف كانت تجربتك؟', 'How was your trip?')}</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
            {[1, 2, 3, 4, 5].map((i) => <button key={i} onClick={() => setRating(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, transition: 'transform .1s', transform: rating === i ? 'scale(1.12)' : 'none' }}><Icon name="star" size={40} color={i <= rating ? '#F59E0B' : '#E2E5EA'} fill={i <= rating} /></button>)}
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)', marginTop: 12, height: 20 }}>{labels[rating]}</div>
        </div>

        {rating > 0 && <>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)', marginBottom: 10 }}>{T('شو أكثر إشي عجبك؟', 'What stood out?')}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {TAGS.map((tg) => <button key={tg} onClick={() => toggleTag(tg)} style={{ padding: '8px 14px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, border: tags.includes(tg) ? '1px solid var(--primary)' : '1px solid var(--border-strong)', background: tags.includes(tg) ? 'var(--primary-tint)' : 'var(--surface)', color: tags.includes(tg) ? 'var(--primary)' : 'var(--text-2)' }}>{tg}</button>)}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)', marginBottom: 10 }}>{T('أضف تعليقًا (اختياري)', 'Add a comment (optional)')}</div>
          <textarea value={txt} onChange={(e) => setTxt(e.target.value)} rows={4} placeholder={T('شارك تفاصيل تجربتك مع المعرض…', 'Share details of your experience…')} className="inp" style={{ ...inputBase, resize: 'vertical', lineHeight: 1.6 }} />
        </>}
      </div>
      <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <Button size="lg" full disabled={!rating || pending} onClick={submit}>{T('نشر التقييم', 'Post review')}</Button>
      </div>
    </div>
  );
}
