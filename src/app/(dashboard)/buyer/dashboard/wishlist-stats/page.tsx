import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MdArrowForward,
  MdFavoriteBorder,
  MdNotificationsActive,
  MdPriceChange,
  MdShoppingBag,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Wishlist Statistics",
};

const stats = [
  {
    label: "Saved items",
    value: "14",
    detail: "4 added in the last 30 days",
    icon: MdFavoriteBorder,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Price drops",
    value: "4",
    detail: "Potential savings of ৳5,600",
    icon: MdPriceChange,
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "Back in stock",
    value: "2",
    detail: "Sellers restocked recently",
    icon: MdNotificationsActive,
    iconClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    label: "Average saved price",
    value: "৳24,800",
    detail: "Across all wishlist items",
    icon: MdShoppingBag,
    iconClass: "bg-light-surface-container text-light-on-surface-variant",
  },
];

const wishlistItems = [
  {
    title: "iPhone 13 (128GB)",
    image: "/images/image_9.png",
    price: "৳42,000",
    change: "Down ৳3,000",
    changeClass: "bg-light-primary-container text-light-on-primary-container",
    availability: "Available",
    saved: "Saved 2 days ago",
  },
  {
    title: "Canon EOS 200D",
    image: "/images/image_11.png",
    price: "৳38,000",
    change: "No change",
    changeClass: "bg-light-surface-container text-light-on-surface-variant",
    availability: "Available",
    saved: "Saved 5 days ago",
  },
  {
    title: "Wooden Study Table",
    image: "/images/image_13.png",
    price: "৳4,500",
    change: "Down ৳500",
    changeClass: "bg-light-primary-container text-light-on-primary-container",
    availability: "1 left",
    saved: "Saved 1 week ago",
  },
  {
    title: "Gaming Headphones",
    image: "/images/gaming-headphones.png",
    price: "৳2,200",
    change: "Back in stock",
    changeClass: "bg-accent-container text-on-accent-container",
    availability: "Restocked",
    saved: "Saved 1 week ago",
  },
];

export default async function BuyerWishlistStatsPage() {
  await requireDashboardRole("buyer");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Buyer Hub"
        title="Wishlist statistics"
        description="Track price changes, stock alerts, and the items you are watching."
        action={
          <Link
            href="/#featured"
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <span>Browse listings</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
        }
      />

      <section
        aria-label="Wishlist summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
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
              Saved items
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Items with recent price or availability updates.
            </p>
          </div>
          <span className="rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
            14 saved
          </span>
        </div>

        <ul className="divide-y divide-light-outline-variant">
          {wishlistItems.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-title text-title-md text-light-on-surface">
                    {item.title}
                  </p>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {item.saved} · {item.availability}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span
                  className={`rounded-full px-2.5 py-1 font-label text-label-sm ${item.changeClass}`}
                >
                  {item.change}
                </span>
                <span className="w-24 text-right font-title text-title-md text-light-on-surface tabular-nums">
                  {item.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
