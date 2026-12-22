import type { Metadata } from "next";
import Link from "next/link";
import {
  MdCheckCircle,
  MdLocalShipping,
  MdOutlineRadioButtonUnchecked,
  MdReceiptLong,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Order Tracking",
};

const trackedOrder = {
  id: "BD-2841",
  title: "iPhone 13 (128GB)",
  seller: "Tariqul Islam",
  amount: "৳42,000",
  eta: "Arrives Thu, 24 Dec",
  courier: "Bechedaw Express · Tracking BCD-884120",
};

const timeline = [
  { label: "Order placed", detail: "22 Dec, 10:14 AM", done: true },
  { label: "Payment held in escrow", detail: "22 Dec, 10:16 AM", done: true },
  { label: "Seller dispatched", detail: "22 Dec, 4:40 PM", done: true },
  { label: "In transit", detail: "On the way to Dhaka sorting hub", done: true },
  { label: "Out for delivery", detail: "Expected Thu, 24 Dec", done: false },
  { label: "Delivered", detail: "Escrow releases after confirmation", done: false },
];

const otherOrders = [
  {
    id: "BD-2836",
    title: "Wooden Study Table",
    status: "Processing",
    statusClass: "bg-accent-container text-on-accent-container",
    eta: "Dispatching in 1–2 days",
  },
  {
    id: "BD-2819",
    title: "Canon EOS 200D",
    status: "Delivered",
    statusClass: "bg-light-secondary-container text-light-on-secondary-container",
    eta: "Delivered 18 Dec",
  },
];

export default async function BuyerOrderTrackingPage() {
  await requireDashboardRole("buyer");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Buyer Hub"
        title="Order tracking"
        description="Follow your active deliveries and see when escrow will be released."
        action={
          <Link
            href="/buyer/dashboard/order-details"
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdReceiptLong className="text-[18px]" aria-hidden="true" />
            <span>View order details</span>
          </Link>
        }
      />

      <section className="rounded-lg border border-light-outline-variant bg-light-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Current shipment
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Order {trackedOrder.id} · {trackedOrder.seller}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
            <MdLocalShipping className="text-[15px]" aria-hidden="true" />
            <span>In transit</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-[1.1fr_1fr] lg:p-6">
          <div className="flex flex-col gap-4">
            <div className="rounded border border-light-outline-variant bg-light-background p-4">
              <p className="font-title text-title-md text-light-on-surface">
                {trackedOrder.title}
              </p>
              <p className="mt-1 font-body text-label-md text-light-on-surface-variant">
                {trackedOrder.courier}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  {trackedOrder.eta}
                </span>
                <span className="font-headline text-title-lg text-light-primary tabular-nums">
                  {trackedOrder.amount}
                </span>
              </div>
            </div>

            <div className="rounded border border-light-outline-variant bg-light-background p-4">
              <p className="font-title text-label-lg text-light-on-surface">
                Delivery address
              </p>
              <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                House 12, Road 5, Dhanmondi, Dhaka 1205
                <br />
                Farhana Yasmin · +880 17XX-XXXXXX
              </p>
            </div>
          </div>

          <ol className="flex flex-col">
            {timeline.map((step, index) => (
              <li key={step.label} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      step.done
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-surface-container text-light-outline"
                    }`}
                    aria-hidden="true"
                  >
                    {step.done ? (
                      <MdCheckCircle className="text-[18px]" />
                    ) : (
                      <MdOutlineRadioButtonUnchecked className="text-[18px]" />
                    )}
                  </span>
                  {index < timeline.length - 1 ? (
                    <span
                      className={`w-0.5 flex-1 ${
                        step.done ? "bg-light-primary" : "bg-light-outline-variant"
                      }`}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <div className="pb-6">
                  <p
                    className={`font-title text-label-lg ${
                      step.done
                        ? "text-light-on-surface"
                        : "text-light-on-surface-variant"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="font-body text-label-md text-light-outline">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface">
        <div className="border-b border-light-outline-variant px-5 py-4">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Other orders
          </h2>
          <p className="font-body text-label-md text-light-on-surface-variant">
            Recent purchases and their latest tracking status.
          </p>
        </div>

        <ul className="divide-y divide-light-outline-variant">
          {otherOrders.map((order) => (
            <li
              key={order.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  {order.title}
                </p>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Order {order.id} · {order.eta}
                </p>
              </div>
              <span
                className={`w-fit rounded-full px-2.5 py-1 font-label text-label-sm ${order.statusClass}`}
              >
                {order.status}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
