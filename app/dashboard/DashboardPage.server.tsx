import { getTodos } from "@/utils/todo";
import { Todo } from "@/types";
import ToDoList from "./ToDoList";
import CreateTodoForm from "./CreateTodoForm.server";

export default async function Dashboard({ userId }: { userId: string }) {
  // const [todos, setTodos] = useState<Todo[]>(todo);
  // const [inputValue, setInputValue] = useState("");

  // const addTodo = () => {
  //   if (inputValue.trim() === "") return;

  //   const newTodo: Todo = {
  //     id: Date.now().toString(),
  //     title: inputValue.trim(),
  //     completed: false,
  //     createdAt: new Date(),
  //     // category: selectedCategory !== "all" ? selectedCategory : undefined,
  //   };

  //   setTodos([newTodo, ...todos]);
  //   setInputValue("");
  // };

  // const clearCompleted = () => {
  //   setTodos(todos.filter((todo) => !todo.completed));
  // };

  const todos = await getTodos(userId);

  console.log(todos);

  const completedCount = todos.filter((t: Todo) => t.completed).length;
  const totalCount = todos.length;
  const progress =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalCount}</p>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
              <svg
                className="w-6 h-6 text-success"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {completedCount}
              </p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
              <svg
                className="w-6 h-6 text-warning"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {totalCount - completedCount}
              </p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-border mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-semibold text-foreground">Your Progress</h3>
              <p className="text-sm text-muted-foreground">
                Keep up the great work!
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{progress}%</p>
            </div>
          </div>
          <div className="w-full h-3 bg-border-light rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-primary to-primary/80 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Add Todo */}
      <CreateTodoForm />

      {/* Todo List */}
      <ToDoList todos={todos} />

      {/* Clear Completed Button */}
      {completedCount > 0 && (
        <div className="mt-6 flex justify-center">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-xl transition-all">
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
      )}
    </div>
  );
}
