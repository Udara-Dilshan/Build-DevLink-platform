import type { User } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function getFeaturedDevelopers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 3
  });
}

export async function getDeveloperByUsername(username: string) {
  return prisma.user.findUnique({
    where: { username }
  });
}

export async function getDevelopers(search?: string) {
  const query = search?.trim();

  if (!query) {
    return prisma.user.findMany({
      orderBy: { createdAt: "desc" }
    });
  }

  const containsQuery = `%${query}%`;

  return prisma.$queryRaw<User[]>`
    SELECT *
    FROM "User"
    WHERE "name" ILIKE ${containsQuery}
       OR "username" ILIKE ${containsQuery}
       OR EXISTS (
         SELECT 1
         FROM unnest("skills") AS skill
         WHERE skill ILIKE ${containsQuery}
       )
    ORDER BY "createdAt" DESC
  `;
}
