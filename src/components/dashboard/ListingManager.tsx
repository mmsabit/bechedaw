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
  MdDeleteOutline,
  MdEdit,
  MdInventory2,
  MdPendingActions,
  MdSync,
  MdVisibility,
  MdWarningAmber,
} from "react-icons/md";
import { toast } from "react-toastify";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { clientAuthHeaders } from "@/lib/client-token";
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
import {
  createListing,
  deleteListing,
  updateListing,
} from "@/app/(dashboard)/seller/dashboard/listing/actions";

type ListingManagerProps = {
  initialListings: ProductListing[];
  categories: CategoryRecord[];
  seller: ProductSeller;
  isSellerApproved: boolean;
  initialEditId?: string;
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
  isSellerApproved,
  initialEditId,
}: ListingManagerProps) {
  const [listings, setListings] = useState<ProductListing[]>(() => {
    const seenIds = new Set<string>();
    return initialListings.filter((listing) => {
      const key = listing._id || listing.title;
      if (seenIds.has(key)) {
        return false;
      }
      seenIds.add(key);
      return true;
    });
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ListingFormState>(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const initialEditingListing = initialEditId
    ? initialListings.find((listing) => listing._id === initialEditId) ?? null
    : null;
  const [editingListing, setEditingListing] =
    useState<ProductListing | null>(initialEditingListing);
  const [editForm, setEditForm] = useState<ListingFormState>(() =>
    initialEditingListing
      ? {
          title: initialEditingListing.title ?? "",
          description: initialEditingListing.description ?? "",
          category: initialEditingListing.category ?? "",
          price:
            initialEditingListing.price != null
              ? String(initialEditingListing.price)
              : "",
          condition: initialEditingListing.condition ?? "Used",
          images: initialEditingListing.images ?? "",
          location: initialEditingListing.location ?? "",
          stock:
            initialEditingListing.stock != null
              ? String(initialEditingListing.stock)
              : "0",
        }
      : emptyForm,
  );
  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditUploading, setIsEditUploading] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);
  const [editUploadError, setEditUploadError] = useState<string | null>(null);

  const [listingToDelete, setListingToDelete] = useState<ProductListing | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isBusy =
    isSubmitting || isUploading || isUpdating || isEditUploading || isDeleting;

  useEffect(() => {
    if (
      !isModalOpen &&
      !editingListing &&
      !listingToDelete
    ) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || isBusy) {
        return;
      }

      if (isModalOpen) {
        closeModal();
      }
      if (editingListing) {
        closeEditModal();
      }
      if (listingToDelete) {
        closeDeleteModal();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalOpen, editingListing, listingToDelete, isBusy]);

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
    if (!isSellerApproved) {
      toast.error("Your seller account must be approved before adding listings.");
      return;
    }

    setForm(emptyForm);
    setFormError(null);
    setUploadError(null);
    setIsModalOpen(true);
  }

  function closeModal() {
    if (isSubmitting || isUploading) {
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

  function openEditModal(listing: ProductListing) {
    setEditingListing(listing);
    setEditForm({
      title: listing.title ?? "",
      description: listing.description ?? "",
      category: listing.category ?? "",
      price: listing.price != null ? String(listing.price) : "",
      condition: listing.condition ?? "Used",
      images: listing.images ?? "",
      location: listing.location ?? "",
      stock: listing.stock != null ? String(listing.stock) : "0",
    });
    setEditError(null);
    setEditUploadError(null);
  }

  function closeEditModal() {
    if (isUpdating || isEditUploading) {
      return;
    }

    setEditingListing(null);
    setEditForm(emptyForm);
    setEditError(null);
    setEditUploadError(null);
  }

  function updateEditField<K extends keyof ListingFormState>(
    key: K,
    value: ListingFormState[K],
  ) {
    setEditForm((current) => ({ ...current, [key]: value }));
  }

  function openDeleteModal(listing: ProductListing) {
    setListingToDelete(listing);
    setDeleteError(null);
  }

  function closeDeleteModal() {
    if (isDeleting) {
      return;
    }

    setListingToDelete(null);
    setDeleteError(null);
  }

  async function uploadImage(image: File) {
    const uploadForm = new FormData();
    uploadForm.append("image", image);

    const headers = await clientAuthHeaders();
    const response = await fetch("/api/upload", {
      method: "POST",
      body: uploadForm,
      headers,
    });
    const result = (await response.json()) as {
      displayUrl?: string;
      error?: string;
    };

    if (!response.ok || !result.displayUrl) {
      throw new Error(result.error || "Unable to upload image.");
    }

    return result.displayUrl;
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const image = event.target.files?.[0];

    if (!image) {
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    try {
      const displayUrl = await uploadImage(image);
      updateField("images", displayUrl);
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

  async function handleEditImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const image = event.target.files?.[0];

    if (!image) {
      return;
    }

    setEditUploadError(null);
    setIsEditUploading(true);

    try {
      const displayUrl = await uploadImage(image);
      updateEditField("images", displayUrl);
      toast.success("Image uploaded successfully.");
    } catch (error) {
      setEditUploadError(
        error instanceof Error ? error.message : "Unable to upload image.",
      );
    } finally {
      setIsEditUploading(false);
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

    setListings((current) => [
      result.listing,
      ...current.filter((listing) => listing._id !== result.listing._id),
    ]);
    setIsSubmitting(false);
    setIsModalOpen(false);
    setForm(emptyForm);
    toast.success("Listing submitted for review.");
  }

  async function handleEditSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingListing) {
      return;
    }

    setIsUpdating(true);
    setEditError(null);

    const result = await updateListing(editingListing._id, {
      title: editForm.title,
      description: editForm.description,
      category: editForm.category,
      price: Number(editForm.price),
      condition: editForm.condition,
      images: editForm.images,
      location: editForm.location,
      stock: Number(editForm.stock),
    });

    if (!result.ok) {
      setEditError(result.message);
      toast.error(result.message || "Unable to update listing.");
      setIsUpdating(false);
      return;
    }

    setListings((current) =>
      current.map((listing) =>
        listing._id === editingListing._id
          ? {
              ...listing,
              ...result.listing,
              _id: result.listing._id || listing._id,
            }
          : listing,
      ),
    );
    setIsUpdating(false);
    setEditingListing(null);
    setEditForm(emptyForm);
    toast.success("Listing updated successfully.");
  }

  async function handleDelete() {
    if (!listingToDelete) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);

    const result = await deleteListing(listingToDelete._id);

    if (!result.ok) {
      setDeleteError(result.message);
      toast.error(result.message || "Unable to delete listing.");
      setIsDeleting(false);
      return;
    }

    setListings((current) =>
      current.filter((listing) => listing._id !== listingToDelete._id),
    );
    setIsDeleting(false);
    setListingToDelete(null);
    toast.success("Listing deleted successfully.");
  }

  function renderListingFields(
    prefix: string,
    values: ListingFormState,
    onChange: <K extends keyof ListingFormState>(
      key: K,
      value: ListingFormState[K],
    ) => void,
    disabled: boolean,
    uploading: boolean,
    onUpload: (event: ChangeEvent<HTMLInputElement>) => void,
    uploadErrorMessage: string | null,
  ) {
    const categoryIsKnown =
      !values.category ||
      categories.some((category) => category._id === values.category);

    return (
      <>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${prefix}-title`} className={labelClass}>
            Title
          </label>
          <input
            id={`${prefix}-title`}
            name="title"
            type="text"
            value={values.title}
            onChange={(event) => onChange("title", event.target.value)}
            placeholder="e.g. iPhone 13 (128GB)"
            required
            autoFocus={prefix === "add"}
            disabled={disabled}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${prefix}-description`} className={labelClass}>
            Description
          </label>
          <textarea
            id={`${prefix}-description`}
            name="description"
            rows={3}
            value={values.description}
            onChange={(event) => onChange("description", event.target.value)}
            placeholder="Describe the item, its condition, and any included accessories."
            required
            disabled={disabled}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${prefix}-category`} className={labelClass}>
              Category
            </label>
            <select
              id={`${prefix}-category`}
              name="category"
              value={values.category}
              onChange={(event) => onChange("category", event.target.value)}
              required
              disabled={disabled}
              className={inputClass}
            >
              <option value="" disabled>
                Select a category
              </option>
              {!categoryIsKnown ? (
                <option value={values.category}>{values.category}</option>
              ) : null}
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${prefix}-condition`} className={labelClass}>
              Condition
            </label>
            <select
              id={`${prefix}-condition`}
              name="condition"
              value={values.condition}
              onChange={(event) =>
                onChange(
                  "condition",
                  event.target.value as ProductCondition,
                )
              }
              required
              disabled={disabled}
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
            <label htmlFor={`${prefix}-price`} className={labelClass}>
              Price (৳)
            </label>
            <input
              id={`${prefix}-price`}
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={values.price}
              onChange={(event) => onChange("price", event.target.value)}
              placeholder="0.00"
              required
              disabled={disabled}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${prefix}-stock`} className={labelClass}>
              Stock
            </label>
            <input
              id={`${prefix}-stock`}
              name="stock"
              type="number"
              min="0"
              step="1"
              value={values.stock}
              onChange={(event) => onChange("stock", event.target.value)}
              required
              disabled={disabled}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${prefix}-location`} className={labelClass}>
            Location
          </label>
          <input
            id={`${prefix}-location`}
            name="location"
            type="text"
            value={values.location}
            onChange={(event) => onChange("location", event.target.value)}
            placeholder="e.g. Dhanmondi, Dhaka"
            required
            disabled={disabled}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${prefix}-images`} className={labelClass}>
            Image URL
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id={`${prefix}-images`}
              name="images"
              type="text"
              value={values.images}
              onChange={(event) => onChange("images", event.target.value)}
              placeholder="https://..."
              required
              disabled={disabled || uploading}
              className={inputClass}
            />
            <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-within:ring-2 focus-within:ring-light-primary/40">
              <MdCloudUpload className="text-[18px]" aria-hidden="true" />
              <span>{uploading ? "Uploading..." : "Upload"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={onUpload}
                disabled={disabled || uploading}
                className="sr-only"
              />
            </label>
          </div>
          {uploadErrorMessage ? (
            <p role="alert" className="font-body text-label-md text-error">
              {uploadErrorMessage}
            </p>
          ) : null}
        </div>
      </>
    );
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
            disabled={!isSellerApproved}
            className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-light-primary"
            title={
              isSellerApproved
                ? "Add a new listing"
                : "Your seller account is awaiting approval"
            }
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
                className="flex flex-col gap-4 px-5 py-4 xl:flex-row xl:items-center"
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
                      {categoryNames.get(listing.category) ?? listing.category}{" "}
                      · {listing.condition} · Stock {listing.stock}
                      {listing.location ? ` · ${listing.location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 xl:justify-end">
                  <span
                    className={`rounded-full px-2.5 py-1 font-label text-label-sm ${LISTING_STATUS_STYLES[listing.status] ?? LISTING_STATUS_STYLES.PENDING}`}
                  >
                    {listing.status}
                  </span>
                  <span className="w-24 text-right font-title text-title-md text-light-on-surface tabular-nums">
                    {formatPrice(listing.price)}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/listing/${encodeURIComponent(listing._id)}`}
                      aria-label={`View details for ${listing.title}`}
                      className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                    >
                      <MdVisibility className="text-[16px]" aria-hidden="true" />
                      <span>View details</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEditModal(listing)}
                      aria-label={`Edit ${listing.title}`}
                      className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                    >
                      <MdEdit className="text-[16px]" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDeleteModal(listing)}
                      aria-label={`Delete ${listing.title}`}
                      className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30"
                    >
                      <MdDeleteOutline
                        className="text-[16px]"
                        aria-hidden="true"
                      />
                      <span>Delete</span>
                    </button>
                  </div>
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
                disabled={isSubmitting || isUploading}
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

              {renderListingFields(
                "add",
                form,
                updateField,
                isSubmitting,
                isUploading,
                handleImageUpload,
                uploadError,
              )}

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
                  disabled={isSubmitting || isUploading}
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

      {editingListing ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEditModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-listing-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-light-outline-variant bg-light-surface shadow-xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
              <div>
                <h2
                  id="edit-listing-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Edit listing
                </h2>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Update the details for{" "}
                  <span className="font-title text-light-on-surface">
                    {editingListing.title}
                  </span>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                disabled={isUpdating || isEditUploading}
                aria-label="Close edit listing dialog"
                className="flex h-9 w-9 items-center justify-center rounded border border-light-outline-variant text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <MdClose className="text-[20px]" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handleEditSubmit}
              className="flex flex-col gap-4 p-5"
            >
              {renderListingFields(
                "edit",
                editForm,
                updateEditField,
                isUpdating,
                isEditUploading,
                handleEditImageUpload,
                editUploadError,
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-light-outline-variant bg-light-background px-3.5 py-2.5 font-body text-label-md text-light-on-surface-variant">
                <span>
                  Seller:{" "}
                  <span className="font-title text-light-on-surface">
                    {seller.name}
                  </span>{" "}
                  ({seller.email})
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 font-label text-label-sm ${LISTING_STATUS_STYLES[editingListing.status] ?? LISTING_STATUS_STYLES.PENDING}`}
                >
                  Status: {editingListing.status}
                </span>
              </div>

              {editError ? (
                <p
                  role="alert"
                  className="rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-label-md text-error"
                >
                  {editError}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isUpdating || isEditUploading}
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating || isEditUploading}
                  className="inline-flex items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUpdating ? (
                    <MdSync
                      className="animate-spin text-[18px]"
                      aria-hidden="true"
                    />
                  ) : (
                    <MdEdit className="text-[18px]" aria-hidden="true" />
                  )}
                  <span>{isUpdating ? "Saving..." : "Save changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {listingToDelete ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteModal();
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-listing-title"
            aria-describedby="delete-listing-description"
            className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface shadow-xl"
          >
            <div className="flex items-start gap-3 p-5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-error/10 text-error"
                aria-hidden="true"
              >
                <MdWarningAmber className="text-[22px]" />
              </span>
              <div className="min-w-0">
                <h2
                  id="delete-listing-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Delete listing
                </h2>
                <p
                  id="delete-listing-description"
                  className="mt-1 font-body text-body-md text-light-on-surface-variant"
                >
                  Are you sure you want to delete{" "}
                  <span className="font-title text-light-on-surface">
                    {listingToDelete.title}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>

            {deleteError ? (
              <p
                role="alert"
                className="mx-5 mb-4 rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-label-md text-error"
              >
                {deleteError}
              </p>
            ) : null}

            <div className="flex items-center justify-end gap-2.5 border-t border-light-outline-variant px-5 py-4">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 rounded bg-error px-4 py-2.5 font-label text-label-lg text-on-error transition-colors duration-state-change hover:bg-error/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
                  <MdSync
                    className="animate-spin text-[18px]"
                    aria-hidden="true"
                  />
                ) : (
                  <MdDeleteOutline
                    className="text-[18px]"
                    aria-hidden="true"
                  />
                )}
                <span>{isDeleting ? "Deleting..." : "Delete listing"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
