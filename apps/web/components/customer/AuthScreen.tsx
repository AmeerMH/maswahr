'use client';
/* ============================================================
   مشوار · Customer — sign in (phone → OTP).
   Step 1 collects the full name + Jordan phone; step 2 is a 4-box OTP
   (dev accepts any 4 digits — there's a "fill demo code" shortcut). On
   verify we call the loginAction server action and land on the account.
   ============================================================ */
import { useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button } from '@/components/ui';
import { inputBase } from '@/components/ui';
import { useI18n } from './LangProvider';
import { BackHeader } from './parts';
import { loginAction } from '@/app/app/auth-actions';

export function AuthScreen() {
  const { T } = useI18n();
  const router = useRouter();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [err, setErr] = useState(false);
  const [pending, startTransition] = useTransition();
  const refs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  function setDigit(i: number, v: string) {
    const d = v.replace(/\D/g, '').slice(-1);
    setOtp((p) => { const n = [...p]; n[i] = d; return n; });
    if (d && i < 3) refs[i + 1].current?.focus();
  }
  const otpFull = otp.every((d) => d);

  function verify() {
    setErr(false);
    const code = otp.join('');
    // store the chosen display name for the account header (dev convenience)
    try { if (name.trim()) localStorage.setItem('mishwar.name', name.trim()); } catch { /* ignore */ }
    startTransition(() => void (async () => {
      const res = await loginAction('+962 ' + phone, code);
      if (res.error) { setErr(true); return; }
      router.push('/app/account');
      router.refresh();
    })());
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--surface)' }}>
      <BackHeader title={T('تسجيل الدخول', 'Sign in')} onBack={() => (step === 'otp' ? setStep('phone') : router.back())} />
      <div style={{ flex: 1, overflow: 'auto', padding: '28px 22px' }}>
        <div style={{ width: 60, height: 60, borderRadius: 17, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <Icon name={step === 'phone' ? 'user' : 'message'} size={28} color="#fff" fill={step === 'otp'} />
        </div>

        {step === 'phone' ? <>
          <h1 style={{ fontSize: 23, fontWeight: 800, margin: '0 0 8px' }}>{T('أهلًا بك في مشوار', 'Welcome to Mishwar')}</h1>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 24px' }}>{T('سجّل دخولك لحفظ حجوزاتك ومتابعتها والتواصل مع المعارض.', 'Sign in to save and track your trips and message agencies.')}</p>
          <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>{T('الاسم الكامل', 'Full name')}</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={T('محمد العلي', 'Mohammad Ali')} className="inp" style={{ ...inputBase, marginBottom: 16 }} />
          <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>{T('رقم الجوال', 'Phone number')}</label>
          <div style={{ display: 'flex', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '0 14px', borderRadius: 11, border: '1px solid var(--border-strong)', background: 'var(--bg)', fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>🇯🇴 +962</div>
            <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} placeholder="79 000 0000" dir="ltr" className="inp" style={{ ...inputBase, fontFamily: 'ui-monospace,monospace' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, margin: '14px 0 0', fontSize: 12, color: 'var(--text-3)' }}><Icon name="lock" size={14} color="var(--text-3)" />{T('نرسل لك رمز تحقق عبر رسالة نصية', 'We will text you a verification code')}</div>
        </> : <>
          <h1 style={{ fontSize: 23, fontWeight: 800, margin: '0 0 8px' }}>{T('أدخل رمز التحقق', 'Enter the code')}</h1>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 24px' }}>{T(`أرسلنا رمزًا مكوّنًا من 4 أرقام إلى +962 ${phone}`, `We sent a 4-digit code to +962 ${phone}`)}</p>
          <div style={{ display: 'flex', gap: 12, direction: 'ltr', justifyContent: 'center' }}>
            {otp.map((d, i) => <input key={i} ref={refs[i]} value={d} onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) refs[i - 1].current?.focus(); }} inputMode="numeric" style={{ width: 58, height: 64, textAlign: 'center', fontSize: 26, fontWeight: 800, borderRadius: 14, border: d ? '1.5px solid var(--primary)' : '1.5px solid var(--border-strong)', background: d ? 'var(--primary-tint)' : 'var(--surface)', color: 'var(--text)', outline: 'none' }} />)}
          </div>
          <button onClick={() => setOtp(['1', '2', '3', '4'])} style={{ display: 'block', margin: '22px auto 0', background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>{T('تعبئة رمز تجريبي (1234)', 'Fill demo code (1234)')}</button>
          {err && <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12.5, color: 'var(--red)', fontWeight: 600 }}>{T('رمز غير صحيح، حاول مرة أخرى', 'Invalid code, please try again')}</div>}
          <div style={{ textAlign: 'center', marginTop: 8, fontSize: 12.5, color: 'var(--text-3)' }}>{T('لم يصلك الرمز؟', "Didn't get it?")} <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{T('إعادة الإرسال', 'Resend')}</span></div>
        </>}
      </div>
      <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        {step === 'phone'
          ? <Button size="lg" full disabled={!(name.trim() && phone.length >= 8)} onClick={() => setStep('otp')}>{T('متابعة', 'Continue')}</Button>
          : <Button size="lg" full disabled={!otpFull || pending} onClick={verify}>{T('تأكيد وتسجيل الدخول', 'Verify & sign in')}</Button>}
        {step === 'phone' && <div style={{ textAlign: 'center', marginTop: 12, fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.6 }}>{T('بالمتابعة أنت توافق على الشروط وسياسة الخصوصية', 'By continuing you agree to the Terms and Privacy Policy')}</div>}
      </div>
    </div>
  );
}
