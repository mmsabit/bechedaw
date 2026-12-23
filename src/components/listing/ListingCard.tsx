"use client";

import Image from "next/image";
import Link from "next/link";
import { MdInventory2, MdLocationOn } from "react-icons/md";
import WishlistButton from "@/components/WishlistButton";
import { formatPrice, type ProductListing } from "@/lib/listing";

type ListingCardProps = {
  listing: ProductListing;
  categoryName: string;
};

export default function ListingCard({
  listing,
  categoryName,
}: ListingCardProps) {
  const seller =
    typeof listing.seller === "string" ? null : listing.seller;
  const sellerName = seller?.name?.trim() || "Seller";
  const sellerImage = seller?.avatar;
  const locationName =
    listing.location
      ?.split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .pop() || "Location not specified";

  const conditionClass =
    listing.condition === "Brand New"
      ? "bg-light-primary-container text-light-on-primary-container"
      : listing.condition === "Used"
        ? "bg-light-surface-container text-light-on-surface-variant"
        : "bg-light-secondary-container text-light-on-secondary-container";

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-light-outline-variant bg-light-surface transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="relative aspect-4/3 overflow-hidden bg-light-surface-container-low">
          {listing.images ? (
            <Image
              src={listing.images}
              alt={listing.title || "Listing image"}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              unoptimized
              className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
            />
          ) : (
            <span
              className="absolute inset-0 flex items-center justify-center bg-light-surface-container text-light-on-surface-variant"
              aria-hidden="true"
            >
              <MdInventory2 className="text-[32px]" />
            </span>
          )}
          <WishlistButton itemName={listing.title || "listing"} />
        </div>

        <div className="flex flex-col gap-2.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-label text-label-sm text-light-primary">
              {categoryName}
            </span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-label-sm ${conditionClass}`}
            >
              {listing.condition || "Used"}
            </span>
          </div>

          <h2 className="line-clamp-2 font-title text-title-md text-light-on-surface">
            {listing.title || "Untitled listing"}
          </h2>
          <p className="line-clamp-2 font-body text-body-md text-light-on-surface-variant">
            {listing.description || "No description provided."}
          </p>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="tabular-nums font-headline text-title-lg text-light-primary">
              {formatPrice(Number(listing.price) || 0)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-light-outline-variant pt-2 text-light-on-surface-variant">
            <div className="flex min-w-0 items-center gap-2">
              {sellerImage ? (
                <Image
                  src={sellerImage}
                  alt={sellerName}
                  width={24}
                  height={24}
                  unoptimized
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-light-primary-container font-label text-label-sm text-light-primary"
                  aria-hidden="true"
                >
                  {sellerName.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="truncate font-label text-label-sm">
                {sellerName}
              </span>
            </div>

            <div className="flex min-w-0 shrink-0 items-center gap-1 font-body text-label-sm">
              <MdLocationOn
                className="shrink-0 text-[15px] text-light-primary"
                aria-hidden="true"
              />
              <span className="max-w-32 truncate">{locationName}</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="px-4 pb-4 pt-1">
        <Link
          href={`/listing/${encodeURIComponent(listing._id)}`}
          className="inline-flex w-full items-center justify-center rounded bg-light-primary-container px-4 py-2.5 font-label text-label-lg text-light-on-primary-container transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
        >
          <span>View Details</span>
        </Link>
      </footer>
    </article>
  );
}
