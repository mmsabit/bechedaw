import { ORDER_STATUS_CONFIG } from "@/lib/order-display";
import type { OrderStatus } from "@/lib/order";

type OrderStatusBadgeProps = {
  status: OrderStatus;
};

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const meta = ORDER_STATUS_CONFIG[status] ?? ORDER_STATUS_CONFIG.PENDING;
  const Icon = meta.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-label text-label-sm ${meta.className}`}
    >
      <Icon className="text-[14px]" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
