/* ============================================================
   مشوار · Customer — Auth, Booking detail, Chat, Review
   ============================================================ */
const { useState: us3, useRef: ur3, useEffect: ue3 } = React;

// ============================================================
// Auth (phone → OTP)
// ============================================================
function AuthScreen({ onBack, onDone }) {
  const { lang } = useI18n();
  const [step, setStep] = us3('phone');
  const [phone, setPhone] = us3('');
  const [name, setName] = us3('');
  const [otp, setOtp] = us3(['', '', '', '']);
  const refs = [ur3(), ur3(), ur3(), ur3()];
  const T = (a, e) => lang === 'ar' ? a : e;

  function setDigit(i, v) {
    v = v.replace(/\D/g, '').slice(-1);
    setOtp(p => { const n = [...p]; n[i] = v; return n; });
    if (v && i < 3) refs[i + 1].current && refs[i + 1].current.focus();
  }
  const otpFull = otp.every(d => d);

  return <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--surface)' }}>
    <BackHeader title={T('تسجيل الدخول', 'Sign in')} onBack={() => step === 'otp' ? setStep('phone') : onBack()} />
    <div style={{ flex: 1, overflow: 'auto', padding: '28px 22px' }}>
      <div style={{ width: 60, height: 60, borderRadius: 17, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <Icon name={step === 'phone' ? 'user' : 'message'} size={28} color="#fff" fill={step === 'otp'} />
      </div>

      {step === 'phone' ? <>
        <h1 style={{ fontSize: 23, fontWeight: 800, margin: '0 0 8px' }}>{T('أهلًا بك في مشوار', 'Welcome to Mishwar')}</h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 24px' }}>{T('سجّل دخولك لحفظ حجوزاتك ومتابعتها والتواصل مع المعارض.', 'Sign in to save and track your trips and message agencies.')}</p>
        <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>{T('الاسم الكامل', 'Full name')}</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder={T('محمد العلي', 'Mohammad Ali')} style={{ ...inputS, marginBottom: 16 }} />
        <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>{T('رقم الجوال', 'Phone number')}</label>
        <div style={{ display: 'flex', gap: 9 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '0 14px', borderRadius: 11, border: '1px solid var(--border-strong)', background: 'var(--bg)', fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>🇯🇴 +962</div>
          <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))} placeholder="79 000 0000" dir="ltr" style={{ ...inputS, fontFamily: 'ui-monospace,monospace' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, margin: '14px 0 0', fontSize: 12, color: 'var(--text-3)' }}><Icon name="lock" size={14} color="var(--text-3)" />{T('نرسل لك رمز تحقق عبر رسالة نصية', 'We will text you a verification code')}</div>
      </> : <>
        <h1 style={{ fontSize: 23, fontWeight: 800, margin: '0 0 8px' }}>{T('أدخل رمز التحقق', 'Enter the code')}</h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 24px' }}>{T(`أرسلنا رمزًا مكوّنًا من 4 أرقام إلى +962 ${phone}`, `We sent a 4-digit code to +962 ${phone}`)}</p>
        <div style={{ display: 'flex', gap: 12, direction: 'ltr', justifyContent: 'center' }}>
          {otp.map((d, i) => <input key={i} ref={refs[i]} value={d} onChange={e => setDigit(i, e.target.value)} onKeyDown={e => { if (e.key === 'Backspace' && !d && i > 0) refs[i - 1].current.focus(); }} inputMode="numeric" style={{ width: 58, height: 64, textAlign: 'center', fontSize: 26, fontWeight: 800, borderRadius: 14, border: d ? '1.5px solid var(--primary)' : '1.5px solid var(--border-strong)', background: d ? 'var(--primary-tint)' : 'var(--surface)', color: 'var(--text)', outline: 'none' }} />)}
        </div>
        <button onClick={() => setOtp(['1', '2', '3', '4'])} style={{ display: 'block', margin: '22px auto 0', background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>{T('تعبئة رمز تجريبي (1234)', 'Fill demo code (1234)')}</button>
        <div style={{ textAlign: 'center', marginTop: 8, fontSize: 12.5, color: 'var(--text-3)' }}>{T('لم يصلك الرمز؟', "Didn't get it?")} <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{T('إعادة الإرسال', 'Resend')}</span></div>
      </>}
    </div>
    <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
      {step === 'phone'
        ? <Button size="lg" full disabled={!(name.trim() && phone.length >= 8)} onClick={() => setStep('otp')}>{T('متابعة', 'Continue')}</Button>
        : <Button size="lg" full disabled={!otpFull} onClick={() => onDone({ name: name.trim(), phone: '+962 ' + phone })}>{T('تأكيد وتسجيل الدخول', 'Verify & sign in')}</Button>}
      {step === 'phone' && <div style={{ textAlign: 'center', marginTop: 12, fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.6 }}>{T('بالمتابعة أنت توافق على الشروط وسياسة الخصوصية', 'By continuing you agree to the Terms and Privacy Policy')}</div>}
    </div>
  </div>;
}

// ============================================================
// Booking detail
// ============================================================
const BD_STAT = { pending: { k: 'st_pending', c: '#B45309', bg: 'var(--amber-tint)' }, confirmed: { k: 'st_confirmed', c: 'var(--primary)', bg: 'var(--primary-tint)' }, active: { k: 'st_active', c: 'var(--green)', bg: 'var(--green-tint)' }, done: { k: 'st_done', c: 'var(--text-3)', bg: 'var(--bg)' }, cancelled: { k: 'st_cancelled', c: 'var(--red)', bg: 'var(--red-tint)' } };

function BookingDetailScreen({ booking, onBack, onChat, onReview, onCancel, openCar }) {
  const { t, L, lang } = useI18n();
  const T = (a, e) => lang === 'ar' ? a : e;
  const { car, co } = booking;
  const cur = co.cur;
  const s = BD_STAT[booking.status];
  const [cancelOpen, setCancelOpen] = us3(false);
  const isUpcoming = ['pending', 'confirmed'].includes(booking.status);
  const isActive = booking.status === 'active';
  const isDone = booking.status === 'done';
  const total = booking.total || 0;
  const depositDue = booking.depositDue || 0;
  const addr = booking.receive === 'delivery' ? (booking.address || T('موقعك المحدد', 'Your location')) : T('مقرّ المعرض', 'At the agency');

  const Line = ({ k, v, muted, strong }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}><span style={{ fontSize: strong ? 15 : 13, color: muted ? 'var(--text-3)' : 'var(--text-2)', fontWeight: strong ? 700 : 400 }}>{k}</span><span style={{ fontSize: strong ? 16 : 13.5, fontWeight: strong ? 800 : 600, color: muted ? 'var(--green)' : 'var(--text)' }}>{v}</span></div>;

  return <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
    <BackHeader title={T('تفاصيل الحجز', 'Booking details')} onBack={onBack} right={<button onClick={onChat} style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="message" size={18} color="var(--text)" /></button>} />
    <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
      {/* status banner */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, background: s.bg, marginBottom: 16 }}>
        <div style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={isDone ? 'check-circle' : booking.status === 'cancelled' ? 'x-circle' : isActive ? 'key' : 'calendar-check'} size={20} color={s.c} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: s.c }}>{t(s.k)}</div>
          <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{booking.status === 'pending' ? T('بانتظار تأكيد المعرض', 'Waiting for agency confirmation') : booking.status === 'confirmed' ? T('حجزك مؤكّد — جاهز للاستلام', 'Confirmed — ready for pickup') : isActive ? T('السيارة بحوزتك حاليًا', 'The car is currently with you') : isDone ? T('رحلة منتهية', 'Trip completed') : T('تم إلغاء الحجز', 'Booking cancelled')}</div>
        </div>
      </div>

      {/* car */}
      <button onClick={() => openCar(car)} style={{ display: 'flex', gap: 12, padding: 12, width: '100%', textAlign: 'start', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, cursor: 'pointer' }}>
        <div style={{ width: 100, flexShrink: 0 }}><CarImage car={car} height={66} radius={10} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700 }}>{L(car.name)} <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{car.year}</span></div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', margin: '4px 0 7px' }}>{L(co.name)}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{T('عرض السيارة', 'View car')}<Icon name="chevron-left" size={15} color="var(--primary)" style={{ transform: lang === 'en' ? 'rotate(180deg)' : 'none' }} /></div>
        </div>
      </button>

      {/* pickup / return */}
      <div style={{ marginTop: 18 }}><SectionLabel>{t('pickReturn')}</SectionLabel></div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '4px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--green-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="navigation" size={16} color="var(--green)" /></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{t('pickup')}</div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{fmtDay(booking.dt.start, lang)} · {fmtTime(booking.dt.startH || 10)}</div></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--red-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="key" size={16} color="var(--red)" /></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{t('ret')}</div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{fmtDay(booking.dt.end, lang)} · {fmtTime(booking.dt.endH || 10)}</div></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0' }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="map-pin" size={16} color="var(--text-2)" /></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{booking.receive === 'delivery' ? t('delivery') : t('fromBranch')}</div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{addr}</div></div>
          <a href={`https://www.google.com/maps/search/?api=1&query=Amman`} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}><Icon name="navigation" size={14} color="var(--primary)" />{T('الاتجاهات', 'Map')}</span></a>
        </div>
      </div>

      {/* driver */}
      {booking.name && <>
        <div style={{ marginTop: 18 }}><SectionLabel>{t('driverInfo')}</SectionLabel></div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{booking.name.charAt(0)}</div>
          <div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{booking.name}</div><div style={{ fontSize: 12, color: 'var(--text-3)', direction: 'ltr', textAlign: 'start' }}>{booking.phone}</div></div>
        </div>
      </>}

      {/* price */}
      <div style={{ marginTop: 18 }}><SectionLabel>{t('priceDetails')}</SectionLabel></div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
        {booking.rental != null && <Line k={t('rental')} v={`${booking.rental} ${curLabel(cur, lang)}`} />}
        {booking.extrasTotal > 0 && <Line k={t('extras')} v={`${booking.extrasTotal} ${curLabel(cur, lang)}`} />}
        {booking.deliveryFee > 0 && <Line k={t('deliveryFee')} v={`${booking.deliveryFee} ${curLabel(cur, lang)}`} />}
        {booking.serviceFee != null && <Line k={t('serviceFee')} v={`${booking.serviceFee} ${curLabel(cur, lang)}`} />}
        <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
        <Line k={t('total')} v={`${total} ${curLabel(cur, lang)}`} strong />
        {booking.pay === 'card' && depositDue > 0 && <><div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} /><Line k={T('مدفوع (عربون)', 'Paid (deposit)')} v={`${depositDue} ${curLabel(cur, lang)}`} muted /><Line k={t('restOnPickup')} v={`${total - depositDue} ${curLabel(cur, lang)}`} /></>}
      </div>

      {/* support */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16, fontSize: 12.5, color: 'var(--text-3)' }}><Icon name="file-text" size={14} color="var(--text-3)" />{t('bookingNo')}: <b style={{ fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>{booking.id}</b></div>
      <div style={{ height: 8 }} />
    </div>

    {/* actions */}
    <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
      {isDone
        ? (booking.reviewed
          ? <Button variant="secondary" size="lg" full icon="check-circle" disabled>{T('تم تقييم هذه الرحلة', 'You reviewed this trip')}</Button>
          : <Button size="lg" full icon="star" onClick={onReview}>{t('writeReview')}</Button>)
        : booking.status === 'cancelled'
          ? <Button variant="secondary" size="lg" full icon="refresh" onClick={() => openCar(car)}>{T('احجز مرة أخرى', 'Book again')}</Button>
          : <div style={{ display: 'flex', gap: 9 }}>
            <Button variant="whatsapp" icon="whatsapp" style={{ flex: 1 }} onClick={onChat}>{t('chat')}</Button>
            {(isUpcoming || isActive) && <Button variant="secondary" icon="x-circle" onClick={() => setCancelOpen(true)} style={{ color: 'var(--red)', borderColor: 'var(--red-border)' }}>{T('إلغاء', 'Cancel')}</Button>}
          </div>}
    </div>

    {/* cancel sheet */}
    <Sheet open={cancelOpen} onClose={() => setCancelOpen(false)} title={T('إلغاء الحجز', 'Cancel booking')}
      footer={<div style={{ display: 'flex', gap: 10 }}><Button variant="secondary" style={{ flex: 1 }} onClick={() => setCancelOpen(false)}>{T('تراجع', 'Keep')}</Button><Button style={{ flex: 1, background: 'var(--red)', borderColor: 'var(--red)' }} onClick={() => { setCancelOpen(false); onCancel(booking.id); }}>{T('تأكيد الإلغاء', 'Confirm cancel')}</Button></div>}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, padding: '8px 0' }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--red-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="alert-circle" size={28} color="var(--red)" /></div>
        <div style={{ fontSize: 16, fontWeight: 700 }}>{T('متأكد من إلغاء الحجز؟', 'Cancel this booking?')}</div>
        <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>{T('الإلغاء مجاني خلال 24 ساعة من الحجز. بعدها قد يُخصم جزء من العربون حسب سياسة المعرض.', 'Free cancellation within 24h. After that part of the deposit may be charged per agency policy.')}</p>
      </div>
    </Sheet>
  </div>;
}

