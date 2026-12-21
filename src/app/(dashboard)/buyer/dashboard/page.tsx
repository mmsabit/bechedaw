import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MdAccountBalanceWallet,
  MdArrowForward,
  MdBookmarkBorder,
  MdChatBubbleOutline,
  MdFavoriteBorder,
  MdLocalShipping,
  MdLocationOn,
  MdReceiptLong,
  MdSearch,
  MdShield,
  MdVerifiedUser,
} from "react-icons/md";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Buyer Dashboard",
};

const stats = [
  {
    label: "Active orders",
    value: "3",
    detail: "1 arriving this week",
    icon: MdLocalShipping,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Saved items",
    value: "14",
    detail: "4 recent price drops",
    icon: MdFavoriteBorder,
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "Unread messages",
    value: "2",
    detail: "From 2 sellers",
    icon: MdChatBubbleOutline,
    iconClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    label: "Total spent",
    value: "৳86,500",
    detail: "Across 7 protected orders",
    icon: MdAccountBalanceWallet,
    iconClass: "bg-light-surface-container text-light-on-surface-variant",
  },
];

const recentOrders = [
  {
    id: "BD-2841",
    title: "iPhone 13 (128GB)",
    seller: "Tariqul Islam",
    image: "/images/image_9.png",
    amount: "৳42,000",
    status: "In transit",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    eta: "Arrives Thu, 24 Dec",
  },
  {
    id: "BD-2836",
    title: "Wooden Study Table",
    seller: "Rafiq Ahmed",
    image: "/images/image_13.png",
    amount: "৳4,500",
    status: "Processing",
    statusClass: "bg-accent-container text-on-accent-container",
    eta: "Dispatching in 1–2 days",
  },
  {
    id: "BD-2819",
    title: "Canon EOS 200D",
    seller: "Nusrat Jahan",
    image: "/images/image_11.png",
    amount: "৳38,000",
    status: "Delivered",
    statusClass: "bg-light-secondary-container text-light-on-secondary-container",
    eta: "Delivered 18 Dec",
  },
];

const savedSearches = [
  { term: "iPhone under ৳35,000", matches: 12 },
  { term: "Study desk · Uttara", matches: 5 },
  { term: "DSLR camera · Like New", matches: 8 },
];

const recommendations = [
  {
    title: "iPhone 13 (128GB)",
    image: "/images/image_9.png",
    price: "৳42,000",
    category: "Electronics",
    location: "Dhanmondi",
    condition: "Like New",
  },
  {
    title: "Wooden Study Table",
    image: "/images/image_13.png",
    price: "৳4,500",
    category: "Furniture",
    location: "Uttara",
    condition: "Used",
  },
  {
    title: "Canon EOS 200D",
    image: "/images/image_11.png",
    price: "৳38,000",
    category: "Electronics",
    location: "Banani",
    condition: "Like New",
  },
  {
    title: "Gaming Headphones",
    image: "/images/gaming-headphones.png",
    price: "৳2,200",
    category: "Electronics",
    location: "Mirpur",
    condition: "Refurbished",
  },
];

