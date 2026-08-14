/* ============================================================
   مشوار · Customer — confirmation route (server component).
   Reads the freshly-created booking and shows the success screen. `pay`
   (card/cash) comes via the query string so the "due now" framing matches
   what the customer chose.
   ============================================================ */
import { notFound } from 'next/navigation';
import { getBooking } from '@/lib/data';
import { ConfirmScreen } from '@/components/customer/ConfirmScreen';

export default async function ConfirmPage({
  params, searchParams,
}: { params: { id: string }; searchParams: { pay?: string } }) {
  const booking = await getBooking(params.id).catch(() => null);
  if (!booking) notFound();
  const pay = searchParams.pay === 'cash' ? 'cash' : 'card';
  return <ConfirmScreen booking={booking} pay={pay} />;
}
