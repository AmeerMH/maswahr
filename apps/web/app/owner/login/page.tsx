/* ============================================================
   /owner/login — تسجيل دخول المالك (خارج هيكل اللوحة)
   إن كان المالك موقّعًا أصلًا نحوّله مباشرة إلى الطلبات.
   ============================================================ */
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { LoginForm } from '@/components/owner/LoginForm';

export default async function OwnerLoginPage() {
  const user = await currentUser();
  if (user?.role === 'owner') redirect('/owner/requests');
  return <LoginForm />;
}