export default async function BuyerDashboardPage() {
  const user = await requireDashboardRole("buyer");
  const firstName = user.name?.trim().split(/\s+/)[0] || "there";

  return (
    <div className="flex flex-col gap-7">
      <section
        id="overview"
        className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-secondary p-6 text-light-on-secondary shadow-[0_24px_60px_-32px_rgba(6,78,59,0.55)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-light-primary/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-accent/25 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.45fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-label text-label-md text-light-secondary-container">
              <MdVerifiedUser className="text-[16px]" aria-hidden="true" />
              <span>Buyer dashboard</span>
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-secondary text-balance lg:text-headline-lg">
              Welcome back, {firstName}.
            </h1>
            <p className="max-w-xl font-body text-body-lg text-light-secondary-container text-pretty">
              Keep track of your orders, revisit saved finds, and discover
              fresh deals from trusted sellers near you.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/#featured"
                className="inline-flex items-center gap-2 rounded bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-secondary transition-colors duration-state-change hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <MdSearch className="text-[18px]" aria-hidden="true" />
                <span>Explore listings</span>
              </Link>
              <Link
                href="#orders"
                className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/10 px-4 py-2.5 font-label text-label-lg text-light-on-secondary transition-colors duration-state-change hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <MdReceiptLong className="text-[18px]" aria-hidden="true" />
                <span>Track orders</span>
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-light-surface text-light-primary"
                aria-hidden="true"
              >
                <MdShield className="text-[22px]" />
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-secondary">
                  Buyer protection is active
                </p>
                <p className="font-body text-label-md text-light-secondary-container">
                  Every order is covered from payment to delivery.
                </p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
              <div>
                <dt className="font-body text-label-sm text-light-secondary-container">
                  Next delivery
                </dt>
                <dd className="font-title text-title-md text-light-on-secondary">
                  Thu, 24 Dec
                </dd>
              </div>
              <div>
                <dt className="font-body text-label-sm text-light-secondary-container">
                  Orders protected
                </dt>
                <dd className="font-title text-title-md text-light-on-secondary">
                  7 of 7
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section
        aria-label="Buyer summary"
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

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section
          id="orders"
          className="rounded-lg border border-light-outline-variant bg-light-surface lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">
                Recent orders
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Track deliveries and review completed purchases.
              </p>
            </div>
            <span className="rounded-full bg-light-primary-container px-2.5 py-1 font-label text-label-sm text-light-on-primary-container">
              3 active
            </span>
          </div>

          <ul className="divide-y divide-light-outline-variant">
            {recentOrders.map((order) => (
              <li
                key={order.id}
                className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <Image
                    src={order.image}
                    alt={order.title}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-title text-title-md text-light-on-surface">
                      {order.title}
                    </p>
                    <p className="font-body text-label-md text-light-on-surface-variant">
                      Order {order.id} · {order.seller}
                    </p>
                    <p className="mt-0.5 font-body text-label-md text-light-outline">
                      {order.eta}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`rounded-full px-2.5 py-1 font-label text-label-sm ${order.statusClass}`}
                  >
                    {order.status}
                  </span>
                  <span className="w-20 text-right font-headline text-title-md text-light-on-surface tabular-nums">
                    {order.amount}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="flex flex-col gap-5 lg:col-span-4">
          <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <div className="flex items-center gap-2">
              <span
                className="flex h-9 w-9 items-center justify-center rounded bg-light-primary-container text-light-primary"
                aria-hidden="true"
              >
                <MdBookmarkBorder className="text-[20px]" />
              </span>
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Saved searches
                </h2>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  New matches near you
                </p>
              </div>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {savedSearches.map((search) => (
                <li key={search.term}>
                  <Link
                    href="/#featured"
                    className="flex items-center justify-between gap-3 rounded border border-light-outline-variant bg-light-background px-3.5 py-2.5 transition-colors duration-state-change hover:border-light-primary"
                  >
                    <span className="min-w-0 truncate font-body text-body-md text-light-on-surface">
                      {search.term}
                    </span>
                    <span className="shrink-0 rounded-full bg-light-primary-container px-2 py-0.5 font-label text-label-sm text-light-on-primary-container tabular-nums">
                      {search.matches} new
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/#categories"
              className="mt-4 inline-flex items-center gap-1 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
            >
              <span>Browse all categories</span>
              <MdArrowForward className="text-[17px]" aria-hidden="true" />
            </Link>
          </section>

          <section className="rounded-lg border border-light-outline-variant bg-accent-container p-5 text-on-accent-container">
            <h2 className="font-title text-title-md">Buyer tip</h2>
            <p className="mt-1.5 font-body text-body-md">
              Check seller ratings and read condition details before paying.
              Keep all chats and payments inside Bechedaw for escrow
              protection.
            </p>
          </section>
        </aside>
      </div>

      <section id="saved" aria-labelledby="buyer-picks-heading">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="buyer-picks-heading"
              className="font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-md"
            >
              Fresh picks for you
            </h2>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
              Popular finds based on your saved searches and recent views.
            </p>
          </div>
          <Link
            href="/#featured"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
          >
            <span>View all listings</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {recommendations.map((item) => (
            <Link
              key={item.title}
              href="/#featured"
              className="group flex flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-light-primary hover:shadow-md"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-light-surface-container-low">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-light-surface/95 px-2.5 py-1 font-label text-label-sm text-light-on-surface">
                  {item.condition}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <span className="font-label text-label-sm text-light-primary">
                  {item.category}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                  <span className="font-headline text-title-lg text-light-primary tabular-nums">
                    {item.price}
                  </span>
                  <span className="inline-flex items-center gap-1 font-body text-label-sm text-light-outline">
                    <MdLocationOn className="text-[15px]" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
