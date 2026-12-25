"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { CategoryRecord } from "@/lib/category";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

type CategoryResult =
  | { ok: true; category: CategoryRecord }
  | { ok: false; message: string };

type DeleteCategoryResult =
  | { ok: true }
  | { ok: false; message: string };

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

export async function createCategory(
  categoryName: string,
): Promise<CategoryResult> {
  await requireDashboardRole("admin");

  const category_name = categoryName.trim();

  if (!category_name) {
    return { ok: false, message: "Category name is required." };
  }

  try {
    const response = await serverApiFetch(`${getServerUri()}/category`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category_name }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to create category (${response.status}).`,
        ),
      };
    }

    const category = (await response.json()) as CategoryRecord;
    revalidatePath("/admin/dashboard/category");

    return { ok: true, category };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create category. Please try again.",
    };
  }
}

export async function updateCategory(
  categoryId: string,
  categoryName: string,
): Promise<CategoryResult> {
  await requireDashboardRole("admin");

  const category_name = categoryName.trim();

  if (!categoryId) {
    return { ok: false, message: "Category ID is required." };
  }

  if (!category_name) {
    return { ok: false, message: "Category name is required." };
  }

  try {
    const response = await serverApiFetch(
      `${getServerUri()}/category/${encodeURIComponent(categoryId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category_name }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return {
        ok: false,
        message: await getErrorMessage(
          response,
          `Unable to update category (${response.status}).`,
        ),
      };
    }

    const category = (await response.json()) as CategoryRecord;
    revalidatePath("/admin/dashboard/category");

    return { ok: true, category };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update category. Please try again.",
    };
  }
}

export async function deleteCategory(
  categoryId: string,
): Promise<DeleteCategoryResult> {
  await requireDashboardRole("admin");

  if (!categoryId) {
    return { ok: false, message: "Category ID is required." };
  }

  try {
    const response = await serverApiFetch(
      `${getServerUri()}/category/${encodeURIComponent(categoryId)}`,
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
          `Unable to delete category (${response.status}).`,
        ),
      };
    }

    revalidatePath("/admin/dashboard/category");

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to delete category. Please try again.",
    };
  }
}