// ============================================================
// Chat
// ============================================================
function ChatScreen({ co, car, onBack }) {
  const { L, lang } = useI18n();
  const T = (a, e) => lang === 'ar' ? a : e;
  const [msgs, setMsgs] = us3(() => [
    { me: false, txt: T('أهلًا فيك 👋 كيف بقدر أساعدك بخصوص حجزك؟', 'Hi 👋 how can I help with your booking?'), time: '9:32' },
    { me: true, txt: T('مرحبا، بدي أتأكد إذا في توصيل للمطار', 'Hi, do you deliver to the airport?'), time: '9:33' },
    { me: false, txt: T('أكيد، التوصيل للمطار متاح برسوم 12 د.أ. بنوصلك السيارة لصالة القدوم.', 'Yes, airport delivery is available for 12 JOD to the arrivals hall.'), time: '9:34' },
  ]);
  const [txt, setTxt] = us3('');
  const endRef = ur3();
  ue3(() => { endRef.current && endRef.current.scrollIntoView({ block: 'end' }); }, [msgs]);
  const quick = [T('ما هي مواعيد الاستلام؟', 'What are pickup times?'), T('هل السعر قابل للتفاوض؟', 'Is the price negotiable?'), T('شكراً!', 'Thanks!')];
  function send(text) {
    const m = (text != null ? text : txt).trim(); if (!m) return;
    const time = new Date().toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' });
    setMsgs(p => [...p, { me: true, txt: m, time }]); setTxt('');
    setTimeout(() => setMsgs(p => [...p, { me: false, txt: T('تمام، بنرتّبلك ياها 👍', 'Sure, we will arrange it 👍'), time }]), 900);
  }
  return <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
    <BackHeader title={L(co.name)} onBack={onBack} right={<a href={`tel:00962795551200`} style={{ textDecoration: 'none' }}><button style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="phone" size={17} color="var(--text)" /></button></a>} />
    {/* agency mini */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
      <CoAvatar co={co} size={34} radius={9} />
      <div style={{ flex: 1 }}><div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 700 }}>{L(co.name)}{co.verified && <Icon name="badge-check" size={13} color="var(--primary)" />}</div><div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>● {T('متصل الآن', 'Online')}</div></div>
    </div>
    {/* messages */}
    <div style={{ flex: 1, overflow: 'auto', padding: 16, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {car && <div style={{ alignSelf: 'center', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, marginBottom: 4 }}>
        <div style={{ width: 54 }}><CarImage car={car} height={34} radius={7} /></div>
        <span style={{ fontSize: 12, fontWeight: 600 }}>{L(car.name)}</span>
      </div>}
      {msgs.map((m, i) => <div key={i} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '78%' }}>
        <div style={{ padding: '10px 13px', borderRadius: m.me ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: m.me ? 'var(--primary)' : 'var(--surface)', color: m.me ? '#fff' : 'var(--text)', border: m.me ? 'none' : '1px solid var(--border)', fontSize: 13.5, lineHeight: 1.55 }}>{m.txt}</div>
        <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 3, textAlign: m.me ? 'start' : 'end', padding: '0 4px' }}>{m.time}</div>
      </div>)}
      <div ref={endRef} />
    </div>
    {/* quick replies */}
    <div style={{ display: 'flex', gap: 8, padding: '10px 16px 0', overflowX: 'auto', flexShrink: 0 }}>
      {quick.map((q, i) => <button key={i} onClick={() => send(q)} style={{ whiteSpace: 'nowrap', padding: '7px 13px', borderRadius: 999, border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text-2)', fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>{q}</button>)}
    </div>
    {/* input */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
      <input value={txt} onChange={e => setTxt(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send(); }} placeholder={T('اكتب رسالة…', 'Type a message…')} style={{ ...inputS, borderRadius: 999 }} />
      <button onClick={() => send()} disabled={!txt.trim()} style={{ width: 44, height: 44, borderRadius: 999, border: 'none', background: 'var(--primary)', cursor: txt.trim() ? 'pointer' : 'default', opacity: txt.trim() ? 1 : 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name="send" size={19} color="#fff" style={{ transform: lang === 'ar' ? 'scaleX(-1)' : 'none' }} /></button>
    </div>
  </div>;
}

// ============================================================
// Write review
// ============================================================
function ReviewScreen({ booking, onBack, onSubmit }) {
  const { L, lang } = useI18n();
  const T = (a, e) => lang === 'ar' ? a : e;
  const { car, co } = booking;
  const [rating, setRating] = us3(0);
  const [txt, setTxt] = us3('');
  const [tags, setTags] = us3([]);
  const TAGS = [T('نظيفة', 'Clean'), T('تسليم سريع', 'Fast handover'), T('سعر ممتاز', 'Great price'), T('تواصل راقٍ', 'Great comms'), T('كما الوصف', 'As described')];
  const labels = ['', T('سيئة', 'Poor'), T('مقبولة', 'Fair'), T('جيدة', 'Good'), T('ممتازة', 'Great'), T('رائعة!', 'Amazing!')];
  const toggleTag = tg => setTags(p => p.includes(tg) ? p.filter(x => x !== tg) : [...p, tg]);

  return <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--surface)' }}>
    <BackHeader title={T('أضف تقييمًا', 'Write a review')} onBack={onBack} />
    <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 22 }}>
        <div style={{ width: 64 }}><CarImage car={car} height={44} radius={9} /></div>
        <div><div style={{ fontSize: 15, fontWeight: 700 }}>{L(car.name)}</div><div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{L(co.name)}</div></div>
      </div>
      <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>{T('كيف كانت تجربتك؟', 'How was your trip?')}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          {[1, 2, 3, 4, 5].map(i => <button key={i} onClick={() => setRating(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, transition: 'transform .1s', transform: rating === i ? 'scale(1.12)' : 'none' }}><Icon name="star" size={40} color={i <= rating ? '#F59E0B' : '#E2E5EA'} fill={i <= rating} /></button>)}
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)', marginTop: 12, height: 20 }}>{labels[rating]}</div>
      </div>
      {rating > 0 && <>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)', marginBottom: 10 }}>{T('شو أكثر إشي عجبك؟', 'What stood out?')}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {TAGS.map(tg => <button key={tg} onClick={() => toggleTag(tg)} style={{ padding: '8px 14px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, border: tags.includes(tg) ? '1px solid var(--primary)' : '1px solid var(--border-strong)', background: tags.includes(tg) ? 'var(--primary-tint)' : 'var(--surface)', color: tags.includes(tg) ? 'var(--primary)' : 'var(--text-2)' }}>{tg}</button>)}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)', marginBottom: 10 }}>{T('أضف تعليقًا (اختياري)', 'Add a comment (optional)')}</div>
        <textarea value={txt} onChange={e => setTxt(e.target.value)} rows={4} placeholder={T('شارك تفاصيل تجربتك مع المعرض…', 'Share details of your experience…')} style={{ ...inputS, resize: 'vertical', lineHeight: 1.6 }} />
      </>}
    </div>
    <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
      <Button size="lg" full disabled={!rating} onClick={() => onSubmit(booking.id, { rating, txt, tags })}>{T('نشر التقييم', 'Post review')}</Button>
    </div>
  </div>;
}

Object.assign(window, { AuthScreen, BookingDetailScreen, ChatScreen, ReviewScreen });
