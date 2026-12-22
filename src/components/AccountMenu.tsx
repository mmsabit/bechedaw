"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  MdDashboard,
  MdKeyboardArrowDown,
  MdLogout,
  MdPerson,
} from "react-icons/md";

type AccountMenuProps = {
  compact?: boolean;
};

export default function AccountMenu({ compact = false }: AccountMenuProps) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  if (!session?.user) {
    return null;
  }

  const name = session.user.name?.trim() || "My account";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  async function handleLogout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setOpen(false);
          router.push("/");
          router.refresh();
        },
      },
    });
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={
          compact
            ? "flex w-full items-center justify-center gap-2 rounded border-t border-light-outline-variant pt-2 font-label text-label-lg text-light-on-surface"
            : "flex items-center gap-2 rounded-full pr-1 font-label text-label-lg text-light-on-surface outline-none transition-colors duration-state-change hover:text-light-primary focus-visible:ring-2 focus-visible:ring-light-primary"
        }
      >
        {session.user.image ? (
          <Image
            src={session.user.image}
            alt={name}
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 rounded-full border border-light-outline-variant object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
          >
            {initials}
          </span>
        )}
        <span className={compact ? "max-w-32 truncate" : "hidden max-w-32 truncate lg:block"}>
          {name}
        </span>
        <MdKeyboardArrowDown
          className={`text-[20px] transition-transform duration-state-change ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className={
            compact
              ? "mt-2 w-full rounded border border-light-outline-variant bg-light-surface p-1.5 shadow-md"
              : "absolute right-0 top-[calc(100%+10px)] w-52 rounded border border-light-outline-variant bg-light-surface p-1.5 shadow-lg"
          }
        >
          <Link
            role="menuitem"
            href="/my_profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded px-3 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
          >
            <MdPerson className="text-[20px]" aria-hidden="true" />
            <span>My Profile</span>
          </Link>
          <Link
            role="menuitem"
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded px-3 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
          >
            <MdDashboard className="text-[20px]" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded px-3 py-2 text-left font-label text-label-lg text-error hover:bg-error/10"
          >
            <MdLogout className="text-[20px]" aria-hidden="true" />
            <span>Log Out</span>
          </button>
        </div>
      )}
    </div>
  );
}
