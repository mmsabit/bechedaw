export type ObjectId = string;

export type ProductCondition = "Brand New" | "Used" | "Refurbished";

export type ListingStatus =
  | "ACTIVE"
  | "SOLD"
  | "PENDING"
  | "REJECTED"
  | "EXPIRED";

export interface ProductSeller {
  id: string;
  name: string;
  avatar?: string;
  email: string;
}

export interface ProductListing {
  _id: ObjectId;
  title: string;
  description: string;
  category: string;
  price: number;
  condition: ProductCondition;
  images: string;
  seller: ProductSeller;
  location: string;
  status: ListingStatus;
  stock: number;
}

export type CreateListingInput = Omit<ProductListing, "_id">;

export const PRODUCT_CONDITIONS: ProductCondition[] = [
  "Brand New",
  "Used",
  "Refurbished",
];

export const DEFAULT_LISTING_STATUS: ListingStatus = "PENDING";

export const LISTING_STATUS_STYLES: Record<ListingStatus, string> = {
  ACTIVE: "bg-light-primary-container text-light-on-primary-container",
  PENDING: "bg-accent-container text-on-accent-container",
  SOLD: "bg-light-secondary-container text-light-on-secondary-container",
  REJECTED: "bg-error/10 text-error",
  EXPIRED: "bg-light-surface-container text-light-on-surface-variant",
};

export function formatPrice(price: number) {
  return `৳${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(price)}`;
}
