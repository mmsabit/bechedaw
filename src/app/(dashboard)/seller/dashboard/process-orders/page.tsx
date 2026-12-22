import type { Metadata } from "next";
import Link from "next/link";
import {
  MdArrowForward,
  MdLocalShipping,
  MdPendingActions,
  MdTaskAlt,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Process Orders",
};

const queue = [
  {
    id: "#SL-1042",
    item: "iPhone 13 (128GB)",
    buyer: "Farhana Yasmin",
    amount: "৳42,000",
    address: "Dhanmondi, Dhaka",
    deadline: "Dispatch today",
    status: "Awaiting dispatch",
    statusClass: "bg-accent-container text-on-accent-container",
    nextStep: "Pack the item and mark as dispatched",
  },
  {
    id: "#SL-1040",
    item: "Canon EOS 200D",
    buyer: "Samira Chowdhury",
    amount: "৳38,000",
    address: "Banani, Dhaka",
    deadline: "In transit · arrives 24 Dec",
    status: "In transit",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    nextStep: "Monitor delivery and respond to buyer messages",
  },
];

const workflow = [
  {
    title: "1. Confirm order",
    detail: "Check the item and delivery address before packing.",
    icon: MdTaskAlt,
  },
  {
    title: "2. Pack and dispatch",
    detail: "Hand the parcel to the courier and update the order status.",
    icon: MdPendingActions,
  },
  {
    title: "3. Track delivery",
    detail: "Keep the buyer informed until the order is delivered.",
    icon: MdLocalShipping,
  },
];

export default async function SellerProcessOrdersPage() {
  await requireDashboardRole("seller");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Seller Studio"
        title="Process orders"
        description="Work through orders that need dispatch, packing, or delivery follow-up."
        action={
          <Link
            href="/seller/dashboard/order-list"
            className="inline-flex w-fit items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <span>View order list</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
        }
      />

      <section
        aria-label="Order workflow"
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {workflow.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.title}
              className="rounded-lg border border-light-outline-variant bg-light-surface p-5"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded bg-light-primary-container text-light-primary"
                aria-hidden="true"
              >
                <Icon className="text-[22px]" />
              </span>
              <h2 className="mt-4 font-title text-title-md text-light-on-surface">
                {step.title}
              </h2>
              <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                {step.detail}
              </p>
            </article>
          );
        })}
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Orders to process
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Prioritized by dispatch deadline.
            </p>
          </div>
          <span className="rounded-full bg-accent-container px-2.5 py-1 font-label text-label-sm text-on-accent-container">
            1 awaiting dispatch
          </span>
        </div>

        <ul className="divide-y divide-light-outline-variant">
          {queue.map((order) => (
            <li key={order.id} className="flex flex-col gap-4 px-5 py-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-title text-title-lg text-light-on-surface">
                    {order.item}
                  </p>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    Order {order.id} · {order.buyer} · {order.address}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-label text-label-sm ${order.statusClass}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded border border-light-outline-variant bg-light-background p-4 sm:grid-cols-3">
                <div>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    Amount
                  </p>
                  <p className="mt-0.5 font-title text-title-md text-light-on-surface tabular-nums">
                    {order.amount}
                  </p>
                </div>
                <div>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    Timeline
                  </p>
                  <p className="mt-0.5 font-title text-label-lg text-light-on-surface">
                    {order.deadline}
                  </p>
                </div>
                <div>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    Next step
                  </p>
                  <p className="mt-0.5 font-body text-body-md text-light-on-surface">
                    {order.nextStep}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
