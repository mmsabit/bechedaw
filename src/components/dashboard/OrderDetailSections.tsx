import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MdArrowForward,
  MdCalendarMonth,
  MdInventory2,
  MdLocationOn,
  MdNotes,
  MdPayment,
  MdPerson,
  MdPhone,
  MdReceiptLong,
  MdStorefront,
} from "react-icons/md";
import OrderStatusBadge from "@/components/dashboard/OrderStatusBadge";
import { formatPrice } from "@/lib/listing";
import type { Order } from "@/lib/order";
import {
  ORDER_PAYMENT_LABELS,
  formatOrderDate,
  formatOrderId,
} from "@/lib/order-display";

type OrderDetailSectionsProps = {
  order: Order;
  viewer: "buyer" | "seller";
  actions?: ReactNode;
};

export default function OrderDetailSections({
  order,
  viewer,
  actions,
}: OrderDetailSectionsProps) {
  const isBuyer = viewer === "buyer";
  const quantity = Number(order.quantity) || 0;
  const unitPrice = Number(order.unitPrice) || 0;
  const subtotal = Number(order.subtotal) || unitPrice * quantity;
  const paymentLabel =
    ORDER_PAYMENT_LABELS[order.payment] ?? order.payment ?? "—";
  const sellerName = order.seller?.name || "Seller";
  const customer = order.customer;
  const listingHref = order.listingId
    ? `/listing/${encodeURIComponent(order.listingId)}`
    : "/listing";

  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
      <div className="flex flex-col gap-6 xl:col-span-8">
        <section className="rounded-lg border border-light-outline-variant bg-light-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Items in this order
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Order {formatOrderId(order._id)} · {quantity}{" "}
                {quantity === 1 ? "item" : "items"}
              </p>
            </div>
            <OrderStatusBadge status={order.order_status} />
          </div>

          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start">
            <Link
              href={listingHref}
              aria-label={`View ${order.listingName || "listing"}`}
              className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            >
              {order.listingImage ? (
                <Image
                  src={order.listingImage}
                  alt={order.listingName || "Ordered listing"}
                  fill
                  sizes="112px"
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <span
                  className="flex h-full w-full items-center justify-center text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  <MdInventory2 className="text-[32px]" />
                </span>
              )}
            </Link>

            <div className="min-w-0 flex-1">
              <Link
                href={listingHref}
                className="block font-headline text-title-lg text-light-on-surface transition-colors duration-state-change hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
              >
                {order.listingName || "Untitled listing"}
              </Link>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-body text-label-md text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <MdStorefront
                    className="text-[16px] text-light-outline"
                    aria-hidden="true"
                  />
                  <span>
                    Sold by{" "}
                    <span className="font-title text-light-on-surface">
                      {sellerName}
                    </span>
                  </span>
                </span>
                <span>
                  Qty {quantity} × {formatPrice(unitPrice)}
                </span>
              </div>

              <Link
                href={listingHref}
                className="mt-3 inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
              >
                <span>View listing</span>
                <MdArrowForward className="text-[16px]" aria-hidden="true" />
              </Link>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-label text-label-sm text-light-outline">
                Line total
              </p>
              <p className="mt-0.5 font-title text-title-lg text-light-primary tabular-nums">
                {formatPrice(subtotal)}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-light-outline-variant bg-light-surface">
          <div className="border-b border-light-outline-variant px-5 py-4">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {isBuyer ? "Delivery details" : "Buyer & delivery details"}
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              {isBuyer
                ? "Where and when this order will be delivered."
                : "Buyer contact information and the scheduled delivery date."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
            <dl className="flex flex-col gap-4 font-body text-body-md">
              <div className="flex items-start gap-2.5">
                <MdPerson
                  className="mt-0.5 shrink-0 text-[18px] text-light-outline"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="font-label text-label-sm uppercase tracking-wide text-light-outline">
                    {isBuyer ? "Recipient" : "Buyer"}
                  </dt>
                  <dd className="mt-0.5 break-words text-light-on-surface">
                    {customer?.name || "—"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MdPhone
                  className="mt-0.5 shrink-0 text-[18px] text-light-outline"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="font-label text-label-sm uppercase tracking-wide text-light-outline">
                    Phone
                  </dt>
                  <dd className="mt-0.5 break-words text-light-on-surface">
                    {customer?.phone || "—"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MdLocationOn
                  className="mt-0.5 shrink-0 text-[18px] text-light-outline"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="font-label text-label-sm uppercase tracking-wide text-light-outline">
                    Delivery address
                  </dt>
                  <dd className="mt-0.5 break-words text-light-on-surface">
                    {customer?.address || "—"}
                  </dd>
                </div>
              </div>

              {customer?.note ? (
                <div className="flex items-start gap-2.5">
                  <MdNotes
                    className="mt-0.5 shrink-0 text-[18px] text-light-outline"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm uppercase tracking-wide text-light-outline">
                      Delivery note
                    </dt>
                    <dd className="mt-0.5 break-words text-light-on-surface">
                      {customer.note}
                    </dd>
                  </div>
                </div>
              ) : null}
            </dl>

            <div className="flex flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wide text-light-outline">
                  <MdCalendarMonth
                    className="text-[16px]"
                    aria-hidden="true"
                  />
                  <span>Scheduled delivery</span>
                </p>
                <p className="mt-1 font-title text-title-md text-light-on-surface">
                  {formatOrderDate(order.deliveryDate)}
                </p>
              </div>

              <div className="border-t border-light-outline-variant pt-3">
                <p className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wide text-light-outline">
                  <MdPayment className="text-[16px]" aria-hidden="true" />
                  <span>Payment method</span>
                </p>
                <p className="mt-1 font-title text-title-md text-light-on-surface">
                  {paymentLabel}
                </p>
              </div>

              {isBuyer ? (
                <div className="border-t border-light-outline-variant pt-3">
                  <p className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wide text-light-outline">
                    <MdStorefront
                      className="text-[16px]"
                      aria-hidden="true"
                    />
                    <span>Seller</span>
                  </p>
                  <p className="mt-1 font-title text-title-md text-light-on-surface">
                    {sellerName}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>

      <aside className="flex flex-col gap-6 xl:col-span-4">
        {actions ? (
          <section className="rounded-lg border border-light-primary/20 bg-light-surface p-5">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {isBuyer ? "Order actions" : "Manage order"}
            </h2>
            <div className="mt-4">{actions}</div>
          </section>
        ) : null}

        <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
          <h2 className="flex items-center gap-2 font-headline text-title-lg text-light-on-surface">
            <MdReceiptLong
              className="text-[20px] text-light-primary"
              aria-hidden="true"
            />
            <span>Payment summary</span>
          </h2>
          <dl className="mt-4 flex flex-col gap-3 font-body text-body-md">
            <div className="flex items-center justify-between gap-3 text-light-on-surface-variant">
              <dt>
                Item price ({quantity} × {formatPrice(unitPrice)})
              </dt>
              <dd className="tabular-nums">
                {formatPrice(unitPrice * quantity)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 text-light-on-surface-variant">
              <dt>Payment method</dt>
              <dd>{paymentLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-light-outline-variant pt-3 font-title text-title-md text-light-on-surface">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Order information
          </h2>
          <dl className="mt-4 flex flex-col gap-3 font-body text-body-md">
            <div>
              <dt className="font-label text-label-sm uppercase tracking-wide text-light-outline">
                Order ID
              </dt>
              <dd
                className="mt-1 break-all font-mono text-label-md text-light-on-surface"
                title={String(order._id)}
              >
                {String(order._id || "—")}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-light-on-surface-variant">Status</dt>
              <dd>
                <OrderStatusBadge status={order.order_status} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-light-on-surface-variant">Quantity</dt>
              <dd className="font-title text-label-lg text-light-on-surface tabular-nums">
                {quantity}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-light-on-surface-variant">
                {isBuyer ? "Seller" : "Buyer"}
              </dt>
              <dd className="text-right font-title text-label-lg text-light-on-surface">
                {isBuyer ? sellerName : customer?.name || "Buyer"}
              </dd>
            </div>
          </dl>
        </section>
      </aside>
    </div>
  );
}
