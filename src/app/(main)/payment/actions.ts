"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { fetchOrderById, getOrderCustomerId } from "@/lib/order-server";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export type InitiateCardPaymentInput = {
  orderId: string;
  phone: string;
  address: string;
};

export type InitiateCardPaymentResult =
  | { ok: true; url: string }
  | { ok: false; message: string };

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

export async function initiateCardPayment(
  input: InitiateCardPaymentInput,
): Promise<InitiateCardPaymentResult> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return {
      ok: false,
      message: "Please sign in to make a card payment.",
    };
  }

  const orderId = readString(input?.orderId);
  const phone = readString(input?.phone);
  const address = readString(input?.address);
  const phoneDigits = phone.replace(/\D/g, "");
  const email = readString(session.user.email);

  if (!orderId) {
    return { ok: false, message: "Order ID is required." };
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return { ok: false, message: "Please enter a valid phone number." };
  }

  if (!address) {
    return { ok: false, message: "Delivery address is required." };
  }

  if (!email) {
    return {
      ok: false,
      message: "Your account email is required for card payment.",
    };
  }

  try {
    const order = await fetchOrderById(orderId);

    if (getOrderCustomerId(order) !== session.user.id) {
      return {
        ok: false,
        message: "You can only pay for orders placed from your account.",
      };
    }

    if (order.order_status !== "PENDING") {
      return {
        ok: false,
        message: "This order is no longer awaiting payment.",
      };
    }

    if (order.payment !== "CARD") {
      return {
        ok: false,
        message: "This order was not set up for card payment.",
      };
    }

    const amount = Number(order.subtotal);

    if (!Number.isFinite(amount) || amount <= 0) {
      return { ok: false, message: "Invalid order amount." };
    }

    const payload = {
      orderId: String(order._id),
      amount,
      currency: "BDT",
      method: "CARD",
      customer: {
        id: session.user.id,
        name: readString(session.user.name) || "Customer",
        email,
        phone,
        address,
        city: "Dhaka",
        country: "Bangladesh",
        postcode: "1000",
      },
    };

    const response = await serverApiFetch(`${getServerUri()}/payment/init`, {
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
          `Unable to start card payment (${response.status}).`,
        ),
      };
    }

    const data = (await response.json()) as {
      success?: boolean;
      url?: string;
      message?: string;
    };

    const url = typeof data?.url === "string" ? data.url.trim() : "";

    if (!data?.success || !url) {
      return {
        ok: false,
        message:
          data?.message ||
          "The payment gateway did not return a redirect URL.",
      };
    }

    return { ok: true, url };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to start card payment. Please try again.",
    };
  }
}
