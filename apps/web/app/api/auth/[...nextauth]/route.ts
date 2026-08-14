/* NextAuth (Auth.js v5) catch-all route — wires the GET/POST handlers
   exported from lib/auth.ts to /api/auth/*. */
import { handlers } from '@/lib/auth';

export const { GET, POST } = handlers;
