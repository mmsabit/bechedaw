"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  MdArrowForward,
  MdAssignmentReturn,
  MdCancel,
  MdCheckCircle,
  MdInventory2,
  MdLocalShipping,
  MdPayment,
  MdPendingActions,
  MdReceiptLong,
  MdSync,
} from "react-icons/md";
import { toast } from "react-toastify";
import { updateOrderStatus } from "@/app/(dashboard)/seller/dashboard/order-list/actions";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { formatPrice } from "@/lib/listing";
import type {
  Order,
  OrderStatus,
  PaymentMethod,
} from "@/lib/order";

type SellerOrderListManagerProps = {
  initialOrders: Order[];
};

const statusConfig: Record<
  OrderStatus,
  {
    label: string;
    className: string;
    icon: typeof MdCheckCircle;
  }
> = {
  PENDING: {
    label: "Pending",
    className: "border-accent/30 bg-accent-container text-on-accent-container",
    icon: MdPendingActions,
  },
  CONFIRMED: {
    label: "Confirmed",
    className:
      "border-light-primary/20 bg-light-primary-container text-light-on-primary-container",
    icon: MdCheckCircle,
  },
  PROCESSING: {
    label: "Processing",
    className:
      "border-light-outline-variant bg-light-secondary-container text-light-on-secondary-container",
    icon: MdInventory2,
  },
  SHIPPED: {
    label: "Shipped",
    className:
      "border-light-primary/20 bg-light-primary-container text-light-on-primary-container",
    icon: MdLocalShipping,
  },
  DELIVERED: {
    label: "Delivered",
    className:
      "border-light-primary/20 bg-light-primary-container text-light-on-primary-container",
    icon: MdCheckCircle,
  },
  CANCELLED: {
    label: "Cancelled",
    className: "border-error/20 bg-error/10 text-error",
    icon: MdCancel,
  },
  RETURNED: {
    label: "Returned",
    className: "border-error/20 bg-error/10 text-error",
    icon: MdAssignmentReturn,
  },
};

const paymentLabels: Record<PaymentMethod, string> = {
  CASH_ON_DELIVERY: "Cash on delivery",
  CARD: "Card payment",
};

const nextStatusActions: Partial<
  Record<
    OrderStatus,
    {
      nextStatus: OrderStatus;
      label: string;
      successMessage: string;
      icon: typeof MdCheckCircle;
    }
  >
> = {
  CONFIRMED: {
    nextStatus: "PROCESSING",
    label: "Start processing",
    successMessage: "Order moved to processing.",
    icon: MdInventory2,
  },
  PROCESSING: {
    nextStatus: "SHIPPED",
    label: "Mark shipped",
    successMessage: "Order marked as shipped.",
    icon: MdLocalShipping,
  },
  SHIPPED: {
    nextStatus: "DELIVERED",
    label: "Mark delivered",
    successMessage: "Order marked as delivered.",
    icon: MdCheckCircle,
  },
};

