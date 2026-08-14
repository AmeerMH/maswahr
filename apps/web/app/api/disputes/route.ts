/* ============================================================
   REST: disputes (admin).
     PATCH /api/disputes  → { id, outcome: 'customer'|'agency'|'split' }
   ============================================================ */

import { NextResponse } from 'next/server';
import { resolveDispute, type DisputeOutcome } from '@/lib/data/disputes';

const OUTCOMES: DisputeOutcome[] = ['customer', 'agency', 'split'];

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.id || !OUTCOMES.includes(body.outcome)) {
    return NextResponse.json(
      { error: `id and outcome (${OUTCOMES.join('|')}) are required` },
      { status: 400 },
    );
  }
  try {
    const row = await resolveDispute(body.id, body.outcome);
    return NextResponse.json(row);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
