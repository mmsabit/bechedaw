"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MdLogout, MdSync } from "react-icons/md";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

type SignOutButtonProps = {
  className?: string;
  label?: string;
  hideLabel?: boolean;
};

export default function SignOutButton({
  className = "",
  label = "Sign out",
  hideLabel = false,
}: SignOutButtonProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Unable to sign out. Please try again.");
        setIsSigningOut(false);
        return;
      }

      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
      setIsSigningOut(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isSigningOut}
      aria-label={hideLabel ? label : undefined}
      title={hideLabel ? label : undefined}
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-state-change disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {isSigningOut ? (
        <MdSync className="text-[18px] animate-spin" aria-hidden="true" />
      ) : (
        <MdLogout className="text-[18px]" aria-hidden="true" />
      )}
      <span className={hideLabel ? "sr-only" : ""}>{label}</span>
    </button>
  );
}
