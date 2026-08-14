'use server';
/* ============================================================
   تسجيل دخول المشرف — Server Action
   يستدعي signIn (Credentials, mode=admin) بالبريد + كلمة المرور. عند النجاح
   يُعيد التوجيه إلى /admin؛ عند الفشل يُعيد رسالة للعرض في النموذج.
   ============================================================ */
import { signIn } from '@/lib/auth';

export type LoginState = { error?: string };

export async function adminLogin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) return { error: 'أدخل البريد وكلمة المرور' };

  try {
    await signIn('credentials', { mode: 'admin', email, password, redirectTo: '/admin' });
    return {};
  } catch (e) {
    // next-auth يرمي redirect كـ throw متعمّد — مرّره كما هو.
    if (e && typeof e === 'object' && 'digest' in e && String((e as { digest: unknown }).digest).startsWith('NEXT_REDIRECT')) {
      throw e;
    }
    return { error: 'بيانات الدخول غير صحيحة' };
  }
}
