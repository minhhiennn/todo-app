"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createTodo(
  userId: string,
  category: string | string[],
  formData: FormData,
) {
  const title = formData.get("title") as string;

  await prisma.todo.create({
    data: {
      title,
      userId,
      category,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteTodo(id: string) {
  await prisma.todo.delete({
    where: {
      id: id,
    },
  });

  revalidatePath("/dashboard");
}

export async function toggleTodo(id: string) {
  const todo = await prisma.todo.findUnique({
    where: {
      id: id,
    },
  });

  if (!todo) {
    return;
  }

  await prisma.todo.update({
    where: {
      id: id,
    },
    data: {
      completed: !todo.completed,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteTodos(ids: string[]) {
  await prisma.todo.deleteMany({
    where: {
      id: {
        in: ids,
      },
    },
  });

  revalidatePath("/dashboard");
}
