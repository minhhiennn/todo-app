import Register from "./Register";
import { redirect } from "next/navigation";
import { getSession } from "@/hooks/get-session";

export default async function RegisterPage() {
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  return <Register />;
}
