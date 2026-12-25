"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order, OrderStatus } from "@/lib/order";
import {
  fetchOrderById,
  getOrderErrorMessage,
  getOrderSellerId,
  unwrapOrderEntity,
} from "@/lib/order-server";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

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

async function adjustListingStock(
  listingId: string,
  quantity: number,
  direction: "decrement" | "increment",
) {
  const listingUrl = `${getServerUri()}/listing/${encodeURIComponent(listingId)}`;
  const response = await serverApiFetch(listingUrl, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      await getOrderErrorMessage(
        response,
        `Unable to load listing (${response.status}).`,
      ),
    );
  }

  const body = (await response.json()) as unknown;
  const raw = unwrapOrderEntity(body);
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
  const patchResponse = await serverApiFetch(listingUrl, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stock: nextStock }),
    cache: "no-store",
  });

  if (!patchResponse.ok) {
    throw new Error(
      await getOrderErrorMessage(
        patchResponse,
        `Unable to update listing stock (${patchResponse.status}).`,
      ),
    );
  }

  return currentStock;
}

async function restoreListingStock(listingId: string, stock: number) {
  try {
    await serverApiFetch(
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
    const order = await fetchOrderById(orderId);
    const orderSellerId = getOrderSellerId(order);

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

    const response = await serverApiFetch(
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
        message: await getOrderErrorMessage(
          response,
          `Unable to update order (${response.status}).`,
        ),
      };
    }

    rollbackListing = null;

    const body = (await response.json().catch(() => ({}))) as unknown;
    const raw = unwrapOrderEntity(body) ?? {};
    const updatedOrder: Order = {
      ...order,
      ...(raw as Partial<Order>),
      _id: String(raw._id ?? order._id ?? orderId),
      order_status: nextStatus,
    };

    revalidatePath("/seller/dashboard/order-list");
    revalidatePath("/buyer/dashboard/order-list");
    revalidatePath(`/seller/dashboard/order-list/${orderId}`);
    revalidatePath(`/buyer/dashboard/order-list/${orderId}`);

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
