import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MdArrowForward,
  MdDashboard,
  MdFavoriteBorder,
  MdReceiptLong,
  MdSearch,
  MdVerifiedUser,
} from "react-icons/md";
import SignOutButton from "@/components/SignOutButton";
import { requireDashboardRole } from "@/lib/dashboard-auth";

const buyerNav = [
  { label: "Overview", href: "/buyer/dashboard", icon: MdDashboard, active: true },
  { label: "My Orders", href: "/buyer/dashboard#orders", icon: MdReceiptLong },
  { label: "Saved Items", href: "/buyer/dashboard#saved", icon: MdFavoriteBorder },
];

export default async function BuyerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireDashboardRole("buyer");
  const initial = user.name?.trim().charAt(0).toUpperCase() || "B";

  return (
    <div className="flex min-h-screen flex-col bg-light-background text-light-on-background">
      <div className="bg-light-secondary text-light-on-secondary">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5 font-body text-label-md">
            <MdVerifiedUser className="text-[16px]" aria-hidden="true" />
            <span>Buyer Hub · Every order is protected by escrow</span>
          </p>
          <Link
            href="/#featured"
            className="hidden items-center gap-1 font-label text-label-md text-light-secondary-container transition-colors duration-state-change hover:text-light-on-secondary sm:inline-flex"
          >
            <span>Browse marketplace</span>
            <MdArrowForward className="text-[15px]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Bechedaw home"
            className="shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Image
              src="/images/image_1.png"
              alt="Bechedaw.com — Community Marketplace"
              width={1536}
              height={1024}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <form
            action="/#featured"
            className="hidden max-w-sm flex-1 items-center rounded border border-light-outline-variant bg-light-background p-1 transition-colors duration-state-change focus-within:border-light-primary focus-within:bg-light-surface md:flex"
          >
            <MdSearch
              className="ml-2 mr-1.5 shrink-0 text-[20px] text-light-outline"
              aria-hidden="true"
            />
            <label htmlFor="buyer-header-search" className="sr-only">
              Search listings
            </label>
            <input
              id="buyer-header-search"
              type="search"
              name="q"
              placeholder="Search your next find..."
              className="w-full border-0 bg-transparent px-1 py-1.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:ring-0"
            />
          </form>

          <nav
            aria-label="Buyer dashboard"
            className="ml-auto hidden items-center gap-1 lg:flex"
          >
            {buyerNav.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded px-3 py-2 font-label text-label-lg transition-colors duration-state-change ${
                    link.active
                      ? "bg-light-primary-container text-light-on-primary-container"
                      : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary"
                  }`}
                >
                  <Icon className="text-[18px]" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2.5 border-l border-light-outline-variant pl-3 sm:pl-4 lg:ml-0">
            <div className="hidden items-center gap-2.5 sm:flex">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={`${user.name}'s profile picture`}
                  width={36}
                  height={36}
                  unoptimized
                  className="h-9 w-9 rounded-full border border-light-outline-variant object-cover"
                />
              ) : (
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-light-primary-container font-label text-label-lg text-light-on-primary-container"
                  aria-hidden="true"
                >
                  {initial}
                </span>
              )}
              <span className="hidden min-w-0 flex-col leading-tight xl:flex">
                <span className="max-w-32 truncate font-title text-label-lg text-light-on-surface">
                  {user.name}
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Buyer account
                </span>
              </span>
            </div>
            <SignOutButton
              hideLabel
              label="Sign out"
              className="h-9 w-9 rounded border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            />
          </div>
        </div>

        <nav
          aria-label="Buyer dashboard mobile"
          className="no-scrollbar flex gap-2 overflow-x-auto border-t border-light-outline-variant px-4 py-2.5 sm:px-6 lg:hidden"
        >
          {buyerNav.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-lg transition-colors duration-state-change ${
                  link.active
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary"
                }`}
              >
                <Icon className="text-[16px]" aria-hidden="true" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-light-outline-variant bg-light-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center font-body text-label-md text-light-outline sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 Bechedaw.com · Buyer Hub</p>
          <p>Shop safely with verified sellers and protected payments.</p>
        </div>
      </footer>
    </div>
  );
}
