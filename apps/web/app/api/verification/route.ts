/* ============================================================
   REST: verification queue (admin).
     PATCH /api/verification  → { id, decision: 'approved'|'rejected' }
   ============================================================ */

import { NextResponse } from 'next/server';
import { decideVerification } from '@/lib/data/verification';

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.id || (body.decision !== 'approved' && body.decision !== 'rejected')) {
    return NextResponse.json(
      { error: "id and decision ('approved'|'rejected') are required" },
      { status: 400 },
    );
  }
  try {
    const row = await decideVerification(body.id, body.decision);
    return NextResponse.json(row);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
