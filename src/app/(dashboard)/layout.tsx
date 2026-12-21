import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s · Bechedaw",
  },
  description: "Role-based Bechedaw dashboard for buyers, sellers and admins.",
};

export default function DashboardRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
