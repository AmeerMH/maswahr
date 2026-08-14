'use client';
/* ============================================================
   مشوار · Customer — Account.
   Signed-in header (or a guest card with a Sign-in CTA), a rewards card,
   language + currency rows, the settings list, and sign-out. Language
   toggles via the LangProvider; sign-out runs a server action.
   ============================================================ */
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, Segmented } from '@/components/ui';
import type { StrKey } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { logoutAction } from '@/app/app/auth-actions';

type AccountUser = { name: string; phone: string | null } | null;

export function AccountScreen({ user }: { user: AccountUser }) {
  const { t, lang, setLang, T } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  // prefer the display name the customer typed at login (dev convenience)
  const [displayName, setDisplayName] = useState(user?.name ?? '');
  useEffect(() => {
    if (user) { try { const n = localStorage.getItem('mishwar.name'); if (n) setDisplayName(n); } catch { /* ignore */ } }
  }, [user]);

  const rows: [StrKey, string][] = [['documents', 'upload'], ['paymentMethods', 'credit-card'], ['rewards', 'gift'], ['help', 'info']];

  function logout() {
    try { localStorage.removeItem('mishwar.name'); } catch { /* ignore */ }
    startTransition(() => void (async () => { await logoutAction(); router.refresh(); })());
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 18px' }}>{t('account')}</h1>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22 }}>{(displayName || '؟').charAt(0)}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 17, fontWeight: 700 }}>{displayName}</div><div style={{ fontSize: 13, color: 'var(--text-3)', direction: 'ltr', textAlign: 'start' }}>{user.phone}</div></div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 700, color: 'var(--green)', background: 'var(--green-tint)', padding: '4px 10px', borderRadius: 999 }}><Icon name="badge-check" size={13} color="var(--green)" />{T('موثّق', 'Verified')}</span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, padding: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16 }}>
            <div style={{ width: 50, height: 50, borderRadius: 999, background: 'var(--bg)', color: 'var(--text-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="user" size={24} color="var(--text-3)" /></div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700 }}>{T('زائر', 'Guest')}</div><div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{T('سجّل الدخول لحفظ حجوزاتك', 'Sign in to save your trips')}</div></div>
            <Button size="sm" icon="log-in" onClick={() => router.push('/app/login')}>{T('دخول', 'Sign in')}</Button>
          </div>
        )}

        {/* rewards card */}
        <div style={{ padding: 16, borderRadius: 16, background: 'linear-gradient(135deg,var(--primary),#1C49B8)', color: '#fff', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Icon name="gift" size={18} color="#fff" /><span style={{ fontSize: 13, fontWeight: 600, opacity: .9 }}>{t('rewards')}</span></div><span style={{ fontSize: 20, fontWeight: 800 }}>240</span></div>
          <div style={{ fontSize: 12, opacity: .85, marginTop: 6 }}>{T('اجمع نقاطًا مع كل حجز واستبدلها بخصومات', 'Earn points on every booking and redeem for discounts')}</div>
        </div>

        {/* language + currency */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderBottom: '1px solid var(--border)' }}>
            <Icon name="globe" size={19} color="var(--text-3)" /><span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{t('language')}</span>
            <Segmented size="sm" options={[{ v: 'ar', l: 'عربي' }, { v: 'en', l: 'EN' }]} value={lang} onChange={(v) => setLang(v as 'ar' | 'en')} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
            <Icon name="credit-card" size={19} color="var(--text-3)" /><span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{t('currency')}</span>
            <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 600 }}>{T('حسب المعرض', 'By agency')}</span>
          </div>
        </div>

        {/* settings list */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
          {rows.map(([k, ic], i) => <button key={k} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'start', padding: 14, background: 'none', border: 'none', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer', color: 'var(--text)' }}><Icon name={ic} size={19} color="var(--text-3)" /><span style={{ flex: 1, fontSize: 14 }}>{t(k)}</span><Icon name="chevron-left" size={18} color="var(--text-3)" style={{ transform: lang === 'en' ? 'rotate(180deg)' : 'none' }} /></button>)}
        </div>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 11.5, color: 'var(--text-3)' }}>{t('appName')} · v1.0</div>
        {user && <button onClick={logout} disabled={pending} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', marginTop: 14, padding: 13, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, cursor: 'pointer', color: 'var(--red)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600 }}><Icon name="logout" size={18} color="var(--red)" />{t('logout')}</button>}
      </div>
    </div>
  );
}
