import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MdAddCircleOutline,
  MdArrowForward,
  MdInventory2,
  MdVisibility,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Listing",
};

const stats = [
  {
    label: "Active listings",
    value: "8",
    detail: "2 added this week",
    icon: MdInventory2,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Total views",
    value: "1,284",
    detail: "+12.4% from last week",
    icon: MdVisibility,
    iconClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    label: "Saved by buyers",
    value: "58",
    detail: "Across all active items",
    icon: MdAddCircleOutline,
    iconClass: "bg-accent-container text-on-accent-container",
  },
];

const listings = [
  {
    title: "iPhone 13 (128GB)",
    image: "/images/image_9.png",
    price: "৳42,000",
    views: "486 views",
    saved: "31 saves",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    title: "Canon EOS 200D",
    image: "/images/image_11.png",
    price: "৳38,000",
    views: "312 views",
    saved: "18 saves",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    title: "Wooden Study Table",
    image: "/images/image_13.png",
    price: "৳4,500",
    views: "164 views",
    saved: "9 saves",
    status: "Sold",
    statusClass: "bg-light-surface-container text-light-on-surface-variant",
  },
  {
    title: "Gaming Headphones",
    image: "/images/gaming-headphones.png",
    price: "৳2,200",
    views: "322 views",
    saved: "12 saves",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
];

export default async function SellerListingPage() {
  await requireDashboardRole("seller");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Seller Studio"
        title="Listing"
        description="Manage the products in your storefront and monitor their performance."
        action={
          <Link
            href="/#become-seller"
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdAddCircleOutline className="text-[18px]" aria-hidden="true" />
            <span>Add listing</span>
          </Link>
        }
      />

      <section
        aria-label="Listing summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-lg border border-light-outline-variant bg-light-surface p-5"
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

      <section className="rounded-lg border border-light-outline-variant bg-light-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Your listings
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Current items in your storefront.
            </p>
          </div>
          <Link
            href="/#featured"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
          >
            <span>Browse marketplace</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
        </div>

        <ul className="divide-y divide-light-outline-variant">
          {listings.map((listing) => (
            <li
              key={listing.title}
              className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-title text-title-md text-light-on-surface">
                    {listing.title}
                  </p>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {listing.views} · {listing.saved}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span
                  className={`rounded-full px-2.5 py-1 font-label text-label-sm ${listing.statusClass}`}
                >
                  {listing.status}
                </span>
                <span className="w-24 text-right font-title text-title-md text-light-on-surface tabular-nums">
                  {listing.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
