import { getSession } from "@/hooks/get-session";
import { redirect } from "next/navigation";
import Dashboard from "./DashboardPage";
import { MainLayout } from "@/components";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <MainLayout session={session}>
      <Dashboard />
    </MainLayout>
  );
}
