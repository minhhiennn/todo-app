"use client";

import { useState } from "react";
import { signOut } from "@/lib/actions/auth-actions";
import { useRouter } from "next/navigation";
import { auth } from "@/utils/auth";
import { Sidebar, Header } from "@/components";
import { categories, todo } from "@/utils/common";
import { useQueryParam } from "@/hooks/use-query-param";

type Session = typeof auth.$Infer.Session;

const MainLayout = ({
  session,
  children,
}: {
  session: Session;
  children: React.ReactNode;
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const router = useRouter();

  const [selectedCategory] = useQueryParam("category", "all");

  const handleSignOut = async () => {
    await signOut();
    router.push("/auth/login");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        session={session}
        totalCount={todo.length}
        selectedCategory={selectedCategory}
        categories={categories}
        router={router}
      />

      {/* Main Content */}
      <main
        className={`${sidebarOpen ? "ml-64" : "ml-20"} flex-1 transition-all duration-300`}
      >
        {/* Header */}
        <Header
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          selectedCategory={selectedCategory}
          handleSignOut={handleSignOut}
          categories={categories}
        />
        {/* Content */}
        <div className="p-6 max-w-5xl">{children}</div>
      </main>
    </div>
  );
};

export default MainLayout;
