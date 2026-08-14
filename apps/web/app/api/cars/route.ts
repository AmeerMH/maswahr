/* ============================================================
   REST: cars.
     POST  /api/cars   → owner add/edit a car (id present = edit)
     PATCH /api/cars   → flip availability { id, available }
   Validation is light; the data layer serializes rates/mileage/features.
   ============================================================ */

import { NextResponse } from 'next/server';
import { upsertCar, setCarStatus } from '@/lib/data/cars';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });

  const missing = ['agencyId', 'name', 'category', 'rates'].filter((k) => !body[k]);
  if (missing.length) {
    return NextResponse.json({ error: `Missing fields: ${missing.join(', ')}` }, { status: 400 });
  }
  if (!body.name?.ar || !body.name?.en) {
    return NextResponse.json({ error: 'name.ar and name.en are required' }, { status: 400 });
  }

  try {
    const car = await upsertCar({
      id: body.id,
      agencyId: body.agencyId,
      name: body.name,
      year: Number(body.year) || new Date().getFullYear(),
      category: body.category,
      seats: Number(body.seats) || 5,
      gear: body.gear === 'manual' ? 'manual' : 'auto',
      fuel: body.fuel ?? 'petrol',
      available: body.available !== false,
      features: Array.isArray(body.features) ? body.features : [],
      rates: body.rates,
      deposit: Number(body.deposit) || 0,
      mileage: body.mileage ?? { unlimited: true },
    });
    return NextResponse.json(car, { status: body.id ? 200 : 201 });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.id || typeof body.available !== 'boolean') {
    return NextResponse.json({ error: 'id and boolean available are required' }, { status: 400 });
  }
  try {
    await setCarStatus(body.id, body.available);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
