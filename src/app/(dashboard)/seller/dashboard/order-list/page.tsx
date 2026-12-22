import type { Metadata } from "next";
import Link from "next/link";
import {
  MdArrowForward,
  MdCheckCircle,
  MdLocalShipping,
  MdPendingActions,
  MdReceiptLong,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Order List",
};

const stats = [
  {
    label: "Total orders",
    value: "24",
    detail: "Across all time",
    icon: MdReceiptLong,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Awaiting dispatch",
    value: "1",
    detail: "Needs action today",
    icon: MdPendingActions,
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "In transit",
    value: "3",
    detail: "With delivery partners",
    icon: MdLocalShipping,
    iconClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    label: "Completed",
    value: "19",
    detail: "6 this month",
    icon: MdCheckCircle,
    iconClass: "bg-light-surface-container text-light-on-surface-variant",
  },
];

const orders = [
  {
    id: "#SL-1042",
    item: "iPhone 13 (128GB)",
    buyer: "Farhana Yasmin",
    date: "22 Dec 2026",
    amount: "৳42,000",
    status: "Awaiting dispatch",
    statusClass: "bg-accent-container text-on-accent-container",
  },
  {
    id: "#SL-1041",
    item: "Gaming Headphones",
    buyer: "Mahmudul Hasan",
    date: "21 Dec 2026",
    amount: "৳2,200",
    status: "Shipped",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    id: "#SL-1040",
    item: "Canon EOS 200D",
    buyer: "Samira Chowdhury",
    date: "20 Dec 2026",
    amount: "৳38,000",
    status: "In transit",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    id: "#SL-1038",
    item: "Wooden Study Table",
    buyer: "Tahmina Akter",
    date: "18 Dec 2026",
    amount: "৳4,500",
    status: "Completed",
    statusClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
];

export default async function SellerOrderListPage() {
  await requireDashboardRole("seller");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Seller Studio"
        title="Order list"
        description="See every order placed with your storefront and its current status."
        action={
          <Link
            href="/seller/dashboard/process-orders"
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <span>Process orders</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
        }
      />

      <section
        aria-label="Order summary"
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

      <section className="rounded-lg border border-light-outline-variant bg-light-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              All orders
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Newest orders first.
            </p>
          </div>
          <span className="rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
            24 total
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-outline">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">Order</th>
                <th scope="col" className="px-5 py-3 font-label">Item</th>
                <th scope="col" className="px-5 py-3 font-label">Buyer</th>
                <th scope="col" className="px-5 py-3 font-label">Date</th>
                <th scope="col" className="px-5 py-3 text-right font-label">Amount</th>
                <th scope="col" className="px-5 py-3 font-label">Status</th>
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
                    {order.date}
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
    </div>
  );
}
