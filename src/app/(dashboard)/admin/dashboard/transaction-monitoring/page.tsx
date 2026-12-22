import type { Metadata } from "next";
import {
  MdAccountBalanceWallet,
  MdCheckCircle,
  MdHourglassTop,
  MdPayments,
  MdWarningAmber,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Transaction Monitoring",
};

const stats = [
  {
    label: "Volume today",
    value: "৳8.6L",
    detail: "+11.8% from yesterday",
    icon: MdPayments,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Held in escrow",
    value: "৳4.2L",
    detail: "Across 186 orders",
    icon: MdHourglassTop,
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "Released today",
    value: "৳3.9L",
    detail: "112 completed orders",
    icon: MdCheckCircle,
    iconClass: "bg-light-secondary text-light-secondary-container",
  },
  {
    label: "Flagged",
    value: "3",
    detail: "Awaiting manual review",
    icon: MdWarningAmber,
    iconClass: "bg-error/10 text-error",
  },
];

const transactions = [
  {
    id: "TX-90421",
    order: "BD-2841",
    buyer: "Farhana Yasmin",
    seller: "Tariqul Islam",
    amount: "৳42,120",
    method: "Card",
    status: "In escrow",
    statusClass: "bg-accent-container text-on-accent-container",
    date: "22 Dec, 10:16 AM",
  },
  {
    id: "TX-90418",
    order: "BD-2836",
    buyer: "Tahmina Akter",
    seller: "Rafiq Ahmed",
    amount: "৳4,620",
    method: "Mobile wallet",
    status: "In escrow",
    statusClass: "bg-accent-container text-on-accent-container",
    date: "22 Dec, 9:40 AM",
  },
  {
    id: "TX-90399",
    order: "BD-2819",
    buyer: "Samira Chowdhury",
    seller: "Nusrat Jahan",
    amount: "৳38,000",
    method: "Bank transfer",
    status: "Released",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    date: "18 Dec, 4:05 PM",
  },
  {
    id: "TX-90377",
    order: "BD-2807",
    buyer: "Mahmudul Hasan",
    seller: "Ayesha Rahman",
    amount: "৳2,200",
    method: "Card",
    status: "Refunded",
    statusClass: "bg-light-secondary-container text-light-on-secondary-container",
    date: "17 Dec, 1:22 PM",
  },
];

export default async function AdminTransactionMonitoringPage() {
  await requireDashboardRole("admin");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Transaction monitoring"
        description="Monitor escrow payments, payouts, refunds, and flagged transactions in one place."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
            <MdAccountBalanceWallet
              className="text-[18px]"
              aria-hidden="true"
            />
            <span>Escrow enabled</span>
          </span>
        }
      />

      <section
        aria-label="Transaction summary"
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
              Recent transactions
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Latest payment activity across Bechedaw.
            </p>
          </div>
          <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
            All payment methods
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">Transaction</th>
                <th scope="col" className="px-5 py-3 font-label">Order</th>
                <th scope="col" className="px-5 py-3 font-label">Buyer</th>
                <th scope="col" className="px-5 py-3 font-label">Seller</th>
                <th scope="col" className="px-5 py-3 text-right font-label">Amount</th>
                <th scope="col" className="px-5 py-3 font-label">Method</th>
                <th scope="col" className="px-5 py-3 font-label">Status</th>
                <th scope="col" className="px-5 py-3 font-label">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-label-md text-light-on-surface-variant">
                    {transaction.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-label-md text-light-on-surface">
                    {transaction.order}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {transaction.buyer}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {transaction.seller}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right font-title text-light-on-surface tabular-nums">
                    {transaction.amount}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {transaction.method}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 font-label text-label-sm ${transaction.statusClass}`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {transaction.date}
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
