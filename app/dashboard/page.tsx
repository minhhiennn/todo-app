import { getSession } from "@/hooks/get-session";
import { redirect } from "next/navigation";
import Dashboard from "./DashboardPage.server";
import { MainLayout } from "@/components";

export default async function DashboardPage() {
  const session = await getSession();

  // const todos = await getTodos("123");

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <MainLayout session={session}>
      <Dashboard userId={session.user.id} />
    </MainLayout>
  );
}
