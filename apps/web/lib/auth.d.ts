/* ============================================================
   Module augmentation for NextAuth (Auth.js v5).
   The User / Session / JWT interfaces actually live in @auth/core
   (next-auth just re-exports them), so we must augment THOSE modules for
   the merge to take effect. Teaches TS that our user/session/token carry
   { role, agencyId } (id/name/email already exist on the base User).
   ============================================================ */

declare module '@auth/core/types' {
  interface User {
    role?: string;
    agencyId?: string | null;
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    id?: string;
    role?: string;
    agencyId?: string | null;
  }
}
