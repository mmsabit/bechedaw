"use client";

import { useState, type ReactNode } from "react";
import {
  MdAssignmentReturn,
  MdCancel,
  MdCheckCircle,
  MdInventory2,
  MdLocalShipping,
  MdSync,
} from "react-icons/md";
import { toast } from "react-toastify";
import { updateOrderStatus } from "@/app/(dashboard)/seller/dashboard/order-list/actions";
import OrderDetailSections from "@/components/dashboard/OrderDetailSections";
import type { Order, OrderStatus } from "@/lib/order";

type SellerOrderDetailManagerProps = {
  initialOrder: Order;
};

const nextStatusActions: Partial<
  Record<
    OrderStatus,
    {
      nextStatus: OrderStatus;
      label: string;
      icon: typeof MdCheckCircle;
    }
  >
> = {
  CONFIRMED: {
    nextStatus: "PROCESSING",
    label: "Start processing",
    icon: MdInventory2,
  },
  PROCESSING: {
    nextStatus: "SHIPPED",
    label: "Mark shipped",
    icon: MdLocalShipping,
  },
  SHIPPED: {
    nextStatus: "DELIVERED",
    label: "Mark delivered",
    icon: MdCheckCircle,
  },
};

export default function SellerOrderDetailManager({
  initialOrder,
}: SellerOrderDetailManagerProps) {
  const [order, setOrder] = useState(initialOrder);
  const [updating, setUpdating] = useState<OrderStatus | null>(null);

  async function handleStatusChange(nextStatus: OrderStatus) {
    if (updating) {
      return;
    }

    setUpdating(nextStatus);

    const result = await updateOrderStatus(String(order._id), nextStatus);

    if (!result.ok) {
      toast.error(result.message || "Unable to update order.");
      setUpdating(null);
      return;
    }

    setOrder((current) => ({
      ...current,
      ...result.order,
      _id: String(result.order._id || current._id),
      order_status: result.order.order_status ?? nextStatus,
    }));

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

  const nextAction = nextStatusActions[order.order_status];

  let actions: ReactNode;

  if (order.order_status === "PENDING") {
    actions = (
      <div className="flex flex-col gap-2.5">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Approve this order to reduce listing stock, or reject it to cancel the
          order.
        </p>
        <button
          type="button"
          disabled={Boolean(updating)}
          onClick={() => handleStatusChange("CONFIRMED")}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded bg-light-primary px-3 py-2 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {updating === "CONFIRMED" ? (
            <MdSync className="animate-spin text-[16px]" aria-hidden="true" />
          ) : (
            <MdCheckCircle className="text-[16px]" aria-hidden="true" />
          )}
          <span>Approve order</span>
        </button>
        <button
          type="button"
          disabled={Boolean(updating)}
          onClick={() => handleStatusChange("CANCELLED")}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-2 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {updating === "CANCELLED" ? (
            <MdSync className="animate-spin text-[16px]" aria-hidden="true" />
          ) : (
            <MdCancel className="text-[16px]" aria-hidden="true" />
          )}
          <span>Reject order</span>
        </button>
      </div>
    );
  } else if (nextAction) {
    const NextIcon = nextAction.icon;

    actions = (
      <div className="flex flex-col gap-2.5">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Continue the fulfillment flow for this order.
        </p>
        <button
          type="button"
          disabled={Boolean(updating)}
          onClick={() => handleStatusChange(nextAction.nextStatus)}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded bg-light-primary px-3 py-2 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {updating === nextAction.nextStatus ? (
            <MdSync className="animate-spin text-[16px]" aria-hidden="true" />
          ) : (
            <NextIcon className="text-[16px]" aria-hidden="true" />
          )}
          <span>{nextAction.label}</span>
        </button>
      </div>
    );
  } else if (order.order_status === "DELIVERED") {
    actions = (
      <div className="flex flex-col gap-2.5">
        <p className="font-body text-body-md text-light-on-surface-variant">
          This order was delivered. Mark it as returned if the buyer sends it
          back, and the ordered quantity will be restored to listing stock.
        </p>
        <button
          type="button"
          disabled={Boolean(updating)}
          onClick={() => handleStatusChange("RETURNED")}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-2 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {updating === "RETURNED" ? (
            <MdSync className="animate-spin text-[16px]" aria-hidden="true" />
          ) : (
            <MdAssignmentReturn className="text-[16px]" aria-hidden="true" />
          )}
          <span>Return order</span>
        </button>
      </div>
    );
  } else {
    actions = (
      <p className="flex items-start gap-2 rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 font-body text-label-md text-light-outline">
        {order.order_status === "RETURNED" ? (
          <MdAssignmentReturn
            className="mt-0.5 shrink-0 text-[16px]"
            aria-hidden="true"
          />
        ) : (
          <MdCancel
            className="mt-0.5 shrink-0 text-[16px]"
            aria-hidden="true"
          />
        )}
        <span>
          {order.order_status === "CANCELLED"
            ? "This order was rejected and no further actions are available."
            : order.order_status === "RETURNED"
              ? "This order was returned and its stock was restored. No further actions are available."
              : "This order is closed and no further actions are available."}
        </span>
      </p>
    );
  }

  return (
    <OrderDetailSections order={order} viewer="seller" actions={actions} />
  );
}
