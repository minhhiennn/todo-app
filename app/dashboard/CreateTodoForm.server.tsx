import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

const CreateTodoForm = async () => {
  async function addTodo(formData: FormData) {
    "use server";

    const title = formData.get("title");

    console.log(title);

    // await prisma.todo.create({
    //   data: {
    //     title: String(title),
    //     userId: "123",
    //   },
    // });

    // revalidatePath("/dashboard");
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-border mb-6">
      <form action={addTodo} className="flex gap-3">
        <input
          type="text"
          name="title"
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary bg-background outline-none transition-all text-sm placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Task
        </button>
      </form>
    </div>
  );
};

export default CreateTodoForm;
