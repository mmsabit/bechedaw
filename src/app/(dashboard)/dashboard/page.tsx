import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function DashboardRedirectPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  const role = session.user.role;

  if (role === "admin" || role === "seller" || role === "buyer") {
    redirect(`/${role}/dashboard`);
  }

  redirect("/");
}
