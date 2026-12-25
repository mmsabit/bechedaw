"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import type {
  CreateOrderInput,
  Order,
  PaymentMethod,
} from "@/lib/order";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

type CreateOrderResult =
  | { ok: true; order: Order }
  | { ok: false; message: string };

const VALID_PAYMENTS: PaymentMethod[] = ["CASH_ON_DELIVERY", "CARD"];

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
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

export async function createOrder(
  input: CreateOrderInput,
): Promise<CreateOrderResult> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return { ok: false, message: "Please sign in to place an order." };
  }

  const listingId = readString(input?.listingId);
  const listingName = readString(input?.listingName);
  const listingImage = readString(input?.listingImage);
  const seller = input?.seller;
  const quantity = Number(input?.quantity);
  const unitPrice = Number(input?.unitPrice);
  const payment = input?.payment;
  const deliveryDate = readString(input?.deliveryDate);
  const phone = readString(input?.customer?.phone);
  const address = readString(input?.customer?.address);
  const note = readString(input?.customer?.note);

  if (!listingId || !listingName) {
    return { ok: false, message: "Listing information is required." };
  }

  if (!seller || !readString(seller.id) || !readString(seller.name)) {
    return { ok: false, message: "Seller information is required." };
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return { ok: false, message: "Quantity must be a whole number of at least 1." };
  }

  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    return { ok: false, message: "Unit price must be a valid positive number." };
  }

  if (!payment || !VALID_PAYMENTS.includes(payment)) {
    return { ok: false, message: "Please select a valid payment method." };
  }

  if (!deliveryDate) {
    return { ok: false, message: "Delivery date is required." };
  }

  const deliveryDateValue = new Date(`${deliveryDate}T00:00:00`);

  if (Number.isNaN(deliveryDateValue.getTime())) {
    return { ok: false, message: "Please provide a valid delivery date." };
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return { ok: false, message: "Please provide a valid phone number." };
  }

  if (!address) {
    return { ok: false, message: "Delivery address is required." };
  }

  const subtotal = unitPrice * quantity;

  const payload: CreateOrderInput = {
    listingId,
    listingName,
    listingImage,
    seller: {
      id: readString(seller.id),
      name: readString(seller.name),
      image: readString(seller.image),
    },
    quantity,
    unitPrice,
    subtotal,
    payment,
    order_status: "PENDING",
    deliveryDate,
    customer: {
      id: session.user.id,
      name: session.user.name || "",
      phone,
      address,
      note,
    },
  };

  try {
    const response = await serverApiFetch(`${getServerUri()}/order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to place order (${response.status}).`,
        ),
      };
    }

    const order = (await response.json()) as Order;

    revalidatePath("/listing");
    revalidatePath(`/listing/${listingId}`);

    return { ok: true, order };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to place order. Please try again.",
    };
  }
}
