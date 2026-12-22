"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  MdAdd,
  MdAddCircleOutline,
  MdArrowForward,
  MdClose,
  MdCloudUpload,
  MdInventory2,
  MdPendingActions,
  MdSync,
} from "react-icons/md";
import { toast } from "react-toastify";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import type { CategoryRecord } from "@/lib/category";
import {
  DEFAULT_LISTING_STATUS,
  LISTING_STATUS_STYLES,
  PRODUCT_CONDITIONS,
  formatPrice,
  type ProductCondition,
  type ProductListing,
  type ProductSeller,
} from "@/lib/listing";
import { createListing } from "@/app/(dashboard)/seller/dashboard/listing/actions";

type ListingManagerProps = {
  initialListings: ProductListing[];
  categories: CategoryRecord[];
  seller: ProductSeller;
};

type ListingFormState = {
  title: string;
  description: string;
  category: string;
  price: string;
  condition: ProductCondition;
  images: string;
  location: string;
  stock: string;
};

const emptyForm: ListingFormState = {
  title: "",
  description: "",
  category: "",
  price: "",
  condition: "Brand New",
  images: "",
  location: "",
  stock: "1",
};

const inputClass =
  "w-full rounded border border-light-outline-variant bg-light-background px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "font-label text-label-lg text-light-on-surface";

