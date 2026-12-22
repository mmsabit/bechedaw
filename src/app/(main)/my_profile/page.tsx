import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  MdAdminPanelSettings,
  MdArrowForward,
  MdCheckCircle,
  MdDateRange,
  MdErrorOutline,
  MdHourglassTop,
  MdMail,
  MdPerson,
  MdStorefront,
  MdVerifiedUser,
} from "react-icons/md";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "My Profile",
};

const roleConfig = {
  buyer: {
    label: "Buyer",
    description: "Shop from trusted sellers across the Bechedaw community.",
    icon: MdPerson,
    badgeClass:
      "border-white/20 bg-white/10 text-light-on-secondary",
  },
  seller: {
    label: "Seller",
    description: "Manage your storefront and reach buyers across the marketplace.",
    icon: MdStorefront,
    badgeClass:
      "border-white/20 bg-white/10 text-light-on-secondary",
  },
  admin: {
    label: "Administrator",
    description: "Moderate listings and manage the Bechedaw marketplace.",
    icon: MdAdminPanelSettings,
    badgeClass:
      "border-white/20 bg-white/10 text-light-on-secondary",
  },
} as const;

const sellerApprovalConfig = {
  pending: {
    label: "Pending review",
    description:
      "Our team is reviewing your seller application. You can prepare listings while you wait.",
    icon: MdHourglassTop,
    badgeClass: "border-accent/30 bg-accent-container text-on-accent-container",
    iconClass: "bg-accent-container text-on-accent-container",
  },
  approved: {
    label: "Approved seller",
    description:
      "Your storefront is verified. Buyers can see your listings and place orders.",
    icon: MdCheckCircle,
    badgeClass:
      "border-light-primary/20 bg-light-primary-container text-light-on-primary-container",
    iconClass: "bg-light-primary-container text-light-primary",
  },
  rejected: {
    label: "Approval rejected",
    description:
      "Your seller application needs attention. Review your details or contact support.",
    icon: MdErrorOutline,
    badgeClass: "border-error/20 bg-error/10 text-error",
    iconClass: "bg-error/10 text-error",
  },
} as const;

