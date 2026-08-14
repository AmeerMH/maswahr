'use client';
/* ============================================================
   مشوار · Customer — chat thread with the agency.
   Renders the booking's message history, a strip of quick replies, and a
   composer. Sending persists via a server action (sender: customer) and
   optimistically shows the bubble; a friendly agency auto-reply follows
   for the demo feel.
   ============================================================ */
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, CoAvatar, CarImage } from '@/components/ui';
import { inputBase } from '@/components/ui';
import type { Agency, Car } from '@maswahr/core';
import type { ChatMessage } from '@/lib/types';
import { useI18n } from './LangProvider';
import { BackHeader } from './parts';
import { sendMessageAction } from '@/app/app/actions';

type Bubble = { me: boolean; txt: string; time: string };

function clock(lang: 'ar' | 'en') {
  return new Date().toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' });
}

export function ChatScreen({ agency, car, bookingId, initial }: {
  agency: Agency; car: Car | null; bookingId: string; initial: ChatMessage[];
}) {
  const { L, lang, T } = useI18n();
  const router = useRouter();

  // seed with the stored thread, or a friendly opener when empty
  const seeded: Bubble[] = initial.length
    ? initial.map((m) => ({ me: m.sender === 'customer', txt: m.text, time: new Date(m.createdAt).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }) }))
    : [
      { me: false, txt: T('أهلًا فيك 👋 كيف بقدر أساعدك بخصوص حجزك؟', 'Hi 👋 how can I help with your booking?'), time: '9:32' },
      { me: true, txt: T('مرحبا، بدي أتأكد إذا في توصيل للمطار', 'Hi, do you deliver to the airport?'), time: '9:33' },
      { me: false, txt: T('أكيد، التوصيل للمطار متاح برسوم 12 د.أ. بنوصلك السيارة لصالة القدوم.', 'Yes, airport delivery is available for 12 JOD to the arrivals hall.'), time: '9:34' },
    ];

  const [msgs, setMsgs] = useState<Bubble[]>(seeded);
  const [txt, setTxt] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [msgs]);

  const quick = [T('ما هي مواعيد الاستلام؟', 'What are pickup times?'), T('هل السعر قابل للتفاوض؟', 'Is the price negotiable?'), T('شكراً!', 'Thanks!')];

  function send(text?: string) {
    const m = (text ?? txt).trim(); if (!m) return;
    const time = clock(lang);
    setMsgs((p) => [...p, { me: true, txt: m, time }]); setTxt('');
    // persist (fire-and-forget; the optimistic bubble already showed)
    sendMessageAction(bookingId, m).catch(() => { /* keep optimistic bubble */ });
    // friendly agency auto-reply for the demo
    setTimeout(() => setMsgs((p) => [...p, { me: false, txt: T('تمام، بنرتّبلك ياها 👍', 'Sure, we will arrange it 👍'), time: clock(lang) }]), 900);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <BackHeader title={L(agency.name)} onBack={() => router.back()} right={
        <a href={`tel:${agency.phone.replace(/\D/g, '')}`} style={{ textDecoration: 'none' }}><button style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="phone" size={17} color="var(--text)" /></button></a>
      } />

      {/* agency mini */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
        <CoAvatar name={agency.name} tint={agency.tint} size={34} radius={9} />
        <div style={{ flex: 1 }}><div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 700 }}>{L(agency.name)}{agency.verified && <Icon name="badge-check" size={13} color="var(--primary)" />}</div><div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>● {T('متصل الآن', 'Online')}</div></div>
      </div>

      {/* messages */}
      <div style={{ flex: 1, overflow: 'auto', padding: 16, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {car && <div style={{ alignSelf: 'center', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, marginBottom: 4 }}>
          <div style={{ width: 54 }}><CarImage car={car} height={34} radius={7} /></div>
          <span style={{ fontSize: 12, fontWeight: 600 }}>{L(car.name)}</span>
        </div>}
        {msgs.map((m, i) => (
          <div key={i} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '78%' }}>
            <div style={{ padding: '10px 13px', borderRadius: m.me ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: m.me ? 'var(--primary)' : 'var(--surface)', color: m.me ? '#fff' : 'var(--text)', border: m.me ? 'none' : '1px solid var(--border)', fontSize: 13.5, lineHeight: 1.55 }}>{m.txt}</div>
            <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 3, textAlign: m.me ? 'start' : 'end', padding: '0 4px' }}>{m.time}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* quick replies */}
      <div style={{ display: 'flex', gap: 8, padding: '10px 16px 0', overflowX: 'auto', flexShrink: 0 }}>
        {quick.map((q, i) => <button key={i} onClick={() => send(q)} style={{ whiteSpace: 'nowrap', padding: '7px 13px', borderRadius: 999, border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text-2)', fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>{q}</button>)}
      </div>

      {/* composer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
        <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(); }} placeholder={T('اكتب رسالة…', 'Type a message…')} className="inp" style={{ ...inputBase, borderRadius: 999 }} />
        <button onClick={() => send()} disabled={!txt.trim()} style={{ width: 44, height: 44, borderRadius: 999, border: 'none', background: 'var(--primary)', cursor: txt.trim() ? 'pointer' : 'default', opacity: txt.trim() ? 1 : 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name="send" size={19} color="#fff" style={{ transform: lang === 'ar' ? 'scaleX(-1)' : 'none' }} /></button>
      </div>
    </div>
  );
}
