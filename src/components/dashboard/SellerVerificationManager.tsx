"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MdCheckCircle,
  MdErrorOutline,
  MdPendingActions,
  MdStoreMallDirectory,
  MdSync,
  MdWarningAmber,
} from "react-icons/md";
import { toast } from "react-toastify";
import { updateSellerApproval } from "@/app/(dashboard)/admin/dashboard/seller-verification/actions";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import type { SellerApprovalStatus, SellerRecord } from "@/lib/seller";

type SellerVerificationManagerProps = {
  initialSellers: SellerRecord[];
};

const statusConfig: Record<
  SellerApprovalStatus,
  {
    label: string;
    className: string;
    icon: typeof MdCheckCircle;
  }
> = {
  pending: {
    label: "Pending",
    className: "border-accent/30 bg-accent-container text-on-accent-container",
    icon: MdWarningAmber,
  },
  approved: {
    label: "Approved",
    className:
      "border-light-primary/20 bg-light-primary-container text-light-on-primary-container",
    icon: MdCheckCircle,
  },
  rejected: {
    label: "Rejected",
    className: "border-error/20 bg-error/10 text-error",
    icon: MdErrorOutline,
  },
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "S";
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatDate(value?: string) {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function SellerVerificationManager({
  initialSellers,
}: SellerVerificationManagerProps) {
  const [sellers, setSellers] = useState(initialSellers);
  const [updating, setUpdating] = useState<{
    id: string;
    status: SellerApprovalStatus;
  } | null>(null);

  const pendingCount = sellers.filter(
    (seller) => seller.isApprovedseller === "pending",
  ).length;
  const approvedCount = sellers.filter(
    (seller) => seller.isApprovedseller === "approved",
  ).length;
  const rejectedCount = sellers.filter(
    (seller) => seller.isApprovedseller === "rejected",
  ).length;

  async function handleStatusChange(
    sellerId: string,
    status: SellerApprovalStatus,
  ) {
    setUpdating({ id: sellerId, status });

    const result = await updateSellerApproval(sellerId, status);

    if (!result.ok) {
      toast.error(result.message || "Unable to update seller.");
      setUpdating(null);
      return;
    }

    setSellers((current) =>
      current.map((seller) =>
        seller._id === sellerId
          ? {
              ...seller,
              ...result.seller,
              _id: String(result.seller._id ?? seller._id),
              isApprovedseller: result.seller.isApprovedseller ?? status,
            }
          : seller,
      ),
    );
    toast.success(
      status === "approved"
        ? "Seller approved successfully."
        : status === "rejected"
          ? "Seller application rejected."
          : "Seller status updated.",
    );
    setUpdating(null);
  }

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Seller verification"
        description="Review seller applications and approve storefronts that meet marketplace requirements."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-container px-3.5 py-1.5 font-label text-label-lg text-on-accent-container">
            <MdPendingActions className="text-[18px]" aria-hidden="true" />
            <span>{pendingCount} pending</span>
          </span>
        }
      />

      <section
        aria-label="Seller verification summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Pending review
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            {pendingCount}
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-amber-600">
            <MdWarningAmber className="text-[16px]" aria-hidden="true" />
            <span>Waiting for verification</span>
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Approved sellers
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            {approvedCount}
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdCheckCircle className="text-[16px]" aria-hidden="true" />
            <span>Active storefronts</span>
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Rejected applications
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            {rejectedCount}
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-error">
            <MdErrorOutline className="text-[16px]" aria-hidden="true" />
            <span>Not approved for selling</span>
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Total sellers
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            {sellers.length}
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdStoreMallDirectory className="text-[16px]" aria-hidden="true" />
            <span>Registered seller accounts</span>
          </p>
        </article>
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="border-b border-light-outline-variant px-5 py-4">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Seller approval queue
          </h2>
          <p className="font-body text-label-md text-light-on-surface-variant">
            Applications waiting for manual verification.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">
                  Applicant
                </th>
                <th scope="col" className="px-5 py-3 font-label">
                  Joined
                </th>
                <th scope="col" className="px-5 py-3 font-label">
                  Terms
                </th>
                <th scope="col" className="px-5 py-3 font-label">
                  Status
                </th>
                <th scope="col" className="px-5 py-3 text-right font-label">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {sellers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-light-on-surface-variant"
                  >
                    No seller applications found.
                  </td>
                </tr>
              ) : (
                sellers.map((seller) => {
                  const status = statusConfig[seller.isApprovedseller];
                  const StatusIcon = status.icon;
                  const isUpdating = updating?.id === seller._id;
                  const currentStatus = seller.isApprovedseller;

                  return (
                    <tr key={seller._id}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {seller.image ? (
                            <Image
                              src={seller.image}
                              alt={`${seller.name}'s profile picture`}
                              width={36}
                              height={36}
                              unoptimized
                              className="h-9 w-9 shrink-0 rounded-full border border-light-outline-variant object-cover"
                            />
                          ) : (
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-secondary font-label text-label-md text-light-secondary-container"
                              aria-hidden="true"
                            >
                              {getInitials(seller.name || seller.email)}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-title text-label-lg text-light-on-surface">
                              {seller.name || "Unnamed seller"}
                            </p>
                            <p className="truncate text-label-sm text-light-on-surface-variant">
                              {seller.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                        {formatDate(seller.createdAt)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 font-label text-label-sm ${
                            seller.termsAccepted
                              ? "bg-light-surface-container-low text-light-on-surface-variant"
                              : "bg-light-surface-container text-light-outline"
                          }`}
                        >
                          {seller.termsAccepted ? "Accepted" : "Not accepted"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm ${status.className}`}
                        >
                          <StatusIcon
                            className="text-[14px]"
                            aria-hidden="true"
                          />
                          <span>{status.label}</span>
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          {currentStatus !== "approved" ? (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() =>
                                handleStatusChange(seller._id, "approved")
                              }
                              className="inline-flex items-center gap-1.5 rounded bg-light-primary px-3 py-1.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isUpdating &&
                              updating?.status === "approved" ? (
                                <MdSync
                                  className="animate-spin text-[16px]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <MdCheckCircle
                                  className="text-[16px]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>Approve</span>
                            </button>
                          ) : null}
                          {currentStatus !== "rejected" ? (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() =>
                                handleStatusChange(seller._id, "rejected")
                              }
                              className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isUpdating &&
                              updating?.status === "rejected" ? (
                                <MdSync
                                  className="animate-spin text-[16px]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <MdErrorOutline
                                  className="text-[16px]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>Reject</span>
                            </button>
                          ) : null}
                          {currentStatus === "approved" ? (
                            <span className="font-body text-label-md text-light-outline">
                              Storefront live
                            </span>
                          ) : null}
                          {currentStatus === "rejected" ? (
                            <span className="font-body text-label-md text-light-outline">
                              Application closed
                            </span>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
