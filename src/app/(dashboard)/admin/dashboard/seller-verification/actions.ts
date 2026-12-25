"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import {
  getServerUri,
  type SellerApprovalStatus,
  type SellerRecord,
} from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

type UpdateSellerResult =
  | { ok: true; seller: SellerRecord }
  | { ok: false; message: string };

export async function updateSellerApproval(
  sellerId: string,
  status: SellerApprovalStatus,
): Promise<UpdateSellerResult> {
  await requireDashboardRole("admin");

  if (
    !sellerId ||
    !["pending", "approved", "rejected"].includes(status)
  ) {
    return { ok: false, message: "Invalid seller update request." };
  }

  try {
    const response = await serverApiFetch(
      `${getServerUri()}/seller/${encodeURIComponent(sellerId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApprovedseller: status }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      let message = `Unable to update seller (${response.status}).`;

      try {
        const errorBody = (await response.json()) as { message?: string };
        if (errorBody?.message) {
          message = errorBody.message;
        }
      } catch {
        // Keep the status-based fallback message.
      }

      return { ok: false, message };
    }

    const seller = (await response.json()) as SellerRecord;
    revalidatePath("/admin/dashboard/seller-verification");

    return { ok: true, seller };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update seller. Please try again.",
    };
  }
}
