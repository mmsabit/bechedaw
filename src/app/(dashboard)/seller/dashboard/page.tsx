import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MdAccountBalanceWallet,
  MdArrowForward,
  MdErrorOutline,
  MdHourglassTop,
  MdInsights,
  MdInventory2,
  MdPayments,
  MdReceiptLong,
  MdStorefront,
  MdVerified,
  MdVisibility,
} from "react-icons/md";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Seller Dashboard",
};

const stats = [
  {
    label: "Active listings",
    value: "8",
    detail: "2 added this week",
    icon: MdInventory2,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Total views",
    value: "1,284",
    detail: "+12.4% from last week",
    icon: MdVisibility,
    iconClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    label: "Pending orders",
    value: "2",
    detail: "1 needs dispatch today",
    icon: MdReceiptLong,
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "This month",
    value: "৳58,400",
    detail: "6 completed sales",
    icon: MdAccountBalanceWallet,
    iconClass: "bg-light-surface-container text-light-on-surface-variant",
  },
];

const recentOrders = [
  {
    id: "#SL-1042",
    item: "iPhone 13 (128GB)",
    buyer: "Farhana Yasmin",
    amount: "৳42,000",
    status: "Awaiting dispatch",
    statusClass: "bg-accent-container text-on-accent-container",
  },
  {
    id: "#SL-1041",
    item: "Gaming Headphones",
    buyer: "Mahmudul Hasan",
    amount: "৳2,200",
    status: "Shipped",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    id: "#SL-1038",
    item: "Wooden Study Table",
    buyer: "Tahmina Akter",
    amount: "৳4,500",
    status: "Completed",
    statusClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
];

const listingPerformance = [
  {
    title: "iPhone 13 (128GB)",
    image: "/images/image_9.png",
    price: "৳42,000",
    views: "486 views",
    saved: "31 saves",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    title: "Canon EOS 200D",
    image: "/images/image_11.png",
    price: "৳38,000",
    views: "312 views",
    saved: "18 saves",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    title: "Wooden Study Table",
    image: "/images/image_13.png",
    price: "৳4,500",
    views: "164 views",
    saved: "9 saves",
    status: "Sold",
    statusClass: "bg-light-surface-container text-light-on-surface-variant",
  },
];

const storeHealth = [
  { label: "Response rate", value: 96, barClass: "bg-light-primary" },
  { label: "On-time dispatch", value: 92, barClass: "bg-light-primary" },
  { label: "Positive reviews", value: 98, barClass: "bg-accent" },
];

export default async function SellerDashboardPage() {
  const user = await requireDashboardRole("seller");
  const approval = user.isApprovedseller ?? "pending";
  const firstName = user.name?.trim().split(/\s+/)[0] || "there";

  const approvalBanner =
    approval === "rejected"
      ? {
          title: "Your seller application needs attention",
          body: "Some details could not be verified. Update your store information or contact support to request another review.",
          wrapperClass: "border-red-200 bg-red-50 text-red-800",
          icon: MdErrorOutline,
        }
      : approval === "pending"
        ? {
            title: "Your seller account is under review",
            body: "You can prepare listings while our team verifies your store. Approval usually takes less than 24 hours.",
            wrapperClass: "border-amber-200 bg-amber-50 text-amber-900",
            icon: MdHourglassTop,
          }
        : {
            title: "Your store is verified",
            body: "Buyers can see the verified badge on your listings and storefront.",
            wrapperClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
            icon: MdVerified,
          };

  const ApprovalBannerIcon = approvalBanner.icon;

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-7">
      <section id="overview" className="flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-label text-label-md uppercase tracking-wider text-light-primary">
              Seller Studio
            </p>
            <h1 className="mt-1 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
              Welcome back, {firstName}.
            </h1>
            <p className="mt-1.5 max-w-2xl font-body text-body-lg text-light-on-surface-variant text-pretty">
              Here is how your storefront is performing and what needs your
              attention today.
            </p>
          </div>
          <Link
            href="/#become-seller"
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdStorefront className="text-[18px]" aria-hidden="true" />
            <span>View storefront</span>
          </Link>
        </div>

        <div
          className={`flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center ${approvalBanner.wrapperClass}`}
          role="status"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/70"
            aria-hidden="true"
          >
            <ApprovalBannerIcon className="text-[22px]" />
          </span>
          <div>
            <h2 className="font-title text-title-md">{approvalBanner.title}</h2>
            <p className="mt-0.5 font-body text-body-md opacity-90">
              {approvalBanner.body}
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Seller summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-lg border border-light-outline-variant bg-light-surface p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${stat.iconClass}`}
                  aria-hidden="true"
                >
                  <Icon className="text-[22px]" />
                </span>
              </div>
              <p className="mt-3 font-body text-label-md text-light-outline">
                {stat.detail}
              </p>
            </article>
          );
        })}
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <section
          id="orders"
          className="rounded-lg border border-light-outline-variant bg-light-surface xl:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Recent orders
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Keep buyers updated as orders move forward.
              </p>
            </div>
            <span className="rounded-full bg-accent-container px-2.5 py-1 font-label text-label-sm text-on-accent-container">
              1 to dispatch
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-outline">
                <tr>
                  <th scope="col" className="px-5 py-3 font-label">
                    Order
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Item
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Buyer
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-label">
                    Amount
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-label-md text-light-on-surface-variant">
                      {order.id}
                    </td>
                    <td className="px-5 py-3.5 font-title text-label-lg text-light-on-surface">
                      {order.item}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                      {order.buyer}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-title text-light-on-surface tabular-nums">
                      {order.amount}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 font-label text-label-sm ${order.statusClass}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="flex flex-col gap-6 xl:col-span-5">
          <section
            id="earnings"
            className="rounded-lg border border-light-outline-variant bg-light-surface p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded bg-light-primary-container text-light-primary"
                  aria-hidden="true"
                >
                  <MdPayments className="text-[20px]" />
                </span>
                <div>
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    Earnings
                  </h2>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    Payout summary
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
                On schedule
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 rounded border border-light-outline-variant bg-light-background p-4">
              <div>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Available balance
                </p>
                <p className="mt-1 font-headline text-headline-md text-light-primary tabular-nums">
                  ৳23,850
                </p>
              </div>
              <div>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Pending clearance
                </p>
                <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
                  ৳12,400
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-light-outline-variant pt-4 font-body text-body-md">
              <span className="text-light-on-surface-variant">
                Next payout
              </span>
              <span className="font-title text-label-lg text-light-on-surface">
                Mon, 28 Dec
              </span>
            </div>
          </section>

          <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded bg-accent-container text-on-accent-container"
                aria-hidden="true"
              >
                <MdInsights className="text-[20px]" />
              </span>
              <div>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Store health
                </h2>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  Last 30 days
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4">
              {storeHealth.map((metric) => (
                <div key={metric.label}>
                  <div className="mb-1.5 flex items-center justify-between gap-2 font-body text-label-md">
                    <span className="text-light-on-surface-variant">
                      {metric.label}
                    </span>
                    <span className="font-title text-light-on-surface tabular-nums">
                      {metric.value}%
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-light-surface-container"
                    role="img"
                    aria-label={`${metric.label}: ${metric.value}%`}
                  >
                    <div
                      className={`h-full rounded-full ${metric.barClass}`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section
        id="listings"
        className="rounded-lg border border-light-outline-variant bg-light-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Listing performance
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              See which items are attracting the most attention.
            </p>
          </div>
          <Link
            href="/#featured"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
          >
            <span>Browse marketplace</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
        </div>

        <ul className="divide-y divide-light-outline-variant">
          {listingPerformance.map((listing) => (
            <li
              key={listing.title}
              className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-title text-title-md text-light-on-surface">
                    {listing.title}
                  </p>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {listing.views} · {listing.saved}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span
                  className={`rounded-full px-2.5 py-1 font-label text-label-sm ${listing.statusClass}`}
                >
                  {listing.status}
                </span>
                <span className="w-24 text-right font-title text-title-md text-light-on-surface tabular-nums">
                  {listing.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
