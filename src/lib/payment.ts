import { formatPrice } from "@/lib/listing";
import type { PaymentMethod } from "@/lib/order";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";
export type PaymentOutcome = "success" | "fail" | "cancel";

export interface PaymentCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postcode: string;
}

export interface PaymentRecord {
  _id: string;
  orderId: string;
  transactionId: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  customer: PaymentCustomer;
  gatewayResponse?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
}

export function formatPaymentAmount(amount: number, currency = "BDT") {
  const numericAmount = Number(amount) || 0;
  const normalizedCurrency = (currency || "BDT").toUpperCase();

  if (normalizedCurrency === "BDT") {
    return formatPrice(numericAmount);
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: normalizedCurrency,
  }).format(numericAmount);
}

export function formatPaymentDate(value?: string) {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
