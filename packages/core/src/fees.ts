/* ============================================================
   Platform economics — the small commission and the deposit split.
   The platform takes a 6% service fee; the customer pays a 15% deposit
   online now and the rest on pickup. Verified against the design's worked
   example: rental 88 -> service fee 5 -> total 93 -> deposit 14.
   ============================================================ */

export const SERVICE_FEE_RATE = 0.06; // 6% platform commission (kept small on purpose)
export const DEPOSIT_RATE = 0.15;     // 15% reservation deposit, paid online

export type BookingCosts = {
  rental: number;        // car rental for the chosen duration (from computePrice)
  extras: number;        // add-ons (driver, GPS, child seat, ...)
  delivery: number;      // door delivery fee, if any
  subtotal: number;      // rental + extras + delivery
  serviceFee: number;    // our commission on the subtotal
  total: number;         // what the booking is worth
  deposit: number;       // paid online now
  restOnPickup: number;  // collected by the agency at handover
};

/** Build the full, transparent cost breakdown shown on the payment screen. */
export function bookingCosts(input: {
  rental: number;
  extras?: number;
  delivery?: number;
}): BookingCosts {
  const rental = Math.round(input.rental);
  const extras = Math.round(input.extras ?? 0);
  const delivery = Math.round(input.delivery ?? 0);
  const subtotal = rental + extras + delivery;
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE);
  const total = subtotal + serviceFee;
  const deposit = Math.round(total * DEPOSIT_RATE);
  return { rental, extras, delivery, subtotal, serviceFee, total, deposit, restOnPickup: total - deposit };
}
