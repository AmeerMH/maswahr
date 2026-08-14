/* ============================================================
   Booking chat messages (server-only) — the customer<->agency thread on a
   booking. Additive to the SPEC data list; the customer Chat screen and the
   owner request detail both read/append here.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapMessage } from './_map';
import type { ChatMessage } from '../types';

/** All messages on a booking, oldest first (chat order). */
export async function listMessages(bookingId: string): Promise<ChatMessage[]> {
  const rows = await db.message.findMany({ where: { bookingId }, orderBy: { createdAt: 'asc' } });
  return rows.map(mapMessage);
}

/** Append a message to a booking thread. */
export async function sendMessage(input: {
  bookingId: string;
  sender: 'customer' | 'agency';
  text: string;
}): Promise<ChatMessage> {
  const row = await db.message.create({ data: input });
  return mapMessage(row);
}
