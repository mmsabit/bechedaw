import type { Metadata } from "next";
import ListingVerificationManager from "@/components/dashboard/ListingVerificationManager";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { CategoryRecord } from "@/lib/category";
import type { ProductListing } from "@/lib/listing";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "Listing Verification",
};

async function getListingsAndCategories(): Promise<{
  listings: ProductListing[];
  categories: CategoryRecord[];
}> {
  const baseUri = getServerUri();
  const [listingsResponse, categoriesResponse] = await Promise.all([
    serverApiFetch(`${baseUri}/listing`, { cache: "no-store" }),
    serverApiFetch(`${baseUri}/category`, { cache: "no-store" }),
  ]);

  if (!listingsResponse.ok) {
    throw new Error(`Unable to load listings (${listingsResponse.status}).`);
  }

  if (!categoriesResponse.ok) {
    throw new Error(`Unable to load categories (${categoriesResponse.status}).`);
  }

  const [listingsData, categoriesData] = await Promise.all([
    listingsResponse.json() as Promise<unknown>,
    categoriesResponse.json() as Promise<unknown>,
  ]);

  if (!Array.isArray(listingsData)) {
    throw new Error("Unexpected listing response from server.");
  }

  if (!Array.isArray(categoriesData)) {
    throw new Error("Unexpected category response from server.");
  }

  return {
    listings: listingsData as ProductListing[],
    categories: categoriesData as CategoryRecord[],
  };
}

export default async function AdminListingVerificationPage() {
  await requireDashboardRole("admin");

  let listings: ProductListing[] = [];
  let categories: CategoryRecord[] = [];
  let loadError: string | null = null;

  try {
    const data = await getListingsAndCategories();
    listings = data.listings;
    categories = data.categories;
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load listings. Please try again.";
  }

  if (loadError) {
    return (
      <div className="flex flex-col gap-7">
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h1 className="font-headline text-title-lg">
            Unable to load listings
          </h1>
          <p className="font-body text-body-md">{loadError}</p>
        </div>
      </div>
    );
  }

  return (
    <ListingVerificationManager
      initialListings={listings}
      categories={categories}
    />
  );
}
