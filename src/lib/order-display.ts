import {
  MdAssignmentReturn,
  MdCancel,
  MdCheckCircle,
  MdInventory2,
  MdLocalShipping,
  MdPendingActions,
} from "react-icons/md";
import type { OrderStatus, PaymentMethod } from "@/lib/order";

export const ORDER_STATUS_CONFIG: Record<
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

export const ORDER_PAYMENT_LABELS: Record<PaymentMethod, string> = {
  CASH_ON_DELIVERY: "Cash on delivery",
  CARD: "Card payment",
};

export function formatOrderId(id?: string) {
  if (!id) {
    return "—";
  }

  return `#${id.slice(-8).toUpperCase()}`;
}

export function formatOrderDate(value?: string) {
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