export default function ListingManager({
  initialListings,
  categories,
  seller,
}: ListingManagerProps) {
  const [addedListings, setAddedListings] = useState<ProductListing[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ListingFormState>(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSubmitting && !isUploading) {
        setIsModalOpen(false);
        setFormError(null);
        setUploadError(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, isSubmitting, isUploading]);

  const seenIds = new Set<string>();
  const listings = [...addedListings, ...initialListings].filter((listing) => {
    const key = listing._id || listing.title;
    if (seenIds.has(key)) {
      return false;
    }
    seenIds.add(key);
    return true;
  });

  const categoryNames = new Map(
    categories.map((category) => [category._id, category.category_name]),
  );

  const activeCount = listings.filter(
    (listing) => listing.status === "ACTIVE",
  ).length;
  const pendingCount = listings.filter(
    (listing) => listing.status === "PENDING",
  ).length;

  const stats = [
    {
      label: "Total listings",
      value: listings.length,
      detail: "Items in your storefront",
      icon: MdInventory2,
      iconClass: "bg-light-primary-container text-light-primary",
    },
    {
      label: "Active listings",
      value: activeCount,
      detail: "Visible to buyers",
      icon: MdAddCircleOutline,
      iconClass:
        "bg-light-secondary-container text-light-on-secondary-container",
    },
    {
      label: "Pending review",
      value: pendingCount,
      detail: "Awaiting admin approval",
      icon: MdPendingActions,
      iconClass: "bg-accent-container text-on-accent-container",
    },
  ];

  function openModal() {
    setForm(emptyForm);
    setFormError(null);
    setUploadError(null);
    setIsModalOpen(true);
  }

  function closeModal() {
    if (isSubmitting) {
      return;
    }

    setIsModalOpen(false);
    setFormError(null);
    setUploadError(null);
  }

  function updateField<K extends keyof ListingFormState>(
    key: K,
    value: ListingFormState[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const image = event.target.files?.[0];

    if (!image) {
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    try {
      const uploadForm = new FormData();
      uploadForm.append("image", image);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: uploadForm,
      });
      const result = (await response.json()) as {
        displayUrl?: string;
        error?: string;
      };

      if (!response.ok || !result.displayUrl) {
        throw new Error(result.error || "Unable to upload image.");
      }

      updateField("images", result.displayUrl);
      toast.success("Image uploaded successfully.");
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Unable to upload image.",
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setFormError(null);

    const formData = new FormData(event.currentTarget);
    const result = await createListing(formData);

    if (!result.ok) {
      setFormError(result.message);
      toast.error(result.message || "Unable to create listing.");
      setIsSubmitting(false);
      return;
    }

    setAddedListings((current) => [
      result.listing,
      ...current.filter((listing) => listing._id !== result.listing._id),
    ]);
    setIsSubmitting(false);
    setIsModalOpen(false);
    setForm(emptyForm);
    toast.success("Listing submitted for review.");
  }

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Seller Studio"
        title="Listing"
        description="Manage the products in your storefront and monitor their performance."
        action={
          <button
            type="button"
            onClick={openModal}
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdAdd className="text-[18px]" aria-hidden="true" />
            <span>Add listing</span>
          </button>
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

        {listings.length === 0 ? (
          <p className="px-5 py-10 text-center font-body text-body-md text-light-on-surface-variant">
            No listings yet. Click &ldquo;Add listing&rdquo; to create your first
            one.
          </p>
        ) : (
          <ul className="divide-y divide-light-outline-variant">
            {listings.map((listing) => (
              <li
                key={listing._id || listing.title}
                className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  {listing.images ? (
                    <Image
                      src={listing.images}
                      alt={listing.title}
                      width={56}
                      height={56}
                      unoptimized
                      className="h-14 w-14 shrink-0 rounded object-cover"
                    />
                  ) : (
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-light-surface-container font-label text-label-sm text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      No image
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-title text-title-md text-light-on-surface">
                      {listing.title}
                    </p>
                    <p className="font-body text-label-md text-light-on-surface-variant">
                      {categoryNames.get(listing.category) ?? listing.category} ·{" "}
                      {listing.condition} · Stock {listing.stock}
                      {listing.location ? ` · ${listing.location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`rounded-full px-2.5 py-1 font-label text-label-sm ${LISTING_STATUS_STYLES[listing.status] ?? LISTING_STATUS_STYLES.PENDING}`}
                  >
                    {listing.status}
                  </span>
                  <span className="w-24 text-right font-title text-title-md text-light-on-surface tabular-nums">
                    {formatPrice(listing.price)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {isModalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-listing-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-light-outline-variant bg-light-surface shadow-xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
              <div>
                <h2
                  id="add-listing-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Add listing
                </h2>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  New listings are submitted as PENDING for admin review.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={isSubmitting}
                aria-label="Close add listing dialog"
                className="flex h-9 w-9 items-center justify-center rounded border border-light-outline-variant text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <MdClose className="text-[20px]" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
              <input
                type="hidden"
                name="seller"
                value={JSON.stringify(seller)}
              />
              <input type="hidden" name="status" value={DEFAULT_LISTING_STATUS} />

              <div className="flex flex-col gap-1.5">
                <label htmlFor="listing-title" className={labelClass}>
                  Title
                </label>
                <input
                  id="listing-title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  placeholder="e.g. iPhone 13 (128GB)"
                  required
                  autoFocus
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="listing-description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="listing-description"
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Describe the item, its condition, and any included accessories."
                  required
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="listing-category" className={labelClass}>
                    Category
                  </label>
                  <select
                    id="listing-category"
                    name="category"
                    value={form.category}
                    onChange={(event) =>
                      updateField("category", event.target.value)
                    }
                    required
                    disabled={isSubmitting}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.category_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="listing-condition" className={labelClass}>
                    Condition
                  </label>
                  <select
                    id="listing-condition"
                    name="condition"
                    value={form.condition}
                    onChange={(event) =>
                      updateField(
                        "condition",
                        event.target.value as ProductCondition,
                      )
                    }
                    required
                    disabled={isSubmitting}
                    className={inputClass}
                  >
                    {PRODUCT_CONDITIONS.map((condition) => (
                      <option key={condition} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="listing-price" className={labelClass}>
                    Price (৳)
                  </label>
                  <input
                    id="listing-price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(event) => updateField("price", event.target.value)}
                    placeholder="0.00"
                    required
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="listing-stock" className={labelClass}>
                    Stock
                  </label>
                  <input
                    id="listing-stock"
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={(event) => updateField("stock", event.target.value)}
                    required
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="listing-location" className={labelClass}>
                  Location
                </label>
                <input
                  id="listing-location"
                  name="location"
                  type="text"
                  value={form.location}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  placeholder="e.g. Dhanmondi, Dhaka"
                  required
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="listing-images" className={labelClass}>
                  Image URL
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="listing-images"
                    name="images"
                    type="text"
                    value={form.images}
                    onChange={(event) =>
                      updateField("images", event.target.value)
                    }
                    placeholder="https://..."
                    required
                    disabled={isSubmitting || isUploading}
                    className={inputClass}
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-within:ring-2 focus-within:ring-light-primary/40">
                    <MdCloudUpload className="text-[18px]" aria-hidden="true" />
                    <span>{isUploading ? "Uploading..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImageUpload}
                      disabled={isSubmitting || isUploading}
                      className="sr-only"
                    />
                  </label>
                </div>
                {uploadError ? (
                  <p
                    role="alert"
                    className="font-body text-label-md text-error"
                  >
                    {uploadError}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-light-outline-variant bg-light-background px-3.5 py-2.5 font-body text-label-md text-light-on-surface-variant">
                <span>
                  Seller:{" "}
                  <span className="font-title text-light-on-surface">
                    {seller.name}
                  </span>{" "}
                  ({seller.email})
                </span>
                <span className="rounded-full bg-accent-container px-2.5 py-1 font-label text-label-sm text-on-accent-container">
                  Status: {DEFAULT_LISTING_STATUS}
                </span>
              </div>

              {formError ? (
                <p
                  role="alert"
                  className="rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-label-md text-error"
                >
                  {formError}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isUploading}
                  className="inline-flex items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <MdSync
                      className="animate-spin text-[18px]"
                      aria-hidden="true"
                    />
                  ) : (
                    <MdAdd className="text-[18px]" aria-hidden="true" />
                  )}
                  <span>{isSubmitting ? "Submitting..." : "Add listing"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
