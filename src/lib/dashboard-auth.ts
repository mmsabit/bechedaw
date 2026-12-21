import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const DASHBOARD_ROLES = ["buyer", "seller", "admin"] as const;
export type DashboardRole = (typeof DASHBOARD_ROLES)[number];

function isDashboardRole(value: string | undefined): value is DashboardRole {
  return value === "buyer" || value === "seller" || value === "admin";
}

export async function requireDashboardRole(role: DashboardRole) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  const userRole = session.user.role;

  if (userRole !== role) {
    if (isDashboardRole(userRole)) {
      redirect(`/${userRole}/dashboard`);
    }
    redirect("/");
  }

  return session.user;
}
