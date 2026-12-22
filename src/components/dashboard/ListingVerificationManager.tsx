"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  MdCategory,
  MdCheckCircle,
  MdErrorOutline,
  MdInventory2,
  MdListAlt,
  MdLocationOn,
  MdPendingActions,
  MdSearch,
  MdStorefront,
  MdSync,
  MdVisibility,
  MdWarningAmber,
} from "react-icons/md";
import { toast } from "react-toastify";
import { moderateListing } from "@/app/(dashboard)/seller/dashboard/listing/actions";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import type { CategoryRecord } from "@/lib/category";
import {
  formatPrice,
  type ListingStatus,
  type ProductListing,
  type ProductSeller,
} from "@/lib/listing";

type ListingVerificationManagerProps = {
  initialListings: ProductListing[];
  categories: CategoryRecord[];
};

type FilterKey = "ALL" | "PENDING" | "ACTIVE" | "REJECTED";

type ModerationStatus = "ACTIVE" | "REJECTED";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "PENDING", label: "Pending" },
  { key: "ACTIVE", label: "Approved" },
  { key: "REJECTED", label: "Rejected" },
  { key: "ALL", label: "All listings" },
];

const statusConfig: Record<
  ListingStatus,
  {
    label: string;
    className: string;
    icon: typeof MdCheckCircle;
  }
> = {
  PENDING: {
    label: "Pending",
    className: "border-accent/30 bg-accent-container text-on-accent-container",
    icon: MdPendingActions,
  },
  ACTIVE: {
    label: "Approved",
    className:
      "border-light-primary/20 bg-light-primary-container text-light-on-primary-container",
    icon: MdCheckCircle,
  },
  REJECTED: {
    label: "Rejected",
    className: "border-error/20 bg-error/10 text-error",
    icon: MdErrorOutline,
  },
  SOLD: {
    label: "Sold",
    className:
      "border-light-outline-variant bg-light-secondary-container text-light-on-secondary-container",
    icon: MdInventory2,
  },
  EXPIRED: {
    label: "Expired",
    className:
      "border-light-outline-variant bg-light-surface-container text-light-on-surface-variant",
    icon: MdWarningAmber,
  },
};

function getSellerInfo(seller: ProductListing["seller"] | string) {
  if (!seller) {
    return { name: "Unknown seller", email: "" };
  }

  if (typeof seller === "string") {
    return { name: "Seller", email: "", id: seller };
  }

  return {
    name: seller.name || "Unnamed seller",
    email: seller.email || "",
    id: seller.id,
  };
}

