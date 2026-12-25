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
import { serverApiFetch } from "@/lib/token";

type CreateListingResult =
  | { ok: true; listing: ProductListing }
  | { ok: false; message: string };

type GetListingResult =
  | { ok: true; listing: ProductListing }
  | { ok: false; message: string };

type DeleteListingResult = { ok: true } | { ok: false; message: string };

export type UpdateListingInput = Pick<
  ProductListing,
  | "title"
  | "description"
  | "category"
  | "price"
  | "condition"
  | "images"
  | "location"
  | "stock"
>;

const VALID_STATUSES: ListingStatus[] = [
  "ACTIVE",
  "SOLD",
  "PENDING",
  "REJECTED",
  "EXPIRED",
];

function normalizeListing(
  raw: Partial<ProductListing>,
  fallback: Partial<ProductListing> = {},
): ProductListing {
  const merged = { ...fallback, ...raw };
  const status =
    merged.status && VALID_STATUSES.includes(merged.status)
      ? merged.status
      : fallback.status ?? DEFAULT_LISTING_STATUS;

  return {
    title: String(merged.title ?? ""),
    description: String(merged.description ?? ""),
    category: String(merged.category ?? ""),
    price: Number(merged.price ?? 0),
    condition: (merged.condition ?? "Used") as ProductCondition,
    images: String(merged.images ?? ""),
    seller:
      merged.seller ?? fallback.seller ?? { id: "", name: "", email: "" },
    location: String(merged.location ?? ""),
    status,
    stock: Number(merged.stock ?? 0),
    _id: merged._id != null ? String(merged._id) : "",
  };
}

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

  if (user.isApprovedseller !== "approved") {
    return {
      ok: false,
      message: "Your seller account must be approved before adding listings.",
    };
  }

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
    const response = await serverApiFetch(`${getServerUri()}/listing`, {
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

export async function getListing(
  listingId: string,
): Promise<GetListingResult> {
  if (!listingId) {
    return { ok: false, message: "Listing ID is required." };
  }

  try {
    const response = await serverApiFetch(
      `${getServerUri()}/listing/${encodeURIComponent(listingId)}`,
      { cache: "no-store" },
    );

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to load listing (${response.status}).`,
        ),
      };
    }

    const body = (await response.json()) as
      | Partial<ProductListing>
      | { data?: Partial<ProductListing>; listing?: Partial<ProductListing> };
    const raw =
      "listing" in body && body.listing
        ? body.listing
        : "data" in body && body.data
          ? body.data
          : (body as Partial<ProductListing>);

    return { ok: true, listing: normalizeListing(raw) };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to load listing. Please try again.",
    };
  }
}

export async function updateListing(
  listingId: string,
  input: UpdateListingInput,
): Promise<CreateListingResult> {
  const user = await requireDashboardRole("seller");

  if (!listingId) {
    return { ok: false, message: "Listing ID is required." };
  }

  const title = input.title.trim();
  const description = input.description.trim();
  const images = input.images.trim();
  const location = input.location.trim();
  const category = input.category.trim();
  const price = Number(input.price);
  const stock = Number(input.stock);
  const condition = input.condition;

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

  const payload = {
    title,
    description,
    category,
    price,
    condition,
    images,
    location,
    stock,
  };

  try {
    const response = await serverApiFetch(
      `${getServerUri()}/listing/${encodeURIComponent(listingId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to update listing (${response.status}).`,
        ),
      };
    }

    const body = (await response.json().catch(() => ({}))) as
      | Partial<ProductListing>
      | { data?: Partial<ProductListing>; listing?: Partial<ProductListing> };
    const raw =
      "listing" in body && body.listing
        ? body.listing
        : "data" in body && body.data
          ? body.data
          : (body as Partial<ProductListing>);

    const seller: ProductSeller = {
      id: user.id,
      name: user.name,
      email: user.email,
      ...(user.image ? { avatar: user.image } : {}),
    };

    const listing = normalizeListing(raw, {
      ...payload,
      _id: listingId,
      seller,
      status: DEFAULT_LISTING_STATUS,
    });

    revalidatePath("/seller/dashboard/listing");
    revalidatePath(`/listing/${listingId}`);

    return { ok: true, listing };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update listing. Please try again.",
    };
  }
}

export async function deleteListing(
  listingId: string,
): Promise<DeleteListingResult> {
  const user = await requireDashboardRole("seller");

  if (!listingId) {
    return { ok: false, message: "Listing ID is required." };
  }

  try {
    const listingResponse = await serverApiFetch(
      `${getServerUri()}/listing/${encodeURIComponent(listingId)}`,
      { cache: "no-store" },
    );

    if (!listingResponse.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          listingResponse,
          `Unable to load listing (${listingResponse.status}).`,
        ),
      };
    }

    const listing = (await listingResponse.json()) as Partial<ProductListing>;
    const sellerId =
      typeof listing.seller === "string"
        ? listing.seller
        : listing.seller?.id;

    if (sellerId !== user.id) {
      return {
        ok: false,
        message: "You can only delete your own listings.",
      };
    }

    const response = await serverApiFetch(
      `${getServerUri()}/listing/${encodeURIComponent(listingId)}`,
      {
        method: "DELETE",
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to delete listing (${response.status}).`,
        ),
      };
    }

    revalidatePath("/seller/dashboard/listing");
    revalidatePath(`/listing/${listingId}`);

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to delete listing. Please try again.",
    };
  }
}

export async function moderateListing(
  listingId: string,
  status: "ACTIVE" | "REJECTED",
): Promise<GetListingResult> {
  await requireDashboardRole("admin");

  if (!listingId) {
    return { ok: false, message: "Listing ID is required." };
  }

  try {
    const response = await serverApiFetch(
      `${getServerUri()}/listing/${encodeURIComponent(listingId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to update listing (${response.status}).`,
        ),
      };
    }

    const body = (await response.json().catch(() => ({}))) as
      | Partial<ProductListing>
      | { data?: Partial<ProductListing>; listing?: Partial<ProductListing> };
    const raw =
      "listing" in body && body.listing
        ? body.listing
        : "data" in body && body.data
          ? body.data
          : (body as Partial<ProductListing>);

    revalidatePath("/seller/dashboard/listing");
    revalidatePath("/admin/dashboard/category/listing-verification");
    revalidatePath(`/listing/${listingId}`);

    return {
      ok: true,
      listing: normalizeListing(raw, { _id: listingId, status }),
    };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update listing. Please try again.",
    };
  }
}
