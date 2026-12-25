import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowForward,
  MdAssignmentReturn,
  MdCancel,
  MdCheckCircle,
  MdInventory2,
  MdLocalShipping,
  MdLocationOn,
  MdPayment,
  MdPendingActions,
  MdReceiptLong,
} from "react-icons/md";
import BuyerOrderCancelButton from "@/components/dashboard/BuyerOrderCancelButton";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import { formatPrice } from "@/lib/listing";
import type {
  Order,
  OrderStatus,
  PaymentMethod,
} from "@/lib/order";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "My Orders",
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

async function getCustomerOrders(customerId: string): Promise<Order[]> {
  const response = await serverApiFetch(
    `${getServerUri()}/order/customer/${encodeURIComponent(customerId)}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(`Unable to load orders (${response.status}).`);
  }

  const data = (await response.json()) as unknown;

  if (Array.isArray(data)) {
    return data as Order[];
  }

  if (
    data &&
    typeof data === "object" &&
    Array.isArray((data as { orders?: unknown }).orders)
  ) {
    return (data as { orders: Order[] }).orders;
  }

  throw new Error("Unexpected order response from server.");
}

export default async function BuyerOrderListPage() {
  const user = await requireDashboardRole("buyer");

  let orders: Order[] = [];
  let loadError: string | null = null;

  try {
    orders = await getCustomerOrders(user.id);
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load your orders. Please try again.";
  }

  if (loadError) {
    return (
      <div className="flex flex-col gap-7">
        <DashboardPageHeader
          eyebrow="Buyer Hub"
          title="My orders"
          description="Track every order you have placed on Bechedaw and its current delivery status."
        />
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h2 className="font-headline text-title-lg">
            Unable to load orders
          </h2>
          <p className="font-body text-body-md">{loadError}</p>
        </div>
      </div>
    );
  }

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
      detail: "Orders placed from your account",
      icon: MdReceiptLong,
      iconClass: "bg-light-primary-container text-light-primary",
    },
    {
      label: "Pending",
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

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Buyer Hub"
        title="My orders"
        description="Track every order you have placed on Bechedaw and its current delivery status."
        action={
          <Link
            href="/listing"
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <span>Browse listings</span>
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
              Order history
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Every order placed with your buyer account.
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
              When you place an order, it will appear here so you can follow its
              delivery status.
            </p>
            <Link
              href="/listing"
              className="mt-1 inline-flex items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            >
              <span>Start browsing</span>
              <MdArrowForward className="text-[17px]" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-light-outline-variant">
            {orders.map((order) => {
              const status =
                statusConfig[order.order_status] ?? statusConfig.PENDING;
              const StatusIcon = status.icon;
              const sellerName = order.seller?.name || "Seller";
              const paymentLabel =
                paymentLabels[order.payment] ?? order.payment ?? "—";
              const quantity = Number(order.quantity) || 0;
              const unitPrice = Number(order.unitPrice) || 0;
              const subtotal =
                Number(order.subtotal) || unitPrice * quantity;

              return (
                <li
                  key={order._id}
                  className="flex flex-col gap-4 px-5 py-5 xl:flex-row xl:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <Link
                      href={`/listing/${encodeURIComponent(order.listingId)}`}
                      aria-label={`View ${order.listingName || "listing"}`}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded border border-light-outline-variant bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                    >
                      {order.listingImage ? (
                        <Image
                          src={order.listingImage}
                          alt={order.listingName || "Ordered listing"}
                          fill
                          sizes="80px"
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <span
                          className="flex h-full w-full items-center justify-center text-light-on-surface-variant"
                          aria-hidden="true"
                        >
                          <MdInventory2 className="text-[26px]" />
                        </span>
                      )}
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/buyer/dashboard/order-list/${encodeURIComponent(String(order._id))}`}
                          className="truncate font-mono text-label-md text-light-outline transition-colors duration-state-change hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                          title={order._id}
                        >
                          {formatOrderId(order._id)}
                        </Link>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm ${status.className}`}
                        >
                          <StatusIcon
                            className="text-[14px]"
                            aria-hidden="true"
                          />
                          <span>{status.label}</span>
                        </span>
                      </div>

                      <Link
                        href={`/listing/${encodeURIComponent(order.listingId)}`}
                        className="mt-1 block truncate font-title text-title-md text-light-on-surface transition-colors duration-state-change hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                      >
                        {order.listingName || "Untitled listing"}
                      </Link>

                      <p className="mt-0.5 font-body text-label-md text-light-on-surface-variant">
                        Sold by{" "}
                        <span className="font-title text-light-on-surface">
                          {sellerName}
                        </span>{" "}
                        · Qty {quantity} × {formatPrice(unitPrice)}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-body text-label-md text-light-on-surface-variant">
                        <span className="inline-flex items-center gap-1.5">
                          <MdLocalShipping
                            className="text-[15px] text-light-outline"
                            aria-hidden="true"
                          />
                          <span>Delivery: {formatDate(order.deliveryDate)}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MdPayment
                            className="text-[15px] text-light-outline"
                            aria-hidden="true"
                          />
                          <span>{paymentLabel}</span>
                        </span>
                        {order.customer?.address ? (
                          <span
                            className="inline-flex min-w-0 items-center gap-1.5"
                            title={order.customer.address}
                          >
                            <MdLocationOn
                              className="shrink-0 text-[15px] text-light-outline"
                              aria-hidden="true"
                            />
                            <span className="max-w-60 truncate">
                              {order.customer.address}
                            </span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant pt-3 xl:justify-end xl:border-t-0 xl:pt-0">
                    <div className="text-left xl:text-right">
                      <p className="font-label text-label-sm text-light-outline">
                        Total
                      </p>
                      <p className="font-title text-title-lg text-light-primary tabular-nums">
                        {formatPrice(subtotal)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/buyer/dashboard/order-list/${encodeURIComponent(String(order._id))}`}
                        className="inline-flex items-center gap-1.5 rounded bg-light-primary px-3 py-1.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                      >
                        <span>Order details</span>
                        <MdArrowForward
                          className="text-[16px]"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={`/listing/${encodeURIComponent(order.listingId)}`}
                        className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                      >
                        <span>View item</span>
                        <MdArrowForward
                          className="text-[16px]"
                          aria-hidden="true"
                        />
                      </Link>
                      {order.order_status === "PENDING" ? (
                        <BuyerOrderCancelButton orderId={String(order._id)} />
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
