import type { Metadata } from "next";
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import SellerOrderDetailManager from "@/components/dashboard/SellerOrderDetailManager";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { Order } from "@/lib/order";
import { formatOrderId } from "@/lib/order-display";
import { fetchOrderById, getOrderSellerId } from "@/lib/order-server";

export const metadata: Metadata = {
  title: "Order Details",
};

type SellerOrderDetailsPageProps = {
  params: Promise<{ order: string }>;
};

export default async function SellerOrderDetailsPage({
  params,
}: SellerOrderDetailsPageProps) {
  const { order: orderParam } = await params;
  const orderId = decodeURIComponent(orderParam);
  const user = await requireDashboardRole("seller");

  let order: Order | null = null;
  let loadError: string | null = null;

  try {
    const fetchedOrder = await fetchOrderById(orderId);

    if (getOrderSellerId(fetchedOrder) !== user.id) {
      loadError = "You can only view orders for your own storefront.";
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
          eyebrow="Seller Studio"
          title="Order details"
          description="Review the order, buyer information, and fulfillment details."
          action={
            <Link
              href="/seller/dashboard/order-list"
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
        eyebrow="Seller Studio"
        title={`Order ${formatOrderId(order._id)}`}
        description="Review the order, buyer information, and update its fulfillment status."
        action={
          <Link
            href="/seller/dashboard/order-list"
            className="inline-flex w-fit items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
          >
            <MdArrowBack className="text-[18px]" aria-hidden="true" />
            <span>Back to orders</span>
          </Link>
        }
      />

      <SellerOrderDetailManager initialOrder={order} />
    </div>
  );
}
