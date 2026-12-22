import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowBack,
  MdLocalShipping,
  MdReceiptLong,
  MdShield,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Order Details",
};

const order = {
  id: "BD-2841",
  placed: "22 Dec 2026, 10:14 AM",
  status: "In transit",
  eta: "Arrives Thu, 24 Dec",
  item: {
    title: "iPhone 13 (128GB)",
    image: "/images/image_9.png",
    condition: "Like New",
    category: "Electronics",
    location: "Dhanmondi, Dhaka",
    quantity: 1,
    price: "৳42,000",
  },
  seller: "Tariqul Islam",
  payment: [
    { label: "Item price", value: "৳42,000" },
    { label: "Delivery fee", value: "৳120" },
    { label: "Escrow protection", value: "Included" },
    { label: "Total paid", value: "৳42,120" },
  ],
};

export default async function BuyerOrderDetailsPage() {
  await requireDashboardRole("buyer");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Buyer Hub"
        title={`Order ${order.id}`}
        description="Review the items, payment breakdown, and delivery information for this purchase."
        action={
          <Link
            href="/buyer/dashboard/order-tracking"
            className="inline-flex w-fit items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdArrowBack className="text-[18px]" aria-hidden="true" />
            <span>Back to tracking</span>
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <section className="rounded-lg border border-light-outline-variant bg-light-surface xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Items in this order
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Placed on {order.placed}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
              <MdLocalShipping className="text-[15px]" aria-hidden="true" />
              <span>{order.status}</span>
            </span>
          </div>

          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <Image
              src={order.item.image}
              alt={order.item.title}
              width={112}
              height={112}
              className="h-28 w-28 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="font-headline text-title-lg text-light-on-surface">
                {order.item.title}
              </p>
              <p className="mt-0.5 font-body text-label-md text-light-on-surface-variant">
                {order.item.condition} · {order.item.category} ·{" "}
                {order.item.location}
              </p>
              <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                Seller: {order.seller}
              </p>
              <p className="mt-1 font-body text-label-md text-light-outline">
                Quantity: {order.item.quantity}
              </p>
            </div>
            <span className="font-headline text-title-lg text-light-primary tabular-nums">
              {order.item.price}
            </span>
          </div>

          <div className="border-t border-light-outline-variant px-5 py-4">
            <div className="flex items-center gap-2 rounded border border-light-primary/20 bg-light-primary-container px-4 py-3 text-light-on-primary-container">
              <MdShield className="text-[20px] shrink-0" aria-hidden="true" />
              <p className="font-body text-body-md">
                Your payment is held in escrow until you confirm delivery.
                {" "}
                {order.eta}.
              </p>
            </div>
          </div>
        </section>

        <aside className="flex flex-col gap-6 xl:col-span-4">
          <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <h2 className="flex items-center gap-2 font-headline text-title-lg text-light-on-surface">
              <MdReceiptLong
                className="text-[20px] text-light-primary"
                aria-hidden="true"
              />
              <span>Payment summary</span>
            </h2>
            <dl className="mt-4 flex flex-col gap-3 font-body text-body-md">
              {order.payment.map((row, index) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between gap-3 ${
                    index === order.payment.length - 1
                      ? "border-t border-light-outline-variant pt-3 font-title text-title-md text-light-on-surface"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  <dt>{row.label}</dt>
                  <dd className="tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Delivery details
            </h2>
            <div className="mt-3 flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <p className="font-title text-label-lg text-light-on-surface">
                Farhana Yasmin
              </p>
              <p>House 12, Road 5, Dhanmondi, Dhaka 1205</p>
              <p>+880 17XX-XXXXXX</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
