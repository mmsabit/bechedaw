import type { Metadata } from "next";
import {
  MdAccountBalanceWallet,
  MdLocalShipping,
  MdReceiptLong,
  MdWarningAmber,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Order Monitoring",
};

const stats = [
  {
    label: "Orders today",
    value: "128",
    detail: "+9.4% from yesterday",
    icon: MdReceiptLong,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "In transit",
    value: "342",
    detail: "Across all sellers",
    icon: MdLocalShipping,
    iconClass: "bg-light-secondary text-light-secondary-container",
  },
  {
    label: "In escrow",
    value: "৳4.2L",
    detail: "Protected payments",
    icon: MdAccountBalanceWallet,
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "Delayed",
    value: "7",
    detail: "Past expected delivery",
    icon: MdWarningAmber,
    iconClass: "bg-error/10 text-error",
  },
];

const orders = [
  {
    id: "BD-2841",
    item: "iPhone 13 (128GB)",
    buyer: "Farhana Yasmin",
    seller: "Tariqul Islam",
    amount: "৳42,120",
    status: "In transit",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    updated: "10 min ago",
  },
  {
    id: "SL-1042",
    item: "iPhone 13 (128GB)",
    buyer: "Farhana Yasmin",
    seller: "Tariqul Islam",
    amount: "৳42,000",
    status: "Awaiting dispatch",
    statusClass: "bg-accent-container text-on-accent-container",
    updated: "2 hours ago",
  },
  {
    id: "BD-2836",
    item: "Wooden Study Table",
    buyer: "Tahmina Akter",
    seller: "Rafiq Ahmed",
    amount: "৳4,620",
    status: "Processing",
    statusClass: "bg-accent-container text-on-accent-container",
    updated: "5 hours ago",
  },
  {
    id: "BD-2819",
    item: "Canon EOS 200D",
    buyer: "Samira Chowdhury",
    seller: "Nusrat Jahan",
    amount: "৳38,000",
    status: "Delivered",
    statusClass: "bg-light-secondary-container text-light-on-secondary-container",
    updated: "18 Dec 2026",
  },
];

export default async function AdminOrderMonitoringPage() {
  await requireDashboardRole("admin");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Order monitoring"
        description="Track order volume, deliveries in progress, and delayed shipments across the marketplace."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
            <span
              className="h-2 w-2 rounded-full bg-light-primary"
              aria-hidden="true"
            />
            <span>Live overview</span>
          </span>
        }
      />

      <section
        aria-label="Order monitoring summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]"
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

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Recent orders
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Latest marketplace orders and their delivery status.
            </p>
          </div>
          <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
            Updated live
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">Order</th>
                <th scope="col" className="px-5 py-3 font-label">Item</th>
                <th scope="col" className="px-5 py-3 font-label">Buyer</th>
                <th scope="col" className="px-5 py-3 font-label">Seller</th>
                <th scope="col" className="px-5 py-3 text-right font-label">Amount</th>
                <th scope="col" className="px-5 py-3 font-label">Status</th>
                <th scope="col" className="px-5 py-3 font-label">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {orders.map((order) => (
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
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {order.seller}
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
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {order.updated}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
