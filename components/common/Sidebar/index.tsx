"use client";

import { auth } from "@/utils/auth";
import { useSearchParams } from "next/navigation";
interface SidebarProps {
  sidebarOpen: boolean;
  session: typeof auth.$Infer.Session;
  totalCount: number;
  selectedCategory: string | undefined;
  categories: { id: string; name: string; icon: string }[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  router: any;
}

const Sidebar = ({
  sidebarOpen,
  session,
  totalCount,
  selectedCategory,
  categories,
  router,
}: SidebarProps) => {
  const params = useSearchParams();

  const setCategory = (category: string) => {
    const newParams = new URLSearchParams(params);
    newParams.set("category", category);

    router.push(`/dashboard?${newParams.toString()}`);
  };

  return (
    <aside
      className={`${sidebarOpen ? "w-64" : "w-20"} bg-white border-r border-border flex flex-col transition-all duration-300 fixed h-full z-20`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/30">
            <svg
              className="w-5 h-5 text-white"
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
          {sidebarOpen && (
            <div>
              <h1 className="font-bold text-foreground text-lg">TaskFlow</h1>
              <p className="text-xs text-muted-foreground">Task Manager</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <div className="mb-4">
          {sidebarOpen && (
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
              Categories
            </p>
          )}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setCategory(category.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                selectedCategory === category.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              {sidebarOpen && (
                <span className="font-medium text-sm">{category.name}</span>
              )}
              {sidebarOpen && category.id === "all" && (
                <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-linear-to-br from-primary to-primary/80 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {session.user?.name?.[0] || session.user?.email?.[0] || "U"}
          </div>
          {sidebarOpen && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm truncate">
                {session.user?.name || "User"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {session.user?.email}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
