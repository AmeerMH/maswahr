/* ============================================================
   مشوار · Customer — chat route (server component).
   Resolves the booking (for car + agency) and its stored message thread,
   then renders the interactive chat.
   ============================================================ */
import { notFound } from 'next/navigation';
import { getBooking, listMessages } from '@/lib/data';
import { ChatScreen } from '@/components/customer/ChatScreen';

export default async function ChatPage({ params }: { params: { id: string } }) {
  const booking = await getBooking(params.id).catch(() => null);
  if (!booking) notFound();
  const initial = await listMessages(booking.id).catch(() => []);
  return <ChatScreen agency={booking.agency} car={booking.car} bookingId={booking.id} initial={initial} />;
}
