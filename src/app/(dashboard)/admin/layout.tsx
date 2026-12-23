import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MdAccountBalanceWallet,
  MdAdminPanelSettings,
  MdCategory,
  MdDashboard,
  MdListAlt,
  MdLocalShipping,
  MdPeopleOutline,
  MdStoreMallDirectory,
} from "react-icons/md";
import DashboardNavLinks from "@/components/dashboard/DashboardNavLinks";
import SignOutButton from "@/components/SignOutButton";
import { requireDashboardRole } from "@/lib/dashboard-auth";

const adminNav = [
  {
    label: "Overview",
    href: "/admin/dashboard",
    icon: <MdDashboard className="text-[20px]" aria-hidden="true" />,
    exact: true,
  },
  {
    label: "User management",
    href: "/admin/dashboard/user-management",
    icon: <MdPeopleOutline className="text-[20px]" aria-hidden="true" />,
  },
  {
    label: "Seller verification",
    href: "/admin/dashboard/seller-verification",
    icon: <MdStoreMallDirectory className="text-[20px]" aria-hidden="true" />,
  },
  {
    label: "Listing verification",
    href: "/admin/dashboard/listing-verification",
    icon: <MdListAlt className="text-[20px]" aria-hidden="true" />,
  },
  {
    label: "Category",
    href: "/admin/dashboard/category",
    icon: <MdCategory className="text-[20px]" aria-hidden="true" />,
    exact: true,
  },
  {
    label: "Order monitoring",
    href: "/admin/dashboard/order-monitoring",
    icon: <MdLocalShipping className="text-[20px]" aria-hidden="true" />,
  },
  {
    label: "Transaction monitoring",
    href: "/admin/dashboard/transaction-monitoring",
    icon: <MdAccountBalanceWallet className="text-[20px]" aria-hidden="true" />,
  },
];

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireDashboardRole("admin");
  const initial = user.name?.trim().charAt(0).toUpperCase() || "A";

  return (
    <div className="flex min-h-screen bg-light-background text-light-on-background">
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col overflow-y-auto bg-light-secondary p-5 text-light-on-secondary lg:flex">
        <Link
          href="/"
          aria-label="Bechedaw home"
          className="inline-flex w-fit items-center rounded bg-light-surface px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Image
            src="/images/Bechedaw.com_Logo.png"
            alt="Bechedaw.com — Community Marketplace"
            width={1536}
            height={1024}
            className="h-9 w-auto object-contain"
          />
        </Link>

        <div className="mt-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MdAdminPanelSettings
              className="text-[20px] text-accent"
              aria-hidden="true"
            />
            <span className="font-label text-label-md uppercase tracking-wider text-light-secondary-container">
              Admin Console
            </span>
          </div>
          
        </div>

        <p className="mt-6 font-label text-label-sm uppercase tracking-wider text-light-secondary-container/70">
          Platform management
        </p>

        <nav
          aria-label="Admin dashboard"
          className="mt-2.5 flex flex-col gap-1.5"
        >
          <DashboardNavLinks
            items={adminNav}
            linkClassName="inline-flex items-center gap-2.5 rounded px-3 py-2.5 font-label text-label-lg transition-colors duration-state-change"
            activeClassName="bg-light-primary text-light-on-primary"
            inactiveClassName="text-light-secondary-container hover:bg-white/10 hover:text-light-on-secondary"
          />
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          

          <div className="flex items-center gap-2.5 border-t border-white/10 pt-4">
            {user.image ? (
              <Image
                src={user.image}
                alt={`${user.name}'s profile picture`}
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 rounded-full border border-white/20 object-cover"
              />
            ) : (
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-label text-label-lg text-light-on-secondary"
                aria-hidden="true"
              >
                {initial}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate font-title text-label-lg text-light-on-secondary">
                {user.name}
              </p>
              <p className="truncate font-body text-label-sm text-light-secondary-container">
                {user.email}
              </p>
            </div>
          </div>

          <SignOutButton
            label="Sign out"
            className="w-full rounded border border-white/15 bg-white/5 px-3 py-2.5 font-label text-label-lg text-light-secondary-container hover:bg-white/10 hover:text-light-on-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 bg-light-secondary text-light-on-secondary lg:hidden">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <Link
              href="/"
              aria-label="Bechedaw home"
              className="inline-flex shrink-0 items-center rounded bg-light-surface px-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Image
                src="/images/Bechedaw.com_Logo.png"
                alt="Bechedaw.com — Community Marketplace"
                width={1536}
                height={1024}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-label text-label-sm text-light-secondary-container sm:inline-flex">
                <MdAdminPanelSettings
                  className="text-[15px] text-accent"
                  aria-hidden="true"
                />
                <span>Admin Console</span>
              </span>
              <SignOutButton
                hideLabel
                label="Sign out of admin console"
                className="h-9 w-9 rounded border border-white/15 bg-white/5 text-light-secondary-container hover:bg-white/10 hover:text-light-on-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>
          </div>

          <nav
            aria-label="Admin dashboard mobile"
            className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-2.5 sm:px-6"
          >
            <DashboardNavLinks
              items={adminNav}
              linkClassName="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-md transition-colors duration-state-change"
              activeClassName="bg-light-primary text-light-on-primary"
              inactiveClassName="bg-white/10 text-light-secondary-container hover:bg-white/15 hover:text-light-on-secondary"
            />
          </nav>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-360">{children}</div>
        </main>

        <footer className="border-t border-light-outline-variant bg-light-surface">
          <div className="mx-auto flex max-w-360 flex-col items-center justify-between gap-2 px-4 py-4 text-center font-body text-label-md text-light-outline sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <p>© 2026 Bechedaw.com · Admin Console</p>
            <p>Role-restricted access · Audit logging enabled</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
