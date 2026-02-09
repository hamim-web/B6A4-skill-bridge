import { PrismaClient } from '@prisma/client';

// In a non-production environment, use a global variable to ensure that
// the Prisma client is not re-initialized on every hot reload.
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma;
}

export default prisma;
