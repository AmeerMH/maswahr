'use server';
/* ============================================================
   تسجيل دخول المالك — Server Action
   يستدعي signIn (Credentials, mode=owner) بالبريد + كلمة المرور. عند النجاح
   يُعيد التوجيه إلى الطلبات؛ عند الفشل يُعيد رسالة للعرض في النموذج.
   ============================================================ */
import { signIn } from '@/lib/auth';

export type LoginState = { error?: string };

export async function ownerLogin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) return { error: 'أدخل البريد وكلمة المرور' };

  try {
    // redirectTo يتكفّل بالتحويل بعد نجاح الجلسة.
    await signIn('credentials', { mode: 'owner', email, password, redirectTo: '/owner/requests' });
    return {};
  } catch (e) {
    // next-auth يرمي redirect كـ throw متعمّد — مرّره كما هو.
    if (e && typeof e === 'object' && 'digest' in e && String((e as { digest: unknown }).digest).startsWith('NEXT_REDIRECT')) {
      throw e;
    }
    return { error: 'بيانات الدخول غير صحيحة' };
  }
}
