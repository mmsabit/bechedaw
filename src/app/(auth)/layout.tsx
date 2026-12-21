import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Account | Bechedaw.com",
  description: "Sign in or create your Bechedaw.com account.",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      {children}
    </div>
  );
}
