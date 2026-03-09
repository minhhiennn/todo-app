"use client";

import { useQueryParam } from "@/hooks/use-query-param";
import { Todo } from "@/types";
import { categories } from "@/utils/common";

interface ToDoListProps {
  todos: Todo[];
}

const ToDoList = ({ todos }: ToDoListProps) => {
  const [selectedCategory] = useQueryParam("category", "all");

  const toggleTodo = (id: string) => {};

  const deleteTodo = (id: string) => {};

  const filteredTodos =
    selectedCategory === "all"
      ? todos
      : todos.filter((todo) => todo.category === selectedCategory);

  return (
    <div className="space-y-3">
      {filteredTodos.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-border">
          <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No tasks yet
          </h3>
          <p className="text-muted-foreground">
            Create your first task to get started!
          </p>
        </div>
      ) : (
        filteredTodos.map((todo) => {
          const category = categories.find((c) => c.id === todo.category);
          return (
            <div
              key={todo.id}
              className={`bg-white rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4 group transition-all duration-200 hover:shadow-md ${
                todo.completed ? "opacity-60" : ""
              }`}
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  todo.completed
                    ? "bg-success border-success text-white"
                    : "border-border hover:border-primary"
                }`}
              >
                {todo.completed && (
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p
                  className={`text-foreground text-sm font-medium ${todo.completed ? "line-through text-muted-foreground" : ""}`}
                >
                  {todo.title}
                </p>
                {category && (
                  <span
                    className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-lg text-xs font-medium"
                    style={{
                      backgroundColor: `${category.color}15`,
                      color: category.color,
                    }}
                  >
                    {category.icon} {category.name}
                  </span>
                )}
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="shrink-0 w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ToDoList;
