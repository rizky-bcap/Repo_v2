// Prisma client singleton
// Will be configured when a database is connected
// For now, the app uses mock data via @/lib/mock-data

// import { PrismaClient } from "@/generated/prisma/client";
//
// const globalForPrisma = globalThis as unknown as {
//   prisma: PrismaClient | undefined;
// };
//
// export const prisma =
//   globalForPrisma.prisma ?? new PrismaClient({ adapter: yourAdapter });
//
// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

export {};