function formatDate(value?: Date | string | null) {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function MyProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  const user = session.user;
  const roleKey =
    user.role === "admin" || user.role === "seller" ? user.role : "buyer";
  const role = roleConfig[roleKey];
  const RoleIcon = role.icon;
  const isEmailVerified = Boolean(user.emailVerified);

  const sellerApproval =
    sellerApprovalConfig[user.isApprovedseller ?? "pending"];
  const SellerApprovalIcon = sellerApproval.icon;

  const initials = (user.name?.trim() || user.email || "U")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const dashboardHref = `/${roleKey}/dashboard`;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-6">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-label text-label-md uppercase tracking-wider text-light-primary">
              My account
            </p>
            <h1 className="mt-1 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
              My profile
            </h1>
            <p className="mt-1.5 max-w-2xl font-body text-body-lg text-light-on-surface-variant text-pretty">
              View the details linked to your Bechedaw account and marketplace
              status.
            </p>
          </div>
          <span
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 font-label text-label-lg ${
              isEmailVerified
                ? "border-light-primary/20 bg-light-primary-container text-light-on-primary-container"
                : "border-accent/30 bg-accent-container text-on-accent-container"
            }`}
          >
            <MdVerifiedUser className="text-[18px]" aria-hidden="true" />
            <span>{isEmailVerified ? "Verified account" : "Email unverified"}</span>
          </span>
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
              <div className="flex flex-col items-center bg-light-secondary px-6 pb-8 pt-8 text-center text-light-on-secondary">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={`${user.name || "User"}'s profile picture`}
                    width={112}
                    height={112}
                    unoptimized
                    className="h-28 w-28 rounded-full border-4 border-white/20 object-cover"
                  />
                ) : (
                  <span
                    className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/20 bg-white/10 font-headline text-headline-md text-light-on-secondary"
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                )}

                <h2 className="mt-4 font-headline text-headline-md text-light-on-secondary">
                  {user.name?.trim() || "Unnamed user"}
                </h2>
                <p className="mt-1 break-all font-body text-body-md text-light-secondary-container">
                  {user.email}
                </p>

                <span
                  className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-label text-label-sm ${role.badgeClass}`}
                >
                  <RoleIcon className="text-[15px]" aria-hidden="true" />
                  <span>{role.label}</span>
                </span>
              </div>

              <div className="flex flex-col gap-4 p-5">
                <dl className="flex flex-col gap-3 font-body text-label-md">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-1.5 text-light-on-surface-variant">
                      <MdDateRange
                        className="text-[16px] text-light-outline"
                        aria-hidden="true"
                      />
                      <span>Member since</span>
                    </dt>
                    <dd className="text-right font-label text-label-md text-light-on-surface">
                      {formatDate(user.createdAt)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-1.5 text-light-on-surface-variant">
                      <MdVerifiedUser
                        className="text-[16px] text-light-outline"
                        aria-hidden="true"
                      />
                      <span>Email status</span>
                    </dt>
                    <dd>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-label text-label-sm ${
                          isEmailVerified
                            ? "bg-light-primary-container text-light-on-primary-container"
                            : "bg-accent-container text-on-accent-container"
                        }`}
                      >
                        {isEmailVerified ? "Verified" : "Unverified"}
                      </span>
                    </dd>
                  </div>
                  
                </dl>

                <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-4">
                  <Link
                    href={dashboardHref}
                    className="inline-flex items-center justify-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    <span>Go to dashboard</span>
                    <MdArrowForward className="text-[18px]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#featured"
                    className="inline-flex items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    <span>Browse listings</span>
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex flex-col gap-6 lg:col-span-8">
            <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
              <div className="border-b border-light-outline-variant px-5 py-4">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Personal information
                </h2>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  The account details linked to your Bechedaw profile.
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded border border-light-outline-variant bg-light-background p-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-light-primary-container text-light-primary"
                    aria-hidden="true"
                  >
                    <MdPerson className="text-[20px]" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm text-light-outline">
                      Full name
                    </dt>
                    <dd className="mt-0.5 wrap-break-word font-title text-title-md text-light-on-surface">
                      {user.name?.trim() || "Not provided"}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded border border-light-outline-variant bg-light-background p-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-light-secondary-container text-light-on-secondary-container"
                    aria-hidden="true"
                  >
                    <MdMail className="text-[20px]" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm text-light-outline">
                      Email address
                    </dt>
                    <dd className="mt-0.5 break-all font-body text-body-md text-light-on-surface">
                      {user.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded border border-light-outline-variant bg-light-background p-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-accent-container text-on-accent-container"
                    aria-hidden="true"
                  >
                    <RoleIcon className="text-[20px]" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm text-light-outline">
                      Account role
                    </dt>
                    <dd className="mt-0.5 font-title text-title-md text-light-on-surface">
                      {role.label}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded border border-light-outline-variant bg-light-background p-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-light-surface-container text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    <MdVerifiedUser className="text-[20px]" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm text-light-outline">
                      Email verification
                    </dt>
                    <dd className="mt-0.5 font-title text-title-md text-light-on-surface">
                      {isEmailVerified ? "Verified" : "Not verified"}
                    </dd>
                  </div>
                </div>

                

                <div className="flex items-start gap-3 rounded border border-light-outline-variant bg-light-background p-4 sm:col-span-2">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-light-surface-container text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    <MdDateRange className="text-[20px]" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm text-light-outline">
                      Account activity
                    </dt>
                    <dd className="mt-0.5 font-body text-body-md text-light-on-surface">
                      Joined {formatDate(user.createdAt)}
                      {user.updatedAt
                        ? ` · Last updated ${formatDate(user.updatedAt)}`
                        : ""}
                    </dd>
                  </div>
                </div>
              </dl>
            </section>

            <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
              <div className="border-b border-light-outline-variant px-5 py-4">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Marketplace status
                </h2>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Your role and selling access on the marketplace.
                </p>
              </div>

              <div className="flex flex-col gap-4 p-5">
                {roleKey === "seller" ? (
                  <div className="flex flex-wrap items-start justify-between gap-3 rounded border border-light-outline-variant bg-light-background p-4">
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${sellerApproval.iconClass}`}
                        aria-hidden="true"
                      >
                        <SellerApprovalIcon className="text-[22px]" />
                      </span>
                      <div>
                        <p className="font-title text-title-md text-light-on-surface">
                          Seller approval
                        </p>
                        <p className="mt-0.5 max-w-xl font-body text-body-md text-light-on-surface-variant">
                          {sellerApproval.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm ${sellerApproval.badgeClass}`}
                    >
                      <SellerApprovalIcon
                        className="text-[14px]"
                        aria-hidden="true"
                      />
                      <span>{sellerApproval.label}</span>
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-start justify-between gap-3 rounded border border-light-outline-variant bg-light-background p-4">
                    <div className="flex items-start gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-light-primary-container text-light-primary"
                        aria-hidden="true"
                      >
                        <RoleIcon className="text-[22px]" />
                      </span>
                      <div>
                        <p className="font-title text-title-md text-light-on-surface">
                          {role.label} account
                        </p>
                        <p className="mt-0.5 max-w-xl font-body text-body-md text-light-on-surface-variant">
                          {role.description}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-light-primary/20 bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
                      <MdCheckCircle
                        className="text-[14px]"
                        aria-hidden="true"
                      />
                      <span>Active</span>
                    </span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
