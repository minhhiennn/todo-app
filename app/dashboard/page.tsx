import { getSession } from "@/hooks/get-session";
import { redirect } from "next/navigation";
import Dashboard from "./DashboardPage.server";
import { MainLayout } from "@/components";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const category = params["category"] ?? "all";

  console.log(category);

  return (
    <MainLayout session={session}>
      <Dashboard userId={session.user.id} category={category} />
    </MainLayout>
  );
}
