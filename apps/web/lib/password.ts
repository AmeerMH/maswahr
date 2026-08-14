/* ============================================================
   Password hashing with node:crypto scrypt — NO native bcrypt dep.
   Shared by lib/auth.ts (verify on login) and prisma/seed.ts (hash demo
   logins) so the formats always match. Stored as "salt:derivedKeyHex".
   ============================================================ */

import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const KEYLEN = 64;

/** Hash a plaintext password into a "salt:hash" string for the DB. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, KEYLEN).toString('hex');
  return `${salt}:${derived}`;
}

/** Constant-time check of a plaintext password against a stored "salt:hash". */
export function verifyPassword(password: string, stored: string | null | undefined): boolean {
  if (!stored) return false;
  const [salt, hashHex] = stored.split(':');
  if (!salt || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const got = scryptSync(password, salt, KEYLEN);
  // Lengths must match before timingSafeEqual or it throws.
  if (expected.length !== got.length) return false;
  return timingSafeEqual(expected, got);
}
