'use server';
/* ============================================================
   مشوار · Customer — auth server actions.
   Customer sign-in is phone + OTP (dev accepts any 4-digit code, per the
   auth contract). These wrap NextAuth's server-side signIn/signOut so the
   client login/account screens stay declarative.
   ============================================================ */
import { signIn, signOut } from '@/lib/auth';

/** Sign in a customer by phone + OTP. Returns an error string on failure
 *  (NextAuth throws CredentialsSignin for a bad code). */
export async function loginAction(phone: string, otp: string): Promise<{ error?: string }> {
  try {
    await signIn('credentials', { mode: 'customer', phone, otp, redirect: false });
    return {};
  } catch {
    return { error: 'invalid' };
  }
}

/** Sign the customer out and return to the account tab. */
export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: '/app/account' });
}
