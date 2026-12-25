import Image from "next/image";
import Link from "next/link";
import { MdLocationOn } from "react-icons/md";
import WishlistButton from "@/components/WishlistButton";
import {
  formatPrice,
  type ProductListing,
  type ProductSeller,
} from "@/lib/listing";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";
import type { CategoryRecord } from "@/lib/category";

type ProductCardProps = {
  listing: ProductListing;
};

async function getCategoryName(categoryId: string): Promise<string | null> {
  try {
    const response = await serverApiFetch(
      `${getServerUri()}/category/${encodeURIComponent(categoryId)}`,
      { cache: "no-store" },
    );

    if (!response.ok) {
      return null;
    }

    const category = await response.json() as CategoryRecord;
    return category.category_name || null;
  } catch {
    return null;
  }
}

export default async function ProductCard({ listing }: ProductCardProps) {
  const seller: ProductSeller | null =
    typeof listing.seller === "string"
      ? null
      : listing.seller;
  const sellerName = seller?.name || "Seller";
  const sellerLastName = sellerName.trim().split(/\s+/).pop() || "Seller";
  const sellerImage = seller?.avatar;
  const locationName =
    listing.location
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .pop() || listing.location;
  const categoryName =
    (await getCategoryName(listing.category)) || listing.category;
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
              alt={listing.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 bg-light-surface-container" />
          )}
          <WishlistButton itemName={listing.title} />
        </div>

        <div className="flex flex-col gap-2.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-primary">
              {categoryName}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-label text-label-sm ${conditionClass}`}
            >
              {listing.condition}
            </span>
          </div>

          <h3 className="font-title text-title-md text-light-on-surface">
            {listing.title}
          </h3>
          <p className="line-clamp-2 font-body text-body-md text-light-on-surface-variant">
            {listing.description}
          </p>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="tabular-nums font-headline text-title-lg text-light-primary">
              {formatPrice(Number(listing.price) || 0)}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-light-outline-variant pt-2 text-light-on-surface-variant">
            <div className="flex min-w-0 items-center gap-2">
              {sellerImage ? (
                <Image
                  src={sellerImage}
                  alt={sellerName}
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-light-primary-container font-label text-label-sm text-light-primary">
                  {sellerName.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="truncate font-label text-label-sm">
                {sellerLastName}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1 font-body text-label-sm">
              <MdLocationOn
                className="text-[15px] text-light-primary"
                aria-hidden="true"
              />
              <span>{locationName}</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="px-4 pb-4 pt-1">
        <Link
          href={`/listing/${encodeURIComponent(listing._id)}`}
          className="inline-flex w-full items-center justify-center rounded bg-light-primary-container px-4 py-2.5 font-label text-label-lg text-light-on-primary-container transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary"
        >
          <span>View Details</span>
        </Link>
      </footer>
    </article>
  );
}
