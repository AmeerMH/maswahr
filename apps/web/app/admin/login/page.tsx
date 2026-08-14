/* ============================================================
   /admin/login — دخول المشرف (خارج مجموعة (console) لتفادي حلقة التحويل).
   إن كان مشرفًا موقّعًا أصلًا نحوّله مباشرة إلى الكونسول.
   ============================================================ */
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { AdminLoginForm } from '@/components/admin/LoginForm';

export default async function AdminLoginPage() {
  const user = await currentUser();
  if (user?.role === 'admin') redirect('/admin');
  return <AdminLoginForm />;
}
