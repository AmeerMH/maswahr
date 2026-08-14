/* Single shared Prisma client. In dev we cache it on globalThis so Next's
   hot-reload doesn't open a new connection on every change. */
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;
