import Link from "next/link";
import { MdArrowForward } from "react-icons/md";
import ProductCard from "@/components/home/ProductCard";
import type { ProductListing } from "@/lib/listing";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

async function getActiveListings(): Promise<ProductListing[]> {
  try {
    const response = await serverApiFetch(`${getServerUri()}/listing/activesell`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? (data as ProductListing[]) : [];
  } catch {
    return [];
  }
}

export default async function FeaturedListings() {
  const listings = await getActiveListings();

  return (
    <section id="featured" className="bg-light-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <div>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">Discover Featured Finds</h2>
            <p className="mt-1.5 text-pretty font-body text-body-lg text-light-on-surface-variant">Handpicked deals worth checking out.</p>
          </div>
          <Link href="/listing" className="inline-flex shrink-0 items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary">
            <span>View All Listings</span><MdArrowForward className="text-[18px]" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {listings.length > 0 ? (
            listings.slice(0, 4).map((listing) => (
              <ProductCard key={listing._id} listing={listing} />
            ))
          ) : (
            <p className="col-span-full rounded border border-light-outline-variant bg-light-surface p-6 text-center font-body text-body-md text-light-on-surface-variant">
              No active listings are available right now.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
