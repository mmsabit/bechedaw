"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MdCancel, MdSync } from "react-icons/md";
import { toast } from "react-toastify";
import { cancelBuyerOrder } from "@/app/(dashboard)/buyer/dashboard/order-list/actions";

type BuyerOrderCancelButtonProps = {
  orderId: string;
};

type CancelState = "idle" | "cancelling" | "cancelled";

export default function BuyerOrderCancelButton({
  orderId,
}: BuyerOrderCancelButtonProps) {
  const router = useRouter();
  const [state, setState] = useState<CancelState>("idle");

  async function handleCancel() {
    if (state !== "idle") {
      return;
    }

    setState("cancelling");

    const result = await cancelBuyerOrder(orderId);

    if (!result.ok) {
      toast.error(result.message || "Unable to cancel order.");
      setState("idle");
      return;
    }

    setState("cancelled");
    toast.success("Order cancelled.");
    router.refresh();
  }

  if (state === "cancelled") {
    return (
      <span
        aria-disabled="true"
        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5 font-label text-label-lg text-light-outline opacity-70"
      >
        <MdCancel className="text-[16px]" aria-hidden="true" />
        <span>Order cancelled</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={state === "cancelling"}
      onClick={handleCancel}
      className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {state === "cancelling" ? (
        <MdSync className="animate-spin text-[16px]" aria-hidden="true" />
      ) : (
        <MdCancel className="text-[16px]" aria-hidden="true" />
      )}
      <span>{state === "cancelling" ? "Cancelling..." : "Cancel order"}</span>
    </button>
  );
}
