"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order } from "@/lib/order";
import {
  fetchOrderById,
  getOrderCustomerId,
  getOrderErrorMessage,
  unwrapOrderEntity,
} from "@/lib/order-server";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

type CancelOrderResult =
  | { ok: true; order: Order }
  | { ok: false; message: string };

export async function cancelBuyerOrder(
  orderId: string,
): Promise<CancelOrderResult> {
  const user = await requireDashboardRole("buyer");

  if (!orderId) {
    return { ok: false, message: "Order ID is required." };
  }

  try {
    const order = await fetchOrderById(orderId);
    const customerId = getOrderCustomerId(order);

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

    const response = await serverApiFetch(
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
        message: await getOrderErrorMessage(
          response,
          `Unable to cancel order (${response.status}).`,
        ),
      };
    }

    const body = (await response.json().catch(() => ({}))) as unknown;
    const raw = unwrapOrderEntity(body) ?? {};
    const updatedOrder: Order = {
      ...order,
      ...(raw as Partial<Order>),
      _id: String(raw._id ?? order._id ?? orderId),
      order_status: "CANCELLED",
    };

    revalidatePath("/buyer/dashboard/order-list");
    revalidatePath("/seller/dashboard/order-list");
    revalidatePath(`/buyer/dashboard/order-list/${orderId}`);
    revalidatePath(`/seller/dashboard/order-list/${orderId}`);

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
