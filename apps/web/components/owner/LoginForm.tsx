'use client';
/* ============================================================
   تسجيل دخول المالك — النموذج
   بريد + كلمة مرور، يرسل للـ Server Action (mode=owner). يعرض الخطأ إن وُجد.
   نستخدم useFormState/useFormStatus (React 18 + Next 14). حساب تجريبي:
   owner@<handle> / mishwar.
   ============================================================ */
import { useFormState, useFormStatus } from 'react-dom';
import { Button, Field, Input, Icon } from '@/components/ui';
import { ownerLogin, type LoginState } from '@/app/owner/login/login-action';

// زرّ الإرسال — يقرأ حالة الإرسال من سياق النموذج.
function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" full disabled={pending} iconRight="arrow-left">{pending ? 'جارٍ الدخول…' : 'دخول'}</Button>;
}

export function LoginForm() {
  const [state, action] = useFormState<LoginState, FormData>(ownerLogin, {});

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        {/* الشعار */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{ width: 52, height: 52, borderRadius: 13, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="car-front" size={28} color="#fff" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>مشوار · لوحة المعرض</div>
            <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 3 }}>سجّل الدخول لإدارة معرضك</div>
          </div>
        </div>

        <form action={action} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Field label="البريد الإلكتروني" required>
            <Input name="email" type="email" placeholder="owner@elite.rentals" dir="ltr" autoComplete="username" />
          </Field>
          <Field label="كلمة المرور" required>
            <Input name="password" type="password" placeholder="••••••••" dir="ltr" autoComplete="current-password" />
          </Field>

          {state.error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 13px', background: 'var(--red-tint)', border: '1px solid var(--red-border)', borderRadius: 10, fontSize: 12.5, fontWeight: 600, color: 'var(--red)' }}>
              <Icon name="alert-triangle" size={15} color="var(--red)" />{state.error}
            </div>
          )}

          <SubmitButton />

          <div style={{ fontSize: 12, color: 'var(--text-3)', textAlign: 'center', lineHeight: 1.7 }}>
            حساب تجريبي: <span dir="ltr" style={{ fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>owner@elite.rentals</span> · كلمة المرور <span dir="ltr" style={{ fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>mishwar</span>
          </div>
        </form>
      </div>
    </div>
  );
}
