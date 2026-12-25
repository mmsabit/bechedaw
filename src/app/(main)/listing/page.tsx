import type { Metadata } from "next";
import { MdStorefront } from "react-icons/md";
import ListingBrowser from "@/components/listing/ListingBrowser";
import type { CategoryRecord } from "@/lib/category";
import type { ProductListing } from "@/lib/listing";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "Browse Listings",
  description:
    "Browse active listings on Bechedaw and filter by search, category, and price.",
};

type ListingPageProps = {
  searchParams: Promise<{ q?: string }>;
};

async function getActiveListings(): Promise<ProductListing[]> {
  const response = await serverApiFetch(`${getServerUri()}/listing/activesell`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to load listings (${response.status}).`);
  }

  const data = (await response.json()) as unknown;
  if (!Array.isArray(data)) {
    throw new Error("Unexpected listing response from server.");
  }

  return data as ProductListing[];
}

async function getCategories(): Promise<CategoryRecord[]> {
  try {
    const response = await serverApiFetch(`${getServerUri()}/category`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as unknown;
    return Array.isArray(data) ? (data as CategoryRecord[]) : [];
  } catch {
    return [];
  }
}

export default async function ListingPage({ searchParams }: ListingPageProps) {
  const { q } = await searchParams;
  const initialQuery = typeof q === "string" ? q : "";

  let listings: ProductListing[] = [];
  let categories: CategoryRecord[] = [];
  let loadError: string | null = null;

  try {
    [listings, categories] = await Promise.all([
      getActiveListings(),
      getCategories(),
    ]);
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load listings. Please try again.";
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-6">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-label text-label-md uppercase tracking-wider text-light-primary">
              Marketplace
            </p>
            <h1 className="mt-1 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
              Browse listings
            </h1>
            <p className="mt-1.5 max-w-2xl font-body text-body-lg text-light-on-surface-variant text-pretty">
              Search active listings and narrow results by category and price to
              find exactly what you need.
            </p>
          </div>
          {!loadError ? (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
              <MdStorefront className="text-[18px]" aria-hidden="true" />
              <span>
                {listings.length} active{" "}
                {listings.length === 1 ? "listing" : "listings"}
              </span>
            </span>
          ) : null}
        </section>

        {loadError ? (
          <div
            role="alert"
            className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
          >
            <h2 className="font-headline text-title-lg">
              Unable to load listings
            </h2>
            <p className="font-body text-body-md">{loadError}</p>
          </div>
        ) : (
          <ListingBrowser
            listings={listings}
            categories={categories}
            initialQuery={initialQuery}
          />
        )}
      </div>
    </div>
  );
}
