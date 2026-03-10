"use client";

import { deleteTodos } from "@/lib/actions/todo-actions";
import { Todo } from "@/types";

const ClearCompletedButton = ({
  completedCount,
  completedTodos,
}: {
  completedCount: number;
  completedTodos: Todo[];
}) => {
  return (
    <div className="mt-6 flex justify-center">
      <button
        onClick={async () => {
          await deleteTodos(completedTodos.map((t) => t.id));
        }}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-xl transition-all"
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
        Clear {completedCount} completed{" "}
        {completedCount === 1 ? "task" : "tasks"}
      </button>
    </div>
  );
};

export default ClearCompletedButton;
