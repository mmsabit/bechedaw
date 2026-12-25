import Link from "next/link";
import {
  MdArrowForward,
  MdCancel,
  MdCheckCircle,
  MdEmail,
  MdErrorOutline,
  MdHourglassEmpty,
  MdLocationOn,
  MdPhone,
  MdReceiptLong,
  MdSecurity,
} from "react-icons/md";
import {
  formatPaymentAmount,
  formatPaymentDate,
  type PaymentRecord,
  type PaymentStatus,
  type PaymentOutcome,
} from "@/lib/payment";
import { getServerUri } from "@/lib/seller";
import { clientAuthHeaders } from "@/lib/client-token";

type PaymentResultPageProps = {
  outcome: PaymentOutcome;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const outcomeConfig: Record<
  PaymentOutcome,
  {
    eyebrow: string;
    title: string;
    description: string;
    icon: typeof MdCheckCircle;
    iconClass: string;
    eyebrowClass: string;
  }
> = {
  success: {
    eyebrow: "Payment complete",
    title: "Payment successful",
    description:
      "Your card payment has been received securely. Your order is now waiting for seller confirmation.",
    icon: MdCheckCircle,
    iconClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    eyebrowClass: "text-emerald-700",
  },
  fail: {
    eyebrow: "Payment unsuccessful",
    title: "Payment failed",
    description:
      "We could not complete your card payment. Please return to your order and try again, or choose another payment method.",
    icon: MdErrorOutline,
    iconClass: "border-error/20 bg-error/10 text-error",
    eyebrowClass: "text-error",
  },
  cancel: {
    eyebrow: "Payment stopped",
    title: "Payment cancelled",
    description:
      "You cancelled the payment before it was completed. Your order is still waiting for payment.",
    icon: MdCancel,
    iconClass:
      "border-accent/30 bg-accent-container text-on-accent-container",
    eyebrowClass: "text-on-accent-container",
  },
};

const paymentStatusConfig: Record<
  PaymentStatus,
  {
    label: string;
    className: string;
    icon: typeof MdCheckCircle;
  }
> = {
  PAID: {
    label: "Paid",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: MdCheckCircle,
  },
  FAILED: {
    label: "Failed",
    className: "border-error/20 bg-error/10 text-error",
    icon: MdErrorOutline,
  },
  CANCELLED: {
    label: "Cancelled",
    className: "border-accent/30 bg-accent-container text-on-accent-container",
    icon: MdCancel,
  },
  PENDING: {
    label: "Pending",
    className:
      "border-light-outline-variant bg-light-secondary-container text-light-on-secondary-container",
    icon: MdHourglassEmpty,
  },
};

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const meta = paymentStatusConfig[status] ?? paymentStatusConfig.PENDING;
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

function getPaymentMethodLabel(method: PaymentRecord["method"]) {
  if (method === "CARD") {
    return "Card payment (SSLCommerz)";
  }

  if (method === "CASH_ON_DELIVERY") {
    return "Cash on delivery";
  }

  return method || "—";
}

export default async function PaymentResultPage({
  outcome,
  searchParams,
}: PaymentResultPageProps) {
  const params = await searchParams;
  const rawTransactionId = params.tran_id;
  const transactionId = (
    Array.isArray(rawTransactionId) ? rawTransactionId[0] : rawTransactionId
  )?.trim();

  let payment: PaymentRecord | null = null;
  let error: string | null = null;

  if (!transactionId) {
    error = "No transaction reference was provided in the payment response.";
  } else {
    try {
      const headers = await clientAuthHeaders();
      const response = await fetch(
        `${getServerUri()}/payment/transaction/${encodeURIComponent(transactionId)}`,
        { cache: "no-store", headers },
      );

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as
          | { message?: string }
          | null;
        error =
          errorBody?.message ??
          `Unable to verify payment (${response.status}).`;
      } else {
        payment = (await response.json()) as PaymentRecord;
      }
    } catch (requestError) {
      error =
        requestError instanceof Error
          ? requestError.message
          : "Unable to verify payment. Please try again.";
    }
  }

  const config = outcomeConfig[outcome];
  const HeaderIcon = payment ? config.icon : MdErrorOutline;
  const heading = payment ? config.title : "Payment status unavailable";
  const description = payment
    ? config.description
    : "We could not verify this payment response. Please check your order details or try again.";
  const iconClass = payment
    ? config.iconClass
    : "border-light-outline-variant bg-light-surface-container text-light-on-surface-variant";
  const eyebrow = payment ? config.eyebrow : "Payment update";
  const eyebrowClass = payment ? config.eyebrowClass : "text-light-outline";

  const orderId = payment?.orderId?.trim() || "";
  const orderDetailsHref = orderId
    ? `/buyer/dashboard/order-list/${encodeURIComponent(orderId)}`
    : null;

  const primaryHref =
    orderDetailsHref ??
    (outcome === "success" ? "/buyer/dashboard/order-list" : "/listing");
  const primaryLabel = orderDetailsHref
    ? "View order details"
    : outcome === "success"
      ? "Go to my orders"
      : "Browse listings";

  const secondaryHref = orderDetailsHref
    ? "/buyer/dashboard/order-list"
    : outcome === "success"
      ? "/listing"
      : "/";
  const secondaryLabel = orderDetailsHref
    ? "My orders"
    : outcome === "success"
      ? "Browse listings"
      : "Back to home";

  const customer = payment?.customer;
  const cityLine = customer
    ? [customer.city, customer.postcode, customer.country]
        .filter((value) => Boolean(value && value.trim()))
        .join(", ")
    : "";
  const updatedAt = payment?.updatedAt || payment?.createdAt;
  const gatewayReference =
    typeof payment?.gatewayResponse?.bank_tran_id === "string"
      ? payment.gatewayResponse.bank_tran_id
      : typeof payment?.gatewayResponse?.val_id === "string"
        ? payment.gatewayResponse.val_id
        : "";

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-10 sm:px-6 lg:py-16">
      <section className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="flex flex-col items-center gap-4 px-5 py-10 text-center sm:px-8">
          <span
            className={`flex h-16 w-16 items-center justify-center rounded-full border ${iconClass}`}
            aria-hidden="true"
          >
            <HeaderIcon className="text-[34px]" />
          </span>
          <div>
            <p
              className={`font-label text-label-md uppercase tracking-wider ${eyebrowClass}`}
            >
              {eyebrow}
            </p>
            <h1 className="mt-1 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
              {heading}
            </h1>
            <p className="mx-auto mt-2 max-w-xl font-body text-body-lg text-light-on-surface-variant text-pretty">
              {description}
            </p>
          </div>
        </div>

        {error ? (
          <div className="px-5 pb-6 sm:px-8">
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-error/20 bg-error/10 p-4 text-error"
            >
              <MdErrorOutline
                className="mt-0.5 shrink-0 text-[20px]"
                aria-hidden="true"
              />
              <div>
                <p className="font-title text-label-lg">
                  Payment could not be verified
                </p>
                <p className="mt-0.5 font-body text-label-md">{error}</p>
              </div>
            </div>
          </div>
        ) : null}

        {payment ? (
          <div className="grid grid-cols-1 gap-4 border-t border-light-outline-variant px-5 py-6 sm:grid-cols-2 sm:px-8">
            <section className="rounded-lg border border-light-outline-variant bg-light-background p-4">
              <h2 className="flex items-center gap-2 font-title text-title-md text-light-on-surface">
                <MdReceiptLong
                  className="text-[20px] text-light-primary"
                  aria-hidden="true"
                />
                <span>Payment details</span>
              </h2>
              <dl className="mt-4 flex flex-col gap-3 font-body text-body-md">
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 text-light-on-surface-variant">
                    Order ID
                  </dt>
                  <dd
                    className="min-w-0 break-all text-right font-mono text-label-sm text-light-on-surface"
                    title={payment.orderId}
                  >
                    {payment.orderId || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-light-on-surface-variant">
                    Transaction ID
                  </dt>
                  <dd className="mt-0.5 break-all font-mono text-label-sm text-light-on-surface">
                    {payment.transactionId || "—"}
                  </dd>
                </div>
                {gatewayReference ? (
                  <div>
                    <dt className="text-light-on-surface-variant">
                      Gateway reference
                    </dt>
                    <dd className="mt-0.5 break-all font-mono text-label-sm text-light-on-surface">
                      {gatewayReference}
                    </dd>
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-light-on-surface-variant">Method</dt>
                  <dd className="text-right text-light-on-surface">
                    {getPaymentMethodLabel(payment.method)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-light-on-surface-variant">Status</dt>
                  <dd>
                    <PaymentStatusBadge status={payment.status} />
                  </dd>
                </div>
                {updatedAt ? (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-light-on-surface-variant">Updated</dt>
                    <dd className="text-right text-light-on-surface">
                      {formatPaymentDate(updatedAt)}
                    </dd>
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-3 border-t border-light-outline-variant pt-3">
                  <dt className="font-title text-title-md text-light-on-surface">
                    Amount
                  </dt>
                  <dd className="font-title text-title-md text-light-primary tabular-nums">
                    {formatPaymentAmount(payment.amount, payment.currency)}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="rounded-lg border border-light-outline-variant bg-light-background p-4">
              <h2 className="flex items-center gap-2 font-title text-title-md text-light-on-surface">
                <MdSecurity
                  className="text-[20px] text-light-primary"
                  aria-hidden="true"
                />
                <span>Customer details</span>
              </h2>
              <div className="mt-4 flex flex-col gap-3 font-body text-body-md">
                <p className="font-title text-label-lg text-light-on-surface">
                  {customer?.name || "Customer"}
                </p>

                {customer?.email ? (
                  <p className="flex items-start gap-2 text-light-on-surface-variant">
                    <MdEmail
                      className="mt-0.5 shrink-0 text-[17px] text-light-outline"
                      aria-hidden="true"
                    />
                    <span className="break-all">{customer.email}</span>
                  </p>
                ) : null}

                {customer?.phone ? (
                  <p className="flex items-start gap-2 text-light-on-surface-variant">
                    <MdPhone
                      className="mt-0.5 shrink-0 text-[17px] text-light-outline"
                      aria-hidden="true"
                    />
                    <span>{customer.phone}</span>
                  </p>
                ) : null}

                {customer?.address || cityLine ? (
                  <p className="flex items-start gap-2 text-light-on-surface-variant">
                    <MdLocationOn
                      className="mt-0.5 shrink-0 text-[17px] text-light-outline"
                      aria-hidden="true"
                    />
                    <span className="wrap-break-word">
                      {[customer?.address, cityLine]
                        .filter((value) => Boolean(value && value.trim()))
                        .join(", ")}
                    </span>
                  </p>
                ) : null}

                <p className="mt-auto flex items-start gap-2 rounded border border-light-primary/20 bg-light-primary-container/60 px-3 py-2 font-body text-label-sm text-light-on-primary-container">
                  <MdSecurity
                    className="mt-0.5 shrink-0 text-[15px]"
                    aria-hidden="true"
                  />
                  <span>Payment processed securely through SSLCommerz.</span>
                </p>
              </div>
            </section>
          </div>
        ) : null}

        <div className="flex flex-col justify-center gap-2.5 border-t border-light-outline-variant px-5 py-5 sm:flex-row sm:items-center sm:px-8">
          <Link
            href={primaryHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 sm:w-auto"
          >
            <span>{primaryLabel}</span>
            <MdArrowForward className="text-[17px]" aria-hidden="true" />
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex w-full items-center justify-center rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 sm:w-auto"
          >
            <span>{secondaryLabel}</span>
          </Link>
        </div>
      </section>

      <p className="text-center font-body text-label-md text-light-outline">
        Keep your transaction ID for your records. If you need help, contact
        Bechedaw support with the details above.
      </p>
    </div>
  );
}
