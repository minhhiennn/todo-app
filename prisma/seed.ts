import { prisma } from "@/lib/prisma";

async function main() {
  const userId = "lxRZQHdiELtBggR5Liu70uwxNzx6SMab";

  const result = await prisma.todo.createMany({
    data: [
      {
        title: "Learn Next.js App Router",
        completed: false,
        category: "study",
        userId,
      },
      {
        title: "Build Todo API with Prisma",
        completed: false,
        category: "personal",
        userId,
      },
      {
        title: "Implement login with BetterAuth",
        completed: true,
        category: "personal",
        userId,
      },
      {
        title: "Write documentation for project",
        completed: false,
        category: "personal",
        userId,
      },
      {
        title: "Refactor dashboard layout",
        completed: false,
        category: "personal",
        userId,
      },
      {
        title: "Fix authentication bug",
        completed: true,
        category: "work",
        userId,
      },
      {
        title: "Add category filter to todo list",
        completed: false,
        category: "work",
        userId,
      },
      {
        title: "Research React Server Components",
        completed: false,
        category: "personal",
        userId,
      },
      {
        title: "Clean up unused components",
        completed: true,
        category: "work",
        userId,
      },
      {
        title: "Prepare demo for client",
        completed: false,
        category: "work",
        userId,
      },
    ],
  });

  console.log(result);

  console.log("Seed data inserted 🌱");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
