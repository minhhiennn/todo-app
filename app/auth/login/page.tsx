import Login from "./Login";
import { redirect } from "next/navigation";
import { getSession } from "@/hooks/get-session";

export default async function LoginPage() {
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  return <Login />;
}
