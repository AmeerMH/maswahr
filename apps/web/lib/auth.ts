/* ============================================================
   Authentication — NextAuth / Auth.js v5, JWT sessions (no DB adapter).
   ONE Credentials provider, two sign-in modes:
     • customer  → phone + OTP  (any 4-digit code accepted in dev; the
                    User is upserted by phone with role "customer")
     • owner/admin → email + password (scrypt via node:crypto, no bcrypt)
   The session carries { id, role, name, agencyId }. Surfaces call auth()
   to read it and requireRole() to gate server code.
   ============================================================ */

import NextAuth, { type NextAuthResult } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { db } from './db';
import { verifyPassword } from './password';

/** What our authorize() returns and what we thread through the JWT/session. */
type AppUser = { id: string; role: string; name: string; agencyId: string | null };

// Annotate the result so the inferred type is portable across the monorepo
// (NextAuth v5 otherwise leaks a non-portable path into the .d.ts — TS2742).
const result: NextAuthResult = NextAuth({
  session: { strategy: 'jwt' },
  trustHost: true,
  pages: {
    // Customer login lives at /app/login; owner/admin have their own pages.
    signIn: '/app/login',
  },
  providers: [
    Credentials({
      // Fields cover both modes; `mode` selects which path authorize() takes.
      credentials: {
        mode: {},      // "customer" | "owner" | "admin"
        phone: {},
        otp: {},
        email: {},
        password: {},
      },
      async authorize(raw): Promise<AppUser | null> {
        const mode = String(raw?.mode ?? 'customer');

        // -------- Customer: phone + OTP --------
        if (mode === 'customer') {
          const phone = String(raw?.phone ?? '').trim();
          const otp = String(raw?.otp ?? '').trim();
          // Dev rule: accept any 4-digit OTP. (Real SMS provider plugs in here.)
          if (!phone || !/^\d{4}$/.test(otp)) return null;

          // Upsert the customer by phone so repeat logins reuse the same user.
          const user = await db.user.upsert({
            where: { phone },
            update: {},
            create: { phone, name: `عميل ${phone.slice(-4)}`, role: 'customer', verified: true },
          });
          return { id: user.id, role: user.role, name: user.name, agencyId: user.agencyId };
        }

        // -------- Owner / Admin: email + password --------
        const email = String(raw?.email ?? '').trim().toLowerCase();
        const password = String(raw?.password ?? '');
        if (!email || !password) return null;

        const user = await db.user.findUnique({ where: { email } });
        if (!user || !verifyPassword(password, user.passwordHash)) return null;
        // Only owner/admin accounts sign in by password.
        if (user.role !== 'owner' && user.role !== 'admin') return null;

        return { id: user.id, role: user.role, name: user.name, agencyId: user.agencyId };
      },
    }),
  ],
  callbacks: {
    // On sign-in, copy our fields onto the token; later calls just pass through.
    async jwt({ token, user }) {
      if (user) {
        const u = user as AppUser;
        const t = token as Record<string, unknown>;
        t.id = u.id;
        t.role = u.role;
        t.name = u.name;
        t.agencyId = u.agencyId ?? null;
      }
      return token;
    },
    // Expose the same fields on the session the app reads. We mutate the
    // existing user object (assigning a fresh literal trips the intersection
    // excess-property check NextAuth uses for session.user).
    async session({ session, token }) {
      // Cast through unknown: NextAuth types session.user as an intersection
      // that doesn't structurally overlap our augmented shape.
      const t = token as Record<string, unknown>;
      const u = session.user as unknown as SessionUser;
      u.id = String(t.id ?? '');
      u.role = (t.role as Role) ?? 'customer';
      u.name = String(t.name ?? u.name ?? '');
      u.agencyId = (t.agencyId as string | null) ?? null;
      return session;
    },
  },
});

// Explicit annotations keep the inferred types portable across the monorepo.
export const handlers: NextAuthResult['handlers'] = result.handlers;
export const auth: NextAuthResult['auth'] = result.auth;
export const signIn: NextAuthResult['signIn'] = result.signIn;
export const signOut: NextAuthResult['signOut'] = result.signOut;

/** Roles understood across the app. */
export type Role = 'customer' | 'owner' | 'admin';

/** The shape every surface can rely on from `auth()` once signed in. */
export type SessionUser = {
  id: string;
  role: Role;
  name: string;
  agencyId: string | null;
  email?: string | null;
  image?: string | null;
};

/** Read the signed-in user (typed), or null when there's no session. */
export async function currentUser(): Promise<SessionUser | null> {
  const session = await auth();
  return session?.user ? (session.user as unknown as SessionUser) : null;
}

/**
 * Server-side guard: returns the signed-in user when their role matches,
 * otherwise throws. Use at the top of server actions / route handlers /
 * protected server components. (Pages can also redirect on the throw.)
 */
export async function requireRole(role: Role): Promise<SessionUser> {
  const user = await currentUser();
  if (!user || user.role !== role) {
    throw new Error('UNAUTHORIZED');
  }
  return user;
}
