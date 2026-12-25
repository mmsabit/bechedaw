import type { Metadata } from "next";
import SellerOrderListManager from "@/components/dashboard/SellerOrderListManager";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order } from "@/lib/order";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "Order List",
};

async function getSellerOrders(sellerId: string): Promise<Order[]> {
  const response = await serverApiFetch(
    `${getServerUri()}/order/seller/${encodeURIComponent(sellerId)}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(`Unable to load orders (${response.status}).`);
  }

  const data = (await response.json()) as unknown;

  if (Array.isArray(data)) {
    return data as Order[];
  }

  if (
    data &&
    typeof data === "object" &&
    Array.isArray((data as { orders?: unknown }).orders)
  ) {
    return (data as { orders: Order[] }).orders;
  }

  throw new Error("Unexpected order response from server.");
}

export default async function SellerOrderListPage() {
  const user = await requireDashboardRole("seller");

  let orders: Order[] = [];
  let loadError: string | null = null;

  try {
    orders = await getSellerOrders(user.id);
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load orders. Please try again.";
  }

  if (loadError) {
    return (
      <div className="flex flex-col gap-7">
        <DashboardPageHeader
          eyebrow="Seller Studio"
          title="Order list"
          description="See every order placed with your storefront and update its fulfillment status."
        />
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h2 className="font-headline text-title-lg">
            Unable to load orders
          </h2>
          <p className="font-body text-body-md">{loadError}</p>
        </div>
      </div>
    );
  }

  return <SellerOrderListManager initialOrders={orders} />;
}