function formatDate(value?: string) {
  if (!value) {
    return "Not scheduled";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not scheduled";
  }

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatOrderId(id?: string) {
  if (!id) {
    return "—";
  }

  return `#${id.slice(-8).toUpperCase()}`;
}

export default function SellerOrderListManager({
  initialOrders,
}: SellerOrderListManagerProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [updating, setUpdating] = useState<{
    id: string;
    status: OrderStatus;
  } | null>(null);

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
      detail: "Across all time",
      icon: MdReceiptLong,
      iconClass: "bg-light-primary-container text-light-primary",
    },
    {
      label: "Pending approval",
      value: pendingCount,
      detail: "Needs your approval",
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
      label: "Completed",
      value: deliveredCount,
      detail: "Delivered orders",
      icon: MdCheckCircle,
      iconClass: "bg-light-surface-container text-light-on-surface-variant",
    },
  ];

  async function handleStatusChange(
    orderId: string,
    nextStatus: OrderStatus,
  ) {
    if (updating) {
      return;
    }

    setUpdating({ id: orderId, status: nextStatus });

    const result = await updateOrderStatus(orderId, nextStatus);

    if (!result.ok) {
      toast.error(result.message || "Unable to update order.");
      setUpdating(null);
      return;
    }

    setOrders((current) =>
      current.map((order) =>
        order._id === orderId
          ? {
              ...order,
              ...result.order,
              _id: String(result.order._id || order._id),
              order_status: result.order.order_status ?? nextStatus,
            }
          : order,
      ),
    );
    toast.success(
      nextStatus === "CONFIRMED"
        ? "Order approved and stock updated."
        : nextStatus === "CANCELLED"
          ? "Order rejected."
          : nextStatus === "RETURNED"
            ? "Order marked as returned and stock restored."
            : "Order status updated.",
    );
    setUpdating(null);
  }

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Seller Studio"
        title="Order list"
        description="See every order placed with your storefront, approve new orders, and update fulfillment status."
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
              Approve pending orders and continue fulfillment from here.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
            <MdReceiptLong className="text-[15px]" aria-hidden="true" />
            <span>
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </span>
          </span>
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
              Orders placed with your storefront will appear here for approval
              and fulfillment.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1080px] text-left">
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
                  <th scope="col" className="px-5 py-3 font-label">
                    Delivery
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-label">
                    Amount
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-label">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {orders.map((order) => {
                  const status =
                    statusConfig[order.order_status] ?? statusConfig.PENDING;
                  const StatusIcon = status.icon;
                  const buyerName = order.customer?.name || "Buyer";
                  const buyerPhone = order.customer?.phone || "";
                  const buyerAddress = order.customer?.address || "";
                  const quantity = Number(order.quantity) || 0;
                  const unitPrice = Number(order.unitPrice) || 0;
                  const subtotal =
                    Number(order.subtotal) || unitPrice * quantity;
                  const paymentLabel =
                    paymentLabels[order.payment] ?? order.payment ?? "—";
                  const isUpdating = updating?.id === order._id;
                  const nextAction = nextStatusActions[order.order_status];

                  return (
                    <tr key={order._id}>
                      <td className="whitespace-nowrap px-5 py-3.5 align-top">
                        <div className="flex flex-col items-start gap-1">
                          <Link
                            href={`/seller/dashboard/order-list/${encodeURIComponent(String(order._id))}`}
                            className="font-mono text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                            title={order._id}
                          >
                            {formatOrderId(order._id)}
                          </Link>
                          <p className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-outline">
                            <MdPayment
                              className="text-[14px]"
                              aria-hidden="true"
                            />
                            <span>{paymentLabel}</span>
                          </p>
                          <Link
                            href={`/seller/dashboard/order-list/${encodeURIComponent(String(order._id))}`}
                            className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary transition-colors duration-state-change hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                          >
                            <span>View details</span>
                            <MdArrowForward
                              className="text-[14px]"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 align-top">
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/listing/${encodeURIComponent(order.listingId)}`}
                            aria-label={`View ${order.listingName || "listing"}`}
                            className="relative h-11 w-11 shrink-0 overflow-hidden rounded border border-light-outline-variant bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                          >
                            {order.listingImage ? (
                              <Image
                                src={order.listingImage}
                                alt={order.listingName || "Ordered listing"}
                                fill
                                sizes="44px"
                                unoptimized
                                className="object-cover"
                              />
                            ) : (
                              <span
                                className="flex h-full w-full items-center justify-center text-light-on-surface-variant"
                                aria-hidden="true"
                              >
                                <MdInventory2 className="text-[20px]" />
                              </span>
                            )}
                          </Link>
                          <div className="min-w-0">
                            <Link
                              href={`/listing/${encodeURIComponent(order.listingId)}`}
                              className="block max-w-56 truncate font-title text-label-lg text-light-on-surface transition-colors duration-state-change hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                            >
                              {order.listingName || "Untitled listing"}
                            </Link>
                            <p className="font-body text-label-sm text-light-on-surface-variant">
                              Qty {quantity} × {formatPrice(unitPrice)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 align-top">
                        <p className="font-title text-label-lg text-light-on-surface">
                          {buyerName}
                        </p>
                        {buyerPhone ? (
                          <p className="font-body text-label-sm text-light-on-surface-variant">
                            {buyerPhone}
                          </p>
                        ) : null}
                        {buyerAddress ? (
                          <p
                            className="max-w-48 truncate font-body text-label-sm text-light-outline"
                            title={buyerAddress}
                          >
                            {buyerAddress}
                          </p>
                        ) : null}
                      </td>

                      <td className="whitespace-nowrap px-5 py-3.5 align-top text-light-on-surface-variant">
                        {formatDate(order.deliveryDate)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-3.5 align-top text-right font-title text-title-md text-light-on-surface tabular-nums">
                        {formatPrice(subtotal)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-3.5 align-top">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm ${status.className}`}
                        >
                          <StatusIcon
                            className="text-[14px]"
                            aria-hidden="true"
                          />
                          <span>{status.label}</span>
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-3.5 align-top text-right">
                        {order.order_status === "PENDING" ? (
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() =>
                                handleStatusChange(order._id, "CONFIRMED")
                              }
                              className="inline-flex items-center gap-1.5 rounded bg-light-primary px-3 py-1.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isUpdating &&
                              updating?.status === "CONFIRMED" ? (
                                <MdSync
                                  className="animate-spin text-[16px]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <MdCheckCircle
                                  className="text-[16px]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>Approve order</span>
                            </button>
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() =>
                                handleStatusChange(order._id, "CANCELLED")
                              }
                              className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isUpdating &&
                              updating?.status === "CANCELLED" ? (
                                <MdSync
                                  className="animate-spin text-[16px]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <MdCancel
                                  className="text-[16px]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>Reject</span>
                            </button>
                          </div>
                        ) : nextAction ? (
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() =>
                              handleStatusChange(
                                order._id,
                                nextAction.nextStatus,
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded bg-light-primary px-3 py-1.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isUpdating &&
                            updating?.status === nextAction.nextStatus ? (
                              <MdSync
                                className="animate-spin text-[16px]"
                                aria-hidden="true"
                              />
                            ) : (
                              <nextAction.icon
                                className="text-[16px]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{nextAction.label}</span>
                          </button>
                        ) : order.order_status === "DELIVERED" ? (
                          <div className="inline-flex items-center justify-end gap-2">
                            <span className="inline-flex items-center gap-1.5 font-body text-label-md text-light-primary">
                              <MdCheckCircle
                                className="text-[16px]"
                                aria-hidden="true"
                              />
                              <span>Order delivered</span>
                            </span>
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() =>
                                handleStatusChange(order._id, "RETURNED")
                              }
                              className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isUpdating &&
                              updating?.status === "RETURNED" ? (
                                <MdSync
                                  className="animate-spin text-[16px]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <MdAssignmentReturn
                                  className="text-[16px]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>Return order</span>
                            </button>
                          </div>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5 font-label text-label-lg text-light-outline opacity-70"
                          >
                            {order.order_status === "RETURNED" ? (
                              <MdAssignmentReturn
                                className="text-[16px]"
                                aria-hidden="true"
                              />
                            ) : (
                              <MdCancel
                                className="text-[16px]"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              {order.order_status === "CANCELLED"
                                ? "Order rejected"
                                : order.order_status === "RETURNED"
                                  ? "Order returned"
                                  : "Order closed"}
                            </span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
