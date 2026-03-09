import { prisma } from "@/lib/prisma";

export async function getTodos(userId: string) {
  return prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}
