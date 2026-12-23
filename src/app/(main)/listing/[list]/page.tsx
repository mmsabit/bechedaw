import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowBack,
  MdCategory,
  MdCheckCircle,
  MdClose,
  MdDelete,
  MdEdit,
  MdInventory2,
  MdLocationOn,
  MdShoppingCart,
  MdStorefront,
} from "react-icons/md";
import {
  deleteListing,
  getListing,
  moderateListing,
} from "@/app/(dashboard)/seller/dashboard/listing/actions";
import { auth } from "@/lib/auth";
import type { CategoryRecord } from "@/lib/category";
import {
  LISTING_STATUS_STYLES,
  formatPrice,
  type ProductListing,
} from "@/lib/listing";
import { getServerUri } from "@/lib/seller";

type ListingPageProps = {
  params: Promise<{ list: string }>;
};

async function fetchCategoryName(categoryId: string): Promise<string | null> {
  if (!categoryId) {
    return null;
  }

  try {
    const response = await fetch(`${getServerUri()}/category`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const categories = (await response.json()) as CategoryRecord[];

    if (!Array.isArray(categories)) {
      return null;
    }

    return (
      categories.find((category) => category._id === categoryId)
        ?.category_name ?? null
    );
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: ListingPageProps): Promise<Metadata> {
  const { list } = await params;
  const result = await getListing(decodeURIComponent(list));

  if (!result.ok) {
    return { title: "Listing details" };
  }

  return {
    title: result.listing.title || "Listing details",
    description: result.listing.description || undefined,
  };
}

export default async function ListingDetailPage({ params }: ListingPageProps) {
  const { list } = await params;
  const listingId = decodeURIComponent(list);
  const result = await getListing(listingId);

  if (!result.ok) {
    return (
      <div className="mx-auto flex max-w-225 flex-col gap-5 px-4 py-14 sm:px-6">
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h1 className="font-headline text-title-lg">
            Unable to load listing
          </h1>
          <p className="font-body text-body-md">{result.message}</p>
        </div>
        <Link
          href="/seller/dashboard/listing"
          className="inline-flex w-fit items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
        >
          <MdArrowBack className="text-[17px]" aria-hidden="true" />
          <span>Back to listings</span>
        </Link>
      </div>
    );
  }

  const listing: ProductListing = result.listing;
  const session = await auth.api.getSession({ headers: await headers() });
  const role = session?.user.role;
  const categoryName =
    (await fetchCategoryName(listing.category)) ?? listing.category;
  const seller =
    typeof listing.seller === "string"
      ? { name: "Seller", email: "" }
      : listing.seller;
  const sellerId =
    typeof listing.seller === "string"
      ? listing.seller
      : listing.seller?.id;
  const isOwnListing =
    role === "seller" &&
    Boolean(session?.user.id) &&
    sellerId === session?.user.id;

  return (
    <div className="mx-auto flex w-full max-w-295 flex-col gap-6 px-4 py-10 sm:px-6 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/seller/dashboard/listing"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
        >
          <MdArrowBack className="text-[17px]" aria-hidden="true" />
          <span>Back to listings</span>
        </Link>
        <span
          className={`rounded-full px-3 py-1 font-label text-label-sm ${LISTING_STATUS_STYLES[listing.status] ?? LISTING_STATUS_STYLES.PENDING}`}
        >
          {listing.status}
        </span>
      </div>

      <article className="grid grid-cols-1 gap-6 rounded-lg border border-light-outline-variant bg-light-surface p-5 lg:grid-cols-2 lg:gap-8 lg:p-6">
        <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-background">
          {listing.images ? (
            <Image
              src={listing.images}
              alt={listing.title}
              width={720}
              height={560}
              unoptimized
              className="h-full max-h-120 w-full object-contain"
            />
          ) : (
            <div className="flex h-72 items-center justify-center font-body text-body-md text-light-on-surface-variant">
              No image available
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <p className="flex items-center gap-1.5 font-label text-label-md text-light-primary">
              <MdCategory className="text-[16px]" aria-hidden="true" />
              <span>{categoryName}</span>
            </p>
            <h1 className="mt-2 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
              {listing.title}
            </h1>
            <p className="mt-3 font-headline text-headline-md text-light-primary tabular-nums">
              {formatPrice(Number(listing.price) || 0)}
            </p>
          </div>

          <p className="whitespace-pre-line font-body text-body-md text-light-on-surface-variant">
            {listing.description || "No description provided."}
          </p>

          <dl className="grid grid-cols-1 gap-3 rounded border border-light-outline-variant bg-light-background p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <MdInventory2
                className="mt-0.5 text-[18px] text-light-primary"
                aria-hidden="true"
              />
              <div>
                <dt className="font-label text-label-sm text-light-outline">
                  Condition
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {listing.condition}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MdInventory2
                className="mt-0.5 text-[18px] text-light-primary"
                aria-hidden="true"
              />
              <div>
                <dt className="font-label text-label-sm text-light-outline">
                  Stock
                </dt>
                <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                  {listing.stock} available
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:col-span-2">
              <MdLocationOn
                className="mt-0.5 text-[18px] text-light-primary"
                aria-hidden="true"
              />
              <div>
                <dt className="font-label text-label-sm text-light-outline">
                  Location
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {listing.location || "Not specified"}
                </dd>
              </div>
            </div>
          </dl>

          <div className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-background p-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-primary-container text-light-primary"
              aria-hidden="true"
            >
              <MdStorefront className="text-[20px]" />
            </span>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-outline">
                Seller
              </p>
              <p className="truncate font-title text-title-md text-light-on-surface">
                {seller?.name || "Unknown seller"}
              </p>
              {seller?.email ? (
                <p className="truncate font-body text-label-md text-light-on-surface-variant">
                  {seller.email}
                </p>
              ) : null}
            </div>
          </div>

          {role === "buyer" || (role === "seller" && !isOwnListing) ? (
            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary/90"
            >
              <MdShoppingCart className="text-[20px]" aria-hidden="true" />
              <span>Order now</span>
            </button>
          ) : isOwnListing ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href={`/seller/dashboard/listing?edit=${encodeURIComponent(listing._id)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary/90"
              >
                <MdEdit className="text-[20px]" aria-hidden="true" />
                <span>Edit listing</span>
              </Link>
              <form
                action={async () => {
                  "use server";
                  await deleteListing(listing._id);
                }}
              >
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-error/30 bg-error/10 px-5 py-3 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15"
                >
                  <MdDelete className="text-[20px]" aria-hidden="true" />
                  <span>Delete listing</span>
                </button>
              </form>
            </div>
          ) : null}

          {role === "admin" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <form
                action={async () => {
                  "use server";
                  await moderateListing(listing._id, "ACTIVE");
                }}
              >
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary/90"
                >
                  <MdCheckCircle className="text-[20px]" aria-hidden="true" />
                  <span>Approve</span>
                </button>
              </form>
              <form
                action={async () => {
                  "use server";
                  await moderateListing(listing._id, "REJECTED");
                }}
              >
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-error/30 bg-error/10 px-5 py-3 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15"
                >
                  <MdClose className="text-[20px]" aria-hidden="true" />
                  <span>Reject</span>
                </button>
              </form>
            </div>
          ) : null}
        </div>
      </article>
    </div>
  );
}
