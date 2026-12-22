"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import {
  DEFAULT_LISTING_STATUS,
  PRODUCT_CONDITIONS,
  type CreateListingInput,
  type ListingStatus,
  type ProductCondition,
  type ProductListing,
  type ProductSeller,
} from "@/lib/listing";
import { getServerUri } from "@/lib/seller";

type CreateListingResult =
  | { ok: true; listing: ProductListing }
  | { ok: false; message: string };

const VALID_STATUSES: ListingStatus[] = [
  "ACTIVE",
  "SOLD",
  "PENDING",
  "REJECTED",
  "EXPIRED",
];

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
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

export async function createListing(
  formData: FormData,
): Promise<CreateListingResult> {
  const user = await requireDashboardRole("seller");

  const title = readField(formData, "title");
  const description = readField(formData, "description");
  const category = readField(formData, "category");
  const images = readField(formData, "images");
  const location = readField(formData, "location");
  const price = Number(readField(formData, "price"));
  const stock = Number(readField(formData, "stock"));
  const condition = readField(formData, "condition") as ProductCondition;

  if (!title || !description || !category || !images || !location) {
    return {
      ok: false,
      message:
        "Title, description, category, image, location, price and stock are required.",
    };
  }

  if (!Number.isFinite(price) || price < 0) {
    return { ok: false, message: "Price must be a valid positive number." };
  }

  if (!Number.isInteger(stock) || stock < 0) {
    return { ok: false, message: "Stock must be a valid whole number." };
  }

  if (!PRODUCT_CONDITIONS.includes(condition)) {
    return { ok: false, message: "Please select a valid product condition." };
  }

  // The form carries seller and status as hidden fields, but both are always
  // resolved from the authenticated session so a seller cannot spoof them.
  const seller: ProductSeller = {
    id: user.id,
    name: user.name,
    email: user.email,
    ...(user.image ? { avatar: user.image } : {}),
  };

  const payload: CreateListingInput = {
    title,
    description,
    category,
    price,
    condition,
    images,
    seller,
    location,
    status: DEFAULT_LISTING_STATUS,
    stock,
  };

  try {
    const response = await fetch(`${getServerUri()}/listing`, {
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
          `Unable to create listing (${response.status}).`,
        ),
      };
    }

    const created = (await response.json()) as Partial<ProductListing>;
    const status =
      created.status && VALID_STATUSES.includes(created.status)
        ? created.status
        : DEFAULT_LISTING_STATUS;

    const listing: ProductListing = {
      ...payload,
      ...created,
      _id: created._id != null ? String(created._id) : "",
      status,
    };

    revalidatePath("/seller/dashboard/listing");

    return { ok: true, listing };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create listing. Please try again.",
    };
  }
}