export default function ListingVerificationManager({
  initialListings,
  categories,
}: ListingVerificationManagerProps) {
  const [listings, setListings] = useState(initialListings);
  const [filter, setFilter] = useState<FilterKey>("PENDING");
  const [search, setSearch] = useState("");
  const [updating, setUpdating] = useState<{
    id: string;
    status: ModerationStatus;
  } | null>(null);

  const categoryNames = new Map(
    categories.map((category) => [category._id, category.category_name]),
  );

  const pendingCount = listings.filter(
    (listing) => listing.status === "PENDING",
  ).length;
  const approvedCount = listings.filter(
    (listing) => listing.status === "ACTIVE",
  ).length;
  const rejectedCount = listings.filter(
    (listing) => listing.status === "REJECTED",
  ).length;

  const filterCounts: Record<FilterKey, number> = {
    ALL: listings.length,
    PENDING: pendingCount,
    ACTIVE: approvedCount,
    REJECTED: rejectedCount,
  };

  const stats = [
    {
      label: "Pending review",
      value: pendingCount,
      detail: "Awaiting admin approval",
      icon: MdPendingActions,
      iconClass: "bg-accent-container text-on-accent-container",
    },
    {
      label: "Approved listings",
      value: approvedCount,
      detail: "Visible on the marketplace",
      icon: MdCheckCircle,
      iconClass: "bg-light-primary-container text-light-primary",
    },
    {
      label: "Rejected listings",
      value: rejectedCount,
      detail: "Hidden from buyers",
      icon: MdErrorOutline,
      iconClass: "bg-error/10 text-error",
    },
    {
      label: "Total listings",
      value: listings.length,
      detail: "Across the marketplace",
      icon: MdListAlt,
      iconClass:
        "bg-light-secondary-container text-light-on-secondary-container",
    },
  ];

  const normalizedSearch = search.trim().toLowerCase();

  const visibleListings = listings.filter((listing) => {
    if (filter !== "ALL" && listing.status !== filter) {
      return false;
    }

    if (!normalizedSearch) {
      return true;
    }

    const seller = getSellerInfo(listing.seller);
    const categoryName =
      categoryNames.get(listing.category) ?? listing.category ?? "";

    return [
      listing.title,
      listing.description,
      categoryName,
      listing.location,
      seller.name,
      seller.email,
    ].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  });

  async function handleModerate(
    listingId: string,
    status: ModerationStatus,
  ) {
    setUpdating({ id: listingId, status });

    const result = await moderateListing(listingId, status);

    if (!result.ok) {
      toast.error(result.message || "Unable to update listing.");
      setUpdating(null);
      return;
    }

    setListings((current) =>
      current.map((listing) =>
        listing._id === listingId
          ? {
              ...listing,
              ...result.listing,
              _id: String(result.listing._id || listing._id),
              title: result.listing.title || listing.title,
              description: result.listing.description || listing.description,
              category: result.listing.category || listing.category,
              images: result.listing.images || listing.images,
              location: result.listing.location || listing.location,
              price:
                result.listing.price != null
                  ? result.listing.price
                  : listing.price,
              stock:
                result.listing.stock != null
                  ? result.listing.stock
                  : listing.stock,
              status: result.listing.status ?? status,
            }
          : listing,
      ),
    );
    toast.success(
      status === "ACTIVE"
        ? "Listing approved and published."
        : "Listing rejected.",
    );
    setUpdating(null);
  }

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Listing verification"
        description="Review submitted listings and approve or reject them before they reach buyers."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-container px-3.5 py-1.5 font-label text-label-lg text-on-accent-container">
            <MdPendingActions className="text-[18px]" aria-hidden="true" />
            <span>{pendingCount} pending</span>
          </span>
        }
      />

      <section
        aria-label="Listing verification summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${stat.iconClass}`}
                  aria-hidden="true"
                >
                  <Icon className="text-[22px]" />
                </span>
              </div>
              <p className="mt-3 font-body text-label-md text-light-outline">
                {stat.detail}
              </p>
            </article>
          );
        })}
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="flex flex-col gap-4 border-b border-light-outline-variant px-5 py-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Listing approval queue
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Inspect item details and moderate listings submitted by sellers.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
              <MdListAlt className="text-[15px]" aria-hidden="true" />
              <span>{visibleListings.length} shown</span>
            </span>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter listings by status"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((option) => {
                const isActive = filter === option.key;

                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(option.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 ${
                      isActive
                        ? "border-light-primary bg-light-primary text-light-on-primary"
                        : "border-light-outline-variant bg-light-background text-light-on-surface-variant hover:border-light-primary hover:text-light-primary"
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums ${
                        isActive
                          ? "bg-white/20 text-light-on-primary"
                          : "bg-light-surface-container text-light-on-surface-variant"
                      }`}
                    >
                      {filterCounts[option.key]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-72">
              <label htmlFor="listing-verification-search" className="sr-only">
                Search listings
              </label>
              <MdSearch
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-light-outline"
                aria-hidden="true"
              />
              <input
                id="listing-verification-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search title, seller, category..."
                className="w-full rounded border border-light-outline-variant bg-light-background py-2 pl-9 pr-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </div>
          </div>
        </div>

        {visibleListings.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full bg-light-surface-container text-light-on-surface-variant"
              aria-hidden="true"
            >
              <MdInventory2 className="text-[24px]" />
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {listings.length === 0
                ? "No listings have been submitted yet."
                : normalizedSearch
                  ? "No listings match your search."
                  : "No listings in this status."}
            </p>
            {normalizedSearch || filter !== "ALL" ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("ALL");
                }}
                className="font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
              >
                Show all listings
              </button>
            ) : null}
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 p-5 xl:grid-cols-2">
            {visibleListings.map((listing) => {
              const status =
                statusConfig[listing.status] ?? statusConfig.PENDING;
              const StatusIcon = status.icon;
              const seller = getSellerInfo(
                listing.seller as ProductSeller | string,
              );
              const categoryName =
                categoryNames.get(listing.category) ??
                listing.category ??
                "Uncategorized";
              const isUpdating = updating?.id === listing._id;
              const canModerate =
                listing.status === "PENDING" ||
                listing.status === "ACTIVE" ||
                listing.status === "REJECTED";

              return (
                <li
                  key={listing._id || listing.title}
                  className="flex flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-background p-4"
                >
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="relative h-40 w-full shrink-0 overflow-hidden rounded border border-light-outline-variant bg-light-surface-container sm:h-32 sm:w-32">
                      {listing.images ? (
                        <Image
                          src={listing.images}
                          alt={listing.title || "Listing image"}
                          fill
                          sizes="(max-width: 640px) 100vw, 128px"
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <span
                          className="flex h-full w-full items-center justify-center font-label text-label-sm text-light-on-surface-variant"
                          aria-hidden="true"
                        >
                          No image
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 font-label text-label-md text-light-primary">
                            <MdCategory
                              className="text-[15px]"
                              aria-hidden="true"
                            />
                            <span className="truncate">{categoryName}</span>
                          </p>
                          <h3 className="mt-1 font-title text-title-md text-light-on-surface">
                            {listing.title || "Untitled listing"}
                          </h3>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm ${status.className}`}
                        >
                          <StatusIcon
                            className="text-[14px]"
                            aria-hidden="true"
                          />
                          <span>{status.label}</span>
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 font-body text-body-md text-light-on-surface-variant">
                        {listing.description || "No description provided."}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-label-md text-light-on-surface-variant">
                        <span className="inline-flex items-center gap-1.5">
                          <MdStorefront
                            className="text-[15px] text-light-outline"
                            aria-hidden="true"
                          />
                          <span className="truncate">
                            {seller.name}
                            {seller.email ? ` · ${seller.email}` : ""}
                          </span>
                        </span>
                        {listing.location ? (
                          <span className="inline-flex items-center gap-1.5">
                            <MdLocationOn
                              className="text-[15px] text-light-outline"
                              aria-hidden="true"
                            />
                            <span>{listing.location}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant pt-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-label-md text-light-on-surface-variant">
                      <span className="font-title text-title-md text-light-on-surface tabular-nums">
                        {formatPrice(Number(listing.price) || 0)}
                      </span>
                      <span>{listing.condition || "—"}</span>
                      <span className="tabular-nums">
                        Stock {Number(listing.stock) || 0}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <Link
                        href={`/listing/${encodeURIComponent(listing._id)}`}
                        aria-label={`View details for ${listing.title || "listing"}`}
                        className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                      >
                        <MdVisibility
                          className="text-[16px]"
                          aria-hidden="true"
                        />
                        <span>View</span>
                      </Link>

                      {canModerate && listing.status !== "ACTIVE" ? (
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() =>
                            handleModerate(listing._id, "ACTIVE")
                          }
                          aria-label={`Approve ${listing.title || "listing"}`}
                          className="inline-flex items-center gap-1.5 rounded bg-light-primary px-3 py-1.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isUpdating && updating?.status === "ACTIVE" ? (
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

                      {canModerate && listing.status !== "REJECTED" ? (
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() =>
                            handleModerate(listing._id, "REJECTED")
                          }
                          aria-label={`Reject ${listing.title || "listing"}`}
                          className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isUpdating && updating?.status === "REJECTED" ? (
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

                      {!canModerate ? (
                        <span className="font-body text-label-md text-light-outline">
                          No moderation needed
                        </span>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
