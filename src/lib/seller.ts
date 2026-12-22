export type SellerApprovalStatus = "pending" | "approved" | "rejected";

export type SellerRecord = {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: string;
  isApprovedseller: SellerApprovalStatus;
  termsAccepted?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export function getServerUri() {
  const uri = process.env.SERVER_URI;

  if (!uri) {
    throw new Error("SERVER_URI is not configured.");
  }

  return uri.replace(/\/+$/, "");
}
