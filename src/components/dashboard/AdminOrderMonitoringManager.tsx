"use client";

import { useState } from "react";
import {
  MdCheckCircle,
  MdLocalShipping,
  MdPendingActions,
  MdReceiptLong,
  MdSearch,
  MdSearchOff,
} from "react-icons/md";
import OrderStatusBadge from "@/components/dashboard/OrderStatusBadge";
import { formatPrice } from "@/lib/listing";
import type { Order } from "@/lib/order";
import {
  ORDER_PAYMENT_LABELS,
  ORDER_STATUS_CONFIG,
  formatOrderDate,
  formatOrderId,
} from "@/lib/order-display";

type AdminOrderMonitoringManagerProps = {
  initialOrders: Order[];
};

function getOrderSearchText(order: Order) {
  const statusLabel =
    ORDER_STATUS_CONFIG[order.order_status]?.label ?? order.order_status;
  const paymentLabel =
    ORDER_PAYMENT_LABELS[order.payment] ?? order.payment ?? "";
  const shortId = formatOrderId(String(order._id));

  return [
    String(order._id ?? ""),
    shortId,
    order.listingId,
    order.listingName,
    order.customer?.name,
    order.customer?.phone,
    order.customer?.address,
    order.seller?.name,
    order.order_status,
    statusLabel,
    paymentLabel,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export default function AdminOrderMonitoringManager({
  initialOrders,
}: AdminOrderMonitoringManagerProps) {
  const [search, setSearch] = useState("");
  const orders = initialOrders;

  const pendingCount = orders.filter(
    (order) => order.order_status === "PENDING",
  ).length;
  const inProgressCount = orders.filter((order) =>
    ["CONFIRMED", "PROCESSING", "SHIPPED"].includes(order.order_status),
  ).length;
  const deliveredCount = orders.filter(
    (order) => order.order_status === "DELIVERED",
  ).length;

  const stats = [
    {
      label: "Total orders",
      value: orders.length,
      detail: "Across the marketplace",
      icon: MdReceiptLong,
      iconClass: "bg-light-primary-container text-light-primary",
    },
    {
      label: "Pending approval",
      value: pendingCount,
      detail: "Awaiting seller confirmation",
      icon: MdPendingActions,
      iconClass: "bg-accent-container text-on-accent-container",
    },
    {
      label: "In progress",
      value: inProgressCount,
      detail: "Confirmed, processing or shipped",
      icon: MdLocalShipping,
      iconClass:
        "bg-light-secondary-container text-light-on-secondary-container",
    },
    {
      label: "Delivered",
      value: deliveredCount,
      detail: "Completed deliveries",
      icon: MdCheckCircle,
      iconClass: "bg-light-surface-container text-light-on-surface-variant",
    },
  ];

  const normalizedSearch = search.trim().toLowerCase();
  const visibleOrders = normalizedSearch
    ? orders.filter((order) =>
        getOrderSearchText(order).includes(normalizedSearch),
      )
    : orders;

  return (
    <>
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
              All orders
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Latest marketplace orders and their delivery status.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto">
            <div className="relative min-w-0 flex-1 lg:w-80 lg:flex-none">
              <label htmlFor="admin-order-search" className="sr-only">
                Search orders
              </label>
              <MdSearch
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-light-outline"
                aria-hidden="true"
              />
              <input
                id="admin-order-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search order, item, buyer or seller..."
                className="w-full rounded border border-light-outline-variant bg-light-background py-2 pl-9 pr-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </div>
            <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {normalizedSearch
                ? `${visibleOrders.length} of ${orders.length}`
                : `${orders.length} ${orders.length === 1 ? "order" : "orders"}`}
            </span>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full bg-light-surface-container text-light-on-surface-variant"
              aria-hidden="true"
            >
              <MdReceiptLong className="text-[28px]" />
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              No orders yet
            </h2>
            <p className="max-w-md font-body text-body-md text-light-on-surface-variant">
              Orders placed on the marketplace will appear here for monitoring.
            </p>
          </div>
        ) : visibleOrders.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full bg-light-surface-container text-light-on-surface-variant"
              aria-hidden="true"
            >
              <MdSearchOff className="text-[28px]" />
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              No matching orders
            </h2>
            <p className="max-w-md font-body text-body-md text-light-on-surface-variant">
              No orders match &ldquo;{search.trim()}&rdquo;. Try a different
              order ID, item, buyer, seller, or status.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-1 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            >
              Show all orders
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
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
                  <th scope="col" className="px-5 py-3 font-label">
                    Seller
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-label">
                    Amount
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Delivery
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {visibleOrders.map((order, index) => {
                  const quantity = Number(order.quantity) || 0;
                  const unitPrice = Number(order.unitPrice) || 0;
                  const subtotal =
                    Number(order.subtotal) || unitPrice * quantity;
                  const paymentLabel =
                    ORDER_PAYMENT_LABELS[order.payment] ??
                    order.payment ??
                    "—";

                  return (
                    <tr key={String(order._id) || index}>
                      <td className="whitespace-nowrap px-5 py-3.5 align-top">
                        <p
                          className="font-mono text-label-md text-light-on-surface-variant"
                          title={String(order._id)}
                        >
                          {formatOrderId(String(order._id))}
                        </p>
                        <p className="mt-0.5 font-body text-label-sm text-light-outline">
                          {paymentLabel}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        <p className="max-w-56 truncate font-title text-label-lg text-light-on-surface">
                          {order.listingName || "Untitled listing"}
                        </p>
                        <p className="font-body text-label-sm text-light-on-surface-variant">
                          Qty {quantity} × {formatPrice(unitPrice)}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        <p className="whitespace-nowrap font-title text-label-lg text-light-on-surface">
                          {order.customer?.name || "Buyer"}
                        </p>
                        {order.customer?.phone ? (
                          <p className="whitespace-nowrap font-body text-label-sm text-light-on-surface-variant">
                            {order.customer.phone}
                          </p>
                        ) : null}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 align-top font-body text-body-md text-light-on-surface-variant">
                        {order.seller?.name || "Seller"}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 align-top text-right font-title text-title-md text-light-on-surface tabular-nums">
                        {formatPrice(subtotal)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 align-top">
                        <OrderStatusBadge status={order.order_status} />
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 align-top text-light-on-surface-variant">
                        {formatOrderDate(order.deliveryDate)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
