/* ============================================================
   مشوار · Customer — Account route (server component).
   Reads the signed-in customer (if any) and renders the account screen.
   ============================================================ */
import { currentUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { AccountScreen } from '@/components/customer/AccountScreen';

export default async function AccountPage() {
  const user = await currentUser().catch(() => null);
  // pull the stored phone so the account header shows it
  const row = user?.role === 'customer'
    ? await db.user.findUnique({ where: { id: user.id }, select: { phone: true } }).catch(() => null)
    : null;
  const account = user?.role === 'customer' ? { name: user.name, phone: row?.phone ?? null } : null;
  return <AccountScreen user={account} />;
}
