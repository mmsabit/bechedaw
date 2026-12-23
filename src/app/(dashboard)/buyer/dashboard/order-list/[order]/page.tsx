import type { Metadata } from "next";
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import BuyerOrderCancelButton from "@/components/dashboard/BuyerOrderCancelButton";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import OrderDetailSections from "@/components/dashboard/OrderDetailSections";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order } from "@/lib/order";
import { formatOrderId } from "@/lib/order-display";
import { fetchOrderById, getOrderCustomerId } from "@/lib/order-server";

export const metadata: Metadata = {
  title: "Order Details",
};

type BuyerOrderDetailsPageProps = {
  params: Promise<{ order: string }>;
};

export default async function BuyerOrderDetailsPage({
  params,
}: BuyerOrderDetailsPageProps) {
  const { order: orderParam } = await params;
  const orderId = decodeURIComponent(orderParam);
  const user = await requireDashboardRole("buyer");

  let order: Order | null = null;
  let loadError: string | null = null;

  try {
    const fetchedOrder = await fetchOrderById(orderId);

    if (getOrderCustomerId(fetchedOrder) !== user.id) {
      loadError = "You do not have permission to view this order.";
    } else {
      order = fetchedOrder;
    }
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load order details. Please try again.";
  }

  if (!order) {
    return (
      <div className="flex flex-col gap-7">
        <DashboardPageHeader
          eyebrow="Buyer Hub"
          title="Order details"
          description="Review the items, payment summary, and delivery information for this purchase."
          action={
            <Link
              href="/buyer/dashboard/order-list"
              className="inline-flex w-fit items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            >
              <MdArrowBack className="text-[18px]" aria-hidden="true" />
              <span>Back to orders</span>
            </Link>
          }
        />
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h2 className="font-headline text-title-lg">
            Unable to load order
          </h2>
          <p className="font-body text-body-md">
            {loadError || "Order not found."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Buyer Hub"
        title={`Order ${formatOrderId(order._id)}`}
        description="Review the items, payment summary, and delivery information for this purchase."
        action={
          <Link
            href="/buyer/dashboard/order-list"
            className="inline-flex w-fit items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdArrowBack className="text-[18px]" aria-hidden="true" />
            <span>Back to orders</span>
          </Link>
        }
      />

      <OrderDetailSections
        order={order}
        viewer="buyer"
        actions={
          order.order_status === "PENDING" ? (
            <div className="flex flex-col gap-3">
              <p className="font-body text-body-md text-light-on-surface-variant">
                This order is waiting for seller approval. You can cancel it
                now before it is approved.
              </p>
              <BuyerOrderCancelButton orderId={String(order._id)} />
            </div>
          ) : undefined
        }
      />
    </div>
  );
}
