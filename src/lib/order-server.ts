import type { Order, OrderStatus } from "@/lib/order";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export function unwrapOrderEntity(
  body: unknown,
): Record<string, unknown> | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const record = body as Record<string, unknown>;
  const candidate = record.order ?? record.listing ?? record.data ?? body;

  return candidate && typeof candidate === "object"
    ? (candidate as Record<string, unknown>)
    : null;
}

export async function getOrderErrorMessage(
  response: Response,
  fallback: string,
) {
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

export function getOrderSellerId(order: Order) {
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

export function getOrderCustomerId(order: Order) {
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

export function normalizeOrder(
  raw: Record<string, unknown>,
  fallbackId: string,
): Order {
  return {
    _id: String(raw._id ?? fallbackId),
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

export async function fetchOrderById(orderId: string): Promise<Order> {
  const response = await serverApiFetch(
    `${getServerUri()}/order/${encodeURIComponent(orderId)}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(
      await getOrderErrorMessage(
        response,
        `Unable to load order (${response.status}).`,
      ),
    );
  }

  const body = (await response.json()) as unknown;
  const raw = unwrapOrderEntity(body);

  if (!raw) {
    throw new Error("Unexpected order response from server.");
  }

  return normalizeOrder(raw, orderId);
}
