import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MdAccountBalanceWallet,
  MdDashboard,
  MdErrorOutline,
  MdHourglassTop,
  MdInventory2,
  MdReceiptLong,
  MdStorefront,
  MdVerified,
} from "react-icons/md";
import SignOutButton from "@/components/SignOutButton";
import { requireDashboardRole } from "@/lib/dashboard-auth";

const sellerNav = [
  {
    label: "Overview",
    href: "/seller/dashboard#overview",
    icon: MdDashboard,
    active: true,
  },
  { label: "My Listings", href: "/seller/dashboard#listings", icon: MdInventory2 },
  { label: "Orders", href: "/seller/dashboard#orders", icon: MdReceiptLong },
  {
    label: "Earnings",
    href: "/seller/dashboard#earnings",
    icon: MdAccountBalanceWallet,
  },
  { label: "Storefront", href: "/", icon: MdStorefront },
];

export default async function SellerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireDashboardRole("seller");
  const initial = user.name?.trim().charAt(0).toUpperCase() || "S";
  const approval = user.isApprovedseller ?? "pending";

  const approvalState =
    approval === "accept"
      ? {
          label: "Verified seller",
          description: "Your storefront is live and accepting orders.",
          icon: MdVerified,
          darkClass: "border-emerald-400/30 bg-emerald-400/10 text-emerald-50",
          lightClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
        }
      : approval === "reject"
        ? {
            label: "Approval rejected",
            description: "Review your store details and contact support.",
            icon: MdErrorOutline,
            darkClass: "border-red-400/30 bg-red-400/10 text-red-50",
            lightClass: "border-red-200 bg-red-50 text-red-700",
          }
        : {
            label: "Approval pending",
            description: "Our team is reviewing your seller application.",
            icon: MdHourglassTop,
            darkClass: "border-amber-400/30 bg-amber-400/10 text-amber-50",
            lightClass: "border-amber-200 bg-amber-50 text-amber-800",
          };

  const ApprovalIcon = approvalState.icon;

  return (
    <div className="flex min-h-screen bg-light-background text-light-on-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-light-secondary p-5 text-light-on-secondary lg:flex xl:w-72">
        <Link
          href="/"
          aria-label="Bechedaw home"
          className="inline-flex w-fit items-center rounded bg-light-surface px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Image
            src="/images/image_1.png"
            alt="Bechedaw.com — Community Marketplace"
            width={1536}
            height={1024}
            className="h-9 w-auto object-contain"
          />
        </Link>

        <div className="mt-5 flex items-center gap-2">
          <span className="font-label text-label-md uppercase tracking-wider text-light-secondary-container">
            Seller Studio
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
        </div>

        <nav aria-label="Seller dashboard" className="mt-6 flex flex-col gap-1.5">
          {sellerNav.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={`inline-flex items-center gap-2.5 rounded px-3 py-2.5 font-label text-label-lg transition-colors duration-state-change ${
                  link.active
                    ? "bg-light-primary text-light-on-primary"
                    : "text-light-secondary-container hover:bg-white/10 hover:text-light-on-secondary"
                }`}
              >
                <Icon className="text-[20px]" aria-hidden="true" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          <div
            className={`rounded-lg border p-4 ${approvalState.darkClass}`}
          >
            <p className="flex items-center gap-1.5 font-title text-label-lg">
              <ApprovalIcon className="text-[18px]" aria-hidden="true" />
              <span>{approvalState.label}</span>
            </p>
            <p className="mt-1 font-body text-[12px] leading-4.5 opacity-85">
              {approvalState.description}
            </p>
          </div>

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
                src="/images/image_1.png"
                alt="Bechedaw.com — Community Marketplace"
                width={1536}
                height={1024}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <span
                className={`hidden items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm sm:inline-flex ${approvalState.lightClass}`}
              >
                <ApprovalIcon className="text-[15px]" aria-hidden="true" />
                <span>{approvalState.label}</span>
              </span>
              <SignOutButton
                hideLabel
                label="Sign out"
                className="h-9 w-9 rounded border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
              />
            </div>
          </div>

          <nav
            aria-label="Seller dashboard mobile"
            className="no-scrollbar flex gap-2 overflow-x-auto border-t border-light-outline-variant px-4 py-2.5 sm:px-6"
          >
            {sellerNav.map((link) => {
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

        <header className="sticky top-0 z-30 hidden h-17 items-center justify-between gap-4 border-b border-light-outline-variant bg-light-surface/95 px-6 backdrop-blur sm:px-8 lg:flex">
          <div>
            <p className="font-label text-label-md text-light-outline">
              Seller workspace
            </p>
            <p className="font-title text-title-md text-light-on-surface">
              Dashboard overview
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-label text-label-md ${approvalState.lightClass}`}
            >
              <ApprovalIcon className="text-[16px]" aria-hidden="true" />
              <span>{approvalState.label}</span>
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-light-outline-variant bg-light-surface px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 text-center font-body text-label-md text-light-outline sm:flex-row sm:text-left">
            <p>© 2026 Bechedaw.com · Seller Studio</p>
            <p>Manage listings, orders and payouts in one place.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
