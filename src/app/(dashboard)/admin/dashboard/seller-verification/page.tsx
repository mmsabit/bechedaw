import type { Metadata } from "next";
import SellerVerificationManager from "@/components/dashboard/SellerVerificationManager";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import { getServerUri, type SellerRecord } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "Seller Verification",
};

async function getSellers(): Promise<SellerRecord[]> {
  const response = await serverApiFetch(`${getServerUri()}/seller`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to load sellers (${response.status}).`);
  }

  const data = (await response.json()) as unknown;

  if (!Array.isArray(data)) {
    throw new Error("Unexpected seller response from server.");
  }

  return data as SellerRecord[];
}

export default async function AdminSellerVerificationPage() {
  await requireDashboardRole("admin");

  let sellers: SellerRecord[] = [];
  let loadError: string | null = null;

  try {
    sellers = await getSellers();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load seller applications. Please try again.";
  }

  if (loadError) {
    return (
      <div className="flex flex-col gap-7">
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h1 className="font-headline text-title-lg">
            Unable to load seller applications
          </h1>
          <p className="font-body text-body-md">{loadError}</p>
        </div>
      </div>
    );
  }

  return <SellerVerificationManager initialSellers={sellers} />;
}
