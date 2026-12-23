"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order, OrderStatus } from "@/lib/order";
import { getServerUri } from "@/lib/seller";

type UpdateOrderResult =
  | { ok: true; order: Order }
  | { ok: false; message: string };

const ALLOWED_TRANSITIONS: Partial<Record<OrderStatus, OrderStatus[]>> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING"],
  PROCESSING: ["SHIPPED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: ["RETURNED"],
};

const ALLOWED_TARGET_STATUSES: OrderStatus[] = [
  "CONFIRMED",
  "CANCELLED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "RETURNED",
];

function unwrapEntity(body: unknown): Record<string, unknown> | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const record = body as Record<string, unknown>;
  const candidate = record.order ?? record.listing ?? record.data ?? body;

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

function getSellerId(order: Order) {
  const seller = order.seller as Order["seller"] | string | undefined;

  if (!seller) {
    return "";
  }

  if (typeof seller === "string") {
    return seller;
  }

  const record = seller as unknown as { id?: string; _id?: string };
  return record.id || record._id || "";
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

async function adjustListingStock(
  listingId: string,
  quantity: number,
  direction: "decrement" | "increment",
) {
  const listingUrl = `${getServerUri()}/listing/${encodeURIComponent(listingId)}`;
  const response = await fetch(listingUrl, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        `Unable to load listing (${response.status}).`,
      ),
    );
  }

  const body = (await response.json()) as unknown;
  const raw = unwrapEntity(body);
  const currentStock = Number(raw?.stock);

  if (!Number.isFinite(currentStock) || currentStock < 0) {
    throw new Error("Unable to read the current listing stock.");
  }

  if (direction === "decrement" && currentStock < quantity) {
    throw new Error(
      `Not enough stock available. Only ${currentStock} ${
        currentStock === 1 ? "item is" : "items are"
      } left.`,
    );
  }

  const nextStock =
    direction === "decrement"
      ? currentStock - quantity
      : currentStock + quantity;
  const patchResponse = await fetch(listingUrl, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stock: nextStock }),
    cache: "no-store",
  });

  if (!patchResponse.ok) {
    throw new Error(
      await getErrorMessage(
        patchResponse,
        `Unable to update listing stock (${patchResponse.status}).`,
      ),
    );
  }

  return currentStock;
}

async function restoreListingStock(listingId: string, stock: number) {
  try {
    await fetch(
      `${getServerUri()}/listing/${encodeURIComponent(listingId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock }),
        cache: "no-store",
      },
    );
  } catch {
    // Best-effort rollback. The original error is returned to the caller.
  }
}

export async function updateOrderStatus(
  orderId: string,
  nextStatus: OrderStatus,
): Promise<UpdateOrderResult> {
  const user = await requireDashboardRole("seller");

  if (!orderId) {
    return { ok: false, message: "Order ID is required." };
  }

  if (!ALLOWED_TARGET_STATUSES.includes(nextStatus)) {
    return { ok: false, message: "Invalid order status update." };
  }

  let rollbackListing: { listingId: string; stock: number } | null = null;

  try {
    const order = await fetchOrder(orderId);
    const orderSellerId = getSellerId(order);

    if (!orderSellerId || orderSellerId !== user.id) {
      return {
        ok: false,
        message: "You can only update orders for your own storefront.",
      };
    }

    const allowedNextStatuses = ALLOWED_TRANSITIONS[order.order_status] ?? [];

    if (!allowedNextStatuses.includes(nextStatus)) {
      return {
        ok: false,
        message: `This order cannot be moved from ${order.order_status} to ${nextStatus}.`,
      };
    }

    const stockDirection =
      nextStatus === "CONFIRMED"
        ? "decrement"
        : nextStatus === "RETURNED"
          ? "increment"
          : null;

    if (stockDirection) {
      const quantity = Number(order.quantity);

      if (!order.listingId) {
        return {
          ok: false,
          message: "Listing information is missing for this order.",
        };
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        return { ok: false, message: "Invalid order quantity." };
      }

      const previousStock = await adjustListingStock(
        order.listingId,
        quantity,
        stockDirection,
      );
      rollbackListing = { listingId: order.listingId, stock: previousStock };
    }

    const response = await fetch(
      `${getServerUri()}/order/${encodeURIComponent(orderId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_status: nextStatus }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      if (rollbackListing) {
        await restoreListingStock(
          rollbackListing.listingId,
          rollbackListing.stock,
        );
        rollbackListing = null;
      }

      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to update order (${response.status}).`,
        ),
      };
    }

    rollbackListing = null;

    const body = (await response.json().catch(() => ({}))) as unknown;
    const raw = unwrapEntity(body) ?? {};
    const updatedOrder: Order = {
      ...order,
      ...(raw as Partial<Order>),
      _id: String(raw._id ?? order._id ?? orderId),
      order_status: nextStatus,
    };

    revalidatePath("/seller/dashboard/order-list");
    revalidatePath("/buyer/dashboard/order-list");

    if (order.listingId) {
      revalidatePath("/listing");
      revalidatePath(`/listing/${order.listingId}`);
    }

    return { ok: true, order: updatedOrder };
  } catch (error) {
    if (rollbackListing) {
      await restoreListingStock(rollbackListing.listingId, rollbackListing.stock);
    }

    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update order. Please try again.",
    };
  }
}
