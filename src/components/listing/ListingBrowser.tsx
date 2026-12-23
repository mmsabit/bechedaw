"use client";

import { useState } from "react";
import {
  MdClose,
  MdFilterList,
  MdInventory2,
  MdRestartAlt,
  MdSearch,
  MdSearchOff,
} from "react-icons/md";
import ListingCard from "@/components/listing/ListingCard";
import type { CategoryRecord } from "@/lib/category";
import type { ProductListing } from "@/lib/listing";

type ListingBrowserProps = {
  listings: ProductListing[];
  categories: CategoryRecord[];
  initialQuery?: string;
};

const PRICE_PRESETS = [
  { label: "Under ৳5,000", min: "", max: "5000" },
  { label: "৳5,000 – ৳20,000", min: "5000", max: "20000" },
  { label: "৳20,000 – ৳50,000", min: "20000", max: "50000" },
  { label: "Over ৳50,000", min: "50000", max: "" },
];

function parsePrice(value: string) {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function ListingBrowser({
  listings,
  categories,
  initialQuery = "",
}: ListingBrowserProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const categoryNameMap = new Map(
    categories.map((category) => [category._id, category.category_name]),
  );

  const categoryIds = new Set<string>();
  categories.forEach((category) => categoryIds.add(category._id));
  listings.forEach((listing) => {
    if (listing.category) {
      categoryIds.add(listing.category);
    }
  });

  const categoryOptions = Array.from(categoryIds).map((categoryId) => ({
    id: categoryId,
    name: categoryNameMap.get(categoryId) || categoryId,
    count: listings.filter((listing) => listing.category === categoryId).length,
  }));

  const normalizedQuery = query.trim().toLowerCase();
  const parsedMin = parsePrice(minPrice);
  const parsedMax = parsePrice(maxPrice);
  const priceRangeInvalid =
    parsedMin !== null && parsedMax !== null && parsedMin > parsedMax;

  const visibleListings = listings.filter((listing) => {
    if (
      selectedCategory !== "ALL" &&
      listing.category !== selectedCategory
    ) {
      return false;
    }

    const price = Number(listing.price) || 0;

    if (parsedMin !== null && price < parsedMin) {
      return false;
    }

    if (parsedMax !== null && price > parsedMax) {
      return false;
    }

    if (normalizedQuery) {
      const seller =
        typeof listing.seller === "string" ? null : listing.seller;
      const categoryName =
        categoryNameMap.get(listing.category) ??
        listing.category ??
        "";

      const searchableText = [
        listing.title,
        listing.description,
        listing.location,
        listing.condition,
        categoryName,
        seller?.name,
        seller?.email,
      ]
        .map((value) => String(value ?? ""))
        .join(" ")
        .toLowerCase();

      if (!searchableText.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const hasActiveFilters =
    normalizedQuery !== "" ||
    selectedCategory !== "ALL" ||
    minPrice.trim() !== "" ||
    maxPrice.trim() !== "";

  function resetFilters() {
    setQuery("");
    setSelectedCategory("ALL");
    setMinPrice("");
    setMaxPrice("");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-light-outline-variant bg-light-surface p-4 shadow-[0_1px_2px_rgba(6,78,59,0.05)] sm:p-5">
        <label htmlFor="listing-search" className="sr-only">
          Search listings
        </label>
        <div className="relative">
          <MdSearch
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[22px] text-light-outline"
            aria-hidden="true"
          />
          <input
            id="listing-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, description, category, seller or location..."
            className="w-full rounded-lg border border-light-outline-variant bg-light-background py-3.5 pl-12 pr-12 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            >
              <MdClose className="text-[18px]" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <p className="mt-2 font-body text-label-md text-light-outline">
          Results update instantly as you type.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <aside className="lg:sticky lg:top-24 lg:col-span-3">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-wide text-light-on-surface-variant">
                <MdFilterList className="text-[18px]" aria-hidden="true" />
                <span>Filters</span>
              </h2>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-label text-label-sm text-light-primary transition-colors duration-state-change hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                >
                  Clear all
                </button>
              ) : null}
            </div>

            <div className="mt-4 border-t border-light-outline-variant pt-4">
              <h3 className="font-title text-title-md text-light-on-surface">
                Category
              </h3>
              <div className="mt-3 flex max-h-72 flex-col gap-1 overflow-y-auto pr-1">
                <button
                  type="button"
                  aria-pressed={selectedCategory === "ALL"}
                  onClick={() => setSelectedCategory("ALL")}
                  className={`flex w-full items-center justify-between gap-2 rounded px-3 py-2 text-left font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 ${
                    selectedCategory === "ALL"
                      ? "bg-light-primary text-light-on-primary"
                      : "text-light-on-surface hover:bg-light-surface-container-low"
                  }`}
                >
                  <span>All categories</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] leading-none tabular-nums ${
                      selectedCategory === "ALL"
                        ? "bg-white/20 text-light-on-primary"
                        : "bg-light-surface-container text-light-on-surface-variant"
                    }`}
                  >
                    {listings.length}
                  </span>
                </button>

                {categoryOptions.map((category) => {
                  const isSelected = selectedCategory === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded px-3 py-2 text-left font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 ${
                        isSelected
                          ? "bg-light-primary text-light-on-primary"
                          : "text-light-on-surface hover:bg-light-surface-container-low"
                      }`}
                    >
                      <span className="truncate">{category.name}</span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] leading-none tabular-nums ${
                          isSelected
                            ? "bg-white/20 text-light-on-primary"
                            : "bg-light-surface-container text-light-on-surface-variant"
                        }`}
                      >
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 border-t border-light-outline-variant pt-4">
              <h3 className="font-title text-title-md text-light-on-surface">
                Price range
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor="min-price"
                    className="font-label text-label-sm text-light-on-surface-variant"
                  >
                    Min (৳)
                  </label>
                  <input
                    id="min-price"
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={minPrice}
                    onChange={(event) => setMinPrice(event.target.value)}
                    placeholder="0"
                    className="mt-1 w-full rounded border border-light-outline-variant bg-light-background px-2.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="max-price"
                    className="font-label text-label-sm text-light-on-surface-variant"
                  >
                    Max (৳)
                  </label>
                  <input
                    id="max-price"
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                    placeholder="Any"
                    className="mt-1 w-full rounded border border-light-outline-variant bg-light-background px-2.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>
              </div>

              {priceRangeInvalid ? (
                <p
                  role="alert"
                  className="mt-2 font-body text-label-sm text-error"
                >
                  Minimum price cannot be greater than maximum.
                </p>
              ) : null}

              <div className="mt-3 flex flex-wrap gap-2">
                {PRICE_PRESETS.map((preset) => {
                  const isActive =
                    minPrice.trim() === preset.min &&
                    maxPrice.trim() === preset.max;

                  return (
                    <button
                      key={preset.label}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        if (isActive) {
                          setMinPrice("");
                          setMaxPrice("");
                        } else {
                          setMinPrice(preset.min);
                          setMaxPrice(preset.max);
                        }
                      }}
                      className={`rounded-full border px-2.5 py-1 font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 ${
                        isActive
                          ? "border-light-primary bg-light-primary text-light-on-primary"
                          : "border-light-outline-variant bg-light-background text-light-on-surface-variant hover:border-light-primary hover:text-light-primary"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        <section aria-label="Listings" className="flex flex-col gap-4 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Showing{" "}
              <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                {visibleListings.length}
              </span>{" "}
              of{" "}
              <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                {listings.length}
              </span>{" "}
              {listings.length === 1 ? "listing" : "listings"}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-md text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
              >
                <MdRestartAlt className="text-[16px]" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            ) : null}
          </div>

          {visibleListings.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-light-outline-variant bg-light-surface px-5 py-16 text-center">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full bg-light-surface-container text-light-on-surface-variant"
                aria-hidden="true"
              >
                {listings.length === 0 ? (
                  <MdInventory2 className="text-[28px]" />
                ) : (
                  <MdSearchOff className="text-[28px]" />
                )}
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                {listings.length === 0
                  ? "No active listings yet"
                  : "No listings match your filters"}
              </h2>
              <p className="max-w-md font-body text-body-md text-light-on-surface-variant">
                {listings.length === 0
                  ? "Check back later to discover new items from sellers in your community."
                  : "Try a different search term or adjust your category and price filters."}
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-1 inline-flex items-center gap-1.5 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                >
                  <MdRestartAlt className="text-[18px]" aria-hidden="true" />
                  <span>Clear all filters</span>
                </button>
              ) : null}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visibleListings.map((listing) => (
                <ListingCard
                  key={listing._id || `${listing.title}-${listing.price}`}
                  listing={listing}
                  categoryName={
                    categoryNameMap.get(listing.category) ??
                    listing.category ??
                    "Uncategorized"
                  }
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
