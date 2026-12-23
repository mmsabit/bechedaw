import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MdArrowForward,
  MdDashboard,
  MdFavoriteBorder,
  MdLocalShipping,
  MdReceiptLong,
  MdVerifiedUser,
} from "react-icons/md";
import DashboardNavLinks from "@/components/dashboard/DashboardNavLinks";
import SignOutButton from "@/components/SignOutButton";
import { requireDashboardRole } from "@/lib/dashboard-auth";

const buyerNav = [
  {
    label: "Overview",
    href: "/buyer/dashboard",
    icon: <MdDashboard className="text-[20px]" aria-hidden="true" />,
    exact: true,
  },
  {
    label: "Wishlist statistics",
    href: "/buyer/dashboard/wishlist-stats",
    icon: <MdFavoriteBorder className="text-[20px]" aria-hidden="true" />,
  },
  {
    label: "Order tracking",
    href: "/buyer/dashboard/order-tracking",
    icon: <MdLocalShipping className="text-[20px]" aria-hidden="true" />,
  },
  {
    label: "Order details",
    href: "/buyer/dashboard/order-details",
    icon: <MdReceiptLong className="text-[20px]" aria-hidden="true" />,
  },
];

export default async function BuyerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireDashboardRole("buyer");
  const initial = user.name?.trim().charAt(0).toUpperCase() || "B";

  return (
    <div className="flex min-h-screen bg-light-background text-light-on-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-light-secondary p-5 text-light-on-secondary lg:flex xl:w-72">
        <Link
          href="/"
          aria-label="Bechedaw home"
          className="inline-flex w-fit items-center rounded bg-light-surface px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Image
            src="/images/Bechedaw.com_Logo.png"
            alt="Bechedaw.com – Community Marketplace"
            width={1536}
            height={1024}
            className="h-9 w-auto object-contain"
          />
        </Link>

        <div className="mt-5 flex items-center gap-2">
          <MdVerifiedUser
            className="text-[20px] text-accent"
            aria-hidden="true"
          />
          <span className="font-label text-label-md uppercase tracking-wider text-light-secondary-container">
            Buyer Hub
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
        </div>

        <nav
          aria-label="Buyer dashboard"
          className="mt-6 flex flex-col gap-1.5"
        >
          <DashboardNavLinks
            items={buyerNav}
            linkClassName="inline-flex items-center gap-2.5 rounded px-3 py-2.5 font-label text-label-lg transition-colors duration-state-change"
            activeClassName="bg-light-primary text-light-on-primary"
            inactiveClassName="text-light-secondary-container hover:bg-white/10 hover:text-light-on-secondary"
          />
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          <div className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-50">
            <p className="flex items-center gap-1.5 font-title text-label-lg">
              <MdVerifiedUser className="text-[18px]" aria-hidden="true" />
              <span>Buyer protection</span>
            </p>
            <p className="mt-1 font-body text-[12px] leading-4.5 opacity-85">
              Every order is covered by escrow from payment to delivery.
            </p>
          </div>

          <Link
            href="/#featured"
            className="inline-flex items-center justify-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-2.5 font-label text-label-lg text-light-secondary-container hover:bg-white/10 hover:text-light-on-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Browse marketplace</span>
            <MdArrowForward className="text-[16px]" aria-hidden="true" />
          </Link>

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
        <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur lg:hidden">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <Link
              href="/"
              aria-label="Bechedaw home"
              className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <Image
                src="/images/Bechedaw.com_Logo.png"
                alt="Bechedaw.com – Community Marketplace"
                width={1536}
                height={1024}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-label text-label-sm text-emerald-700 sm:inline-flex">
                <MdVerifiedUser className="text-[15px]" aria-hidden="true" />
                <span>Buyer Hub</span>
              </span>
              <SignOutButton
                hideLabel
                label="Sign out"
                className="h-9 w-9 rounded border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
              />
            </div>
          </div>

          <nav
            aria-label="Buyer dashboard mobile"
            className="no-scrollbar flex gap-2 overflow-x-auto border-t border-light-outline-variant px-4 py-2.5 sm:px-6"
          >
            <DashboardNavLinks
              items={buyerNav}
              linkClassName="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-lg transition-colors duration-state-change"
              activeClassName="bg-light-primary text-light-on-primary"
              inactiveClassName="bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary"
            />
          </nav>
        </header>

        <header className="sticky top-0 z-30 hidden h-17 items-center justify-between gap-4 border-b border-light-outline-variant bg-light-surface/95 px-6 backdrop-blur sm:px-8 lg:flex">
          <div>
            <p className="font-label text-label-md text-light-outline">
              Buyer workspace
            </p>
            <p className="font-title text-title-md text-light-on-surface">
              Dashboard
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-label text-label-md text-emerald-700">
            <MdVerifiedUser className="text-[16px]" aria-hidden="true" />
            <span>Escrow protected</span>
          </span>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>

        <footer className="border-t border-light-outline-variant bg-light-surface px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center font-body text-label-md text-light-outline sm:flex-row sm:text-left">
            <p>© 2026 Bechedaw.com – Buyer Hub</p>
            <p>Shop safely with verified sellers and protected payments.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
