"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order, OrderStatus } from "@/lib/order";
import { getServerUri } from "@/lib/seller";

type CancelOrderResult =
  | { ok: true; order: Order }
  | { ok: false; message: string };

function unwrapEntity(body: unknown): Record<string, unknown> | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const record = body as Record<string, unknown>;
  const candidate = record.order ?? record.data ?? body;

  return candidate && typeof candidate === "object"
    ? (candidate as Record<string, unknown>)
    : null;
}

async function getErrorMessage(response: Response, fallback: string) {
  let message = fallback;

  try {
    const errorBody = (await response.json()) as { message?: string };
    if (errorBody?.message) {
      message = errorBody.message;
    }
  } catch {
    // Keep the fallback message.
  }

  return message;
}

function getCustomerId(order: Order) {
  const customer = order.customer as Order["customer"] | string | undefined;

  if (!customer) {
    return "";
  }

  if (typeof customer === "string") {
    return customer;
  }

  const record = customer as unknown as {
    id?: string;
    _id?: string;
    customerId?: string;
  };
  return record.id || record._id || record.customerId || "";
}

async function fetchOrder(orderId: string): Promise<Order> {
  const response = await fetch(
    `${getServerUri()}/order/${encodeURIComponent(orderId)}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        `Unable to load order (${response.status}).`,
      ),
    );
  }

  const body = (await response.json()) as unknown;
  const raw = unwrapEntity(body);

  if (!raw) {
    throw new Error("Unexpected order response from server.");
  }

  return {
    _id: String(raw._id ?? orderId),
    listingId: String(raw.listingId ?? ""),
    listingName: String(raw.listingName ?? ""),
    listingImage: String(raw.listingImage ?? ""),
    seller: (raw.seller ?? {
      id: "",
      name: "",
      image: "",
    }) as Order["seller"],
    quantity: Number(raw.quantity ?? 0),
    unitPrice: Number(raw.unitPrice ?? 0),
    subtotal: Number(raw.subtotal ?? 0),
    payment: (raw.payment ?? "CASH_ON_DELIVERY") as Order["payment"],
    order_status: (raw.order_status ?? "PENDING") as OrderStatus,
    deliveryDate:
      typeof raw.deliveryDate === "string" ? raw.deliveryDate : undefined,
    customer: (raw.customer ?? {
      name: "",
      phone: "",
      address: "",
      note: "",
      id: "",
    }) as Order["customer"],
  };
}

export async function cancelBuyerOrder(
  orderId: string,
): Promise<CancelOrderResult> {
  const user = await requireDashboardRole("buyer");

  if (!orderId) {
    return { ok: false, message: "Order ID is required." };
  }

  try {
    const order = await fetchOrder(orderId);
    const customerId = getCustomerId(order);

    if (!customerId || customerId !== user.id) {
      return {
        ok: false,
        message: "You can only cancel orders placed from your account.",
      };
    }

    if (order.order_status !== "PENDING") {
      return {
        ok: false,
        message:
          "This order can no longer be cancelled because it has already been approved.",
      };
    }

    const response = await fetch(
      `${getServerUri()}/order/${encodeURIComponent(orderId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_status: "CANCELLED" }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to cancel order (${response.status}).`,
        ),
      };
    }

    const body = (await response.json().catch(() => ({}))) as unknown;
    const raw = unwrapEntity(body) ?? {};
    const updatedOrder: Order = {
      ...order,
      ...(raw as Partial<Order>),
      _id: String(raw._id ?? order._id ?? orderId),
      order_status: "CANCELLED",
    };

    revalidatePath("/buyer/dashboard/order-list");
    revalidatePath("/seller/dashboard/order-list");

    return { ok: true, order: updatedOrder };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to cancel order. Please try again.",
    };
  }
}
