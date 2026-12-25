import type { Metadata } from "next";
import AdminOrderMonitoringManager from "@/components/dashboard/AdminOrderMonitoringManager";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order } from "@/lib/order";
import { getOrderErrorMessage, normalizeOrder } from "@/lib/order-server";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "Order Monitoring",
};

async function getAllOrders(): Promise<Order[]> {
  const response = await serverApiFetch(`${getServerUri()}/order`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      await getOrderErrorMessage(
        response,
        `Unable to load orders (${response.status}).`,
      ),
    );
  }

  const data = (await response.json()) as unknown;
  let rawOrders: unknown[] | null = null;

  if (Array.isArray(data)) {
    rawOrders = data;
  } else if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;

    if (Array.isArray(record.orders)) {
      rawOrders = record.orders;
    } else if (Array.isArray(record.data)) {
      rawOrders = record.data;
    }
  }

  if (!rawOrders) {
    throw new Error("Unexpected order response from server.");
  }

  return rawOrders
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) && typeof item === "object",
    )
    .map((record, index) =>
      normalizeOrder(record, String(record._id ?? index)),
    );
}

export default async function AdminOrderMonitoringPage() {
  await requireDashboardRole("admin");

  let orders: Order[] = [];
  let loadError: string | null = null;

  try {
    orders = await getAllOrders();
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
          eyebrow="Admin Console"
          title="Order monitoring"
          description="Track order volume, deliveries in progress, and delayed shipments across the marketplace."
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

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Order monitoring"
        description="Track order volume, deliveries in progress, and delayed shipments across the marketplace."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
            <span
              className="h-2 w-2 rounded-full bg-light-primary"
              aria-hidden="true"
            />
            <span>Live overview</span>
          </span>
        }
      />

      <AdminOrderMonitoringManager initialOrders={orders} />
    </div>
  );
}
