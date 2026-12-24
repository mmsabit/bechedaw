"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import {
  MdCalendarMonth,
  MdClose,
  MdCreditCard,
  MdInventory2,
  MdLocationOn,
  MdMoney,
  MdPhone,
  MdShoppingCart,
  MdSync,
} from "react-icons/md";
import { toast } from "react-toastify";
import { createOrder } from "@/app/(main)/listing/actions";
import { initiateCardPayment } from "@/app/(main)/payment/actions";
import { authClient } from "@/lib/auth-client";
import { formatPrice, type ProductListing } from "@/lib/listing";
import type { CreateOrderInput, PaymentMethod } from "@/lib/order";

type OrderButtonProps = {
  listing: ProductListing;
};

const inputClass =
  "w-full rounded border border-light-outline-variant bg-light-background px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "font-label text-label-lg text-light-on-surface";

function getTodayDateValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function OrderButton({ listing }: OrderButtonProps) {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] =
    useState<PaymentMethod>("CASH_ON_DELIVERY");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingCardOrderId, setPendingCardOrderId] = useState<string | null>(
    null,
  );
  const [isRedirecting, setIsRedirecting] = useState(false);

  const stock = Math.max(0, Number(listing.stock) || 0);
  const unitPrice = Math.max(0, Number(listing.price) || 0);
  const parsedQuantity = Number(quantity);
  const validQuantity =
    Number.isInteger(parsedQuantity) && parsedQuantity > 0
      ? parsedQuantity
      : 0;
  const subtotal = unitPrice * validQuantity;
  const isOutOfStock = stock <= 0;

  const sellerInfo =
    typeof listing.seller === "string"
      ? { id: listing.seller, name: "Seller", image: "" }
      : {
          id: listing.seller?.id ?? "",
          name: listing.seller?.name ?? "Seller",
          image: listing.seller?.avatar ?? "",
        };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSubmitting) {
        setIsOpen(false);
        setError(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function openModal() {
    setPhone("");
    setQuantity("1");
    setDeliveryDate("");
    setAddress("");
    setPayment("CASH_ON_DELIVERY");
    setError(null);
    setPendingCardOrderId(null);
    setIsRedirecting(false);
    setIsOpen(true);
  }

  function closeModal() {
    if (isSubmitting) {
      return;
    }

    setIsOpen(false);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setError(null);

    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    const quantityNumber = Number(quantity);

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number (10–15 digits).");
      return;
    }

    if (!Number.isInteger(quantityNumber) || quantityNumber < 1) {
      setError("Quantity must be a whole number of at least 1.");
      return;
    }

    if (quantityNumber > stock) {
      setError(
        `Only ${stock} ${stock === 1 ? "item is" : "items are"} available.`,
      );
      return;
    }

    if (!deliveryDate) {
      setError("Please choose a delivery date.");
      return;
    }

    const chosenDate = new Date(`${deliveryDate}T00:00:00`);

    if (Number.isNaN(chosenDate.getTime())) {
      setError("Please choose a valid delivery date.");
      return;
    }

    if (!trimmedAddress) {
      setError("Delivery address is required.");
      return;
    }

    if (!user) {
      setError("Please sign in to place an order.");
      return;
    }

    setIsSubmitting(true);

    let orderId: string;

    if (payment === "CARD" && pendingCardOrderId) {
      orderId = pendingCardOrderId;
    } else {
      const payload: CreateOrderInput = {
        listingId: listing._id,
        listingName: listing.title || "Untitled listing",
        listingImage: listing.images || "",
        seller: sellerInfo,
        quantity: quantityNumber,
        unitPrice,
        subtotal: unitPrice * quantityNumber,
        payment,
        order_status: "PENDING",
        deliveryDate,
        customer: {
          id: user.id,
          name: user.name || "",
          phone: trimmedPhone,
          address: trimmedAddress,
          note: "",
        },
      };

      const result = await createOrder(payload);

      if (!result.ok) {
        setIsSubmitting(false);
        setError(result.message || "Unable to place order.");
        toast.error(result.message || "Unable to place order.");
        return;
      }

      if (payment === "CASH_ON_DELIVERY") {
        setIsSubmitting(false);
        setIsOpen(false);
        toast.success("Order placed successfully.");
        return;
      }

      orderId = result.order._id;
      setPendingCardOrderId(orderId);
    }

    if (payment === "CARD") {
      const paymentResult = await initiateCardPayment({
        orderId,
        phone: trimmedPhone,
        address: trimmedAddress,
      });

      if (!paymentResult.ok) {
        setIsSubmitting(false);
        setError(
          paymentResult.message ||
            "Your order was placed, but we could not start card payment. Please try again.",
        );
        toast.error(
          paymentResult.message ||
            "Your order was placed, but we could not start card payment.",
        );
        return;
      }

      setIsRedirecting(true);
      toast.info("Redirecting you to secure card payment...");

      try {
        window.location.assign(paymentResult.url);
      } catch {
        setIsRedirecting(false);
        setIsSubmitting(false);
        setError("Unable to open the payment gateway. Please try again.");
        toast.error("Unable to open the payment gateway. Please try again.");
      }
      return;
    }

    setIsSubmitting(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        disabled={isOutOfStock}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <MdShoppingCart className="text-[20px]" aria-hidden="true" />
        <span>{isOutOfStock ? "Out of stock" : "Order now"}</span>
      </button>

      {isOpen ? (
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
            aria-labelledby="order-modal-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-light-outline-variant bg-light-surface shadow-xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
              <div>
                <h2
                  id="order-modal-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Place your order
                </h2>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Enter your delivery details to order this item.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={isSubmitting}
                aria-label="Close order dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-light-outline-variant text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <MdClose className="text-[20px]" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
              <div className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-background p-3">
                {listing.images ? (
                  <Image
                    src={listing.images}
                    alt={listing.title || "Listing image"}
                    width={56}
                    height={56}
                    unoptimized
                    className="h-14 w-14 shrink-0 rounded object-cover"
                  />
                ) : (
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-light-surface-container text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    <MdInventory2 className="text-[24px]" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-title text-title-md text-light-on-surface">
                    {listing.title || "Untitled listing"}
                  </p>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {formatPrice(unitPrice)} each · {stock} in stock
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-label text-label-sm text-light-outline">
                    Subtotal
                  </p>
                  <p className="font-title text-title-md text-light-primary tabular-nums">
                    {formatPrice(subtotal)}
                  </p>
                </div>
              </div>

              <div className="rounded border border-light-outline-variant bg-light-background px-3.5 py-2.5 font-body text-label-md text-light-on-surface-variant">
                {user ? (
                  <>
                    Ordering as{" "}
                    <span className="font-title text-light-on-surface">
                      {user.name?.trim() || user.email}
                    </span>
                    {user.name?.trim() && user.email ? ` (${user.email})` : ""}
                  </>
                ) : (
                  "Sign in to place an order."
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="order-phone" className={labelClass}>
                    Phone number
                  </label>
                  <div className="relative">
                    <MdPhone
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-light-outline"
                      aria-hidden="true"
                    />
                    <input
                      id="order-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="e.g. 01712345678"
                      autoComplete="tel"
                      required
                      autoFocus
                      disabled={isSubmitting}
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="order-quantity" className={labelClass}>
                    Quantity
                  </label>
                  <input
                    id="order-quantity"
                    name="quantity"
                    type="number"
                    min={1}
                    max={Math.max(stock, 1)}
                    step={1}
                    inputMode="numeric"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    required
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="order-delivery-date" className={labelClass}>
                  Delivery date
                </label>
                <div className="relative">
                  <MdCalendarMonth
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-light-outline"
                    aria-hidden="true"
                  />
                  <input
                    id="order-delivery-date"
                    name="deliveryDate"
                    type="date"
                    min={getTodayDateValue()}
                    value={deliveryDate}
                    onChange={(event) => setDeliveryDate(event.target.value)}
                    required
                    disabled={isSubmitting}
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="order-address" className={labelClass}>
                  Delivery address
                </label>
                <div className="relative">
                  <MdLocationOn
                    className="pointer-events-none absolute left-3 top-3 text-[18px] text-light-outline"
                    aria-hidden="true"
                  />
                  <textarea
                    id="order-address"
                    name="address"
                    rows={3}
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="House, road, area, city"
                    autoComplete="street-address"
                    required
                    disabled={isSubmitting}
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>

              <fieldset className="flex flex-col gap-2">
                <legend className={labelClass}>Payment method</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <label
                    className={`flex items-start gap-3 rounded border p-3 transition-colors duration-state-change ${
                      pendingCardOrderId
                        ? "cursor-not-allowed border-light-outline-variant bg-light-background opacity-60"
                        : payment === "CASH_ON_DELIVERY"
                          ? "cursor-pointer border-light-primary bg-light-primary-container/60"
                          : "cursor-pointer border-light-outline-variant bg-light-background"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="CASH_ON_DELIVERY"
                      checked={payment === "CASH_ON_DELIVERY"}
                      onChange={() => setPayment("CASH_ON_DELIVERY")}
                      disabled={isSubmitting || Boolean(pendingCardOrderId)}
                      className="mt-1 accent-light-primary"
                    />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-label text-label-lg text-light-on-surface">
                        <MdMoney
                          className="text-[18px] text-light-primary"
                          aria-hidden="true"
                        />
                        <span>Cash on delivery</span>
                      </span>
                      <span className="mt-0.5 block font-body text-label-sm text-light-on-surface-variant">
                        Pay when your item arrives.
                      </span>
                    </span>
                  </label>

                  <label
                    className={`flex items-start gap-3 rounded border p-3 transition-colors duration-state-change ${
                      payment === "CARD"
                        ? "cursor-pointer border-light-primary bg-light-primary-container/60"
                        : "cursor-pointer border-light-outline-variant bg-light-background"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="CARD"
                      checked={payment === "CARD"}
                      onChange={() => setPayment("CARD")}
                      disabled={isSubmitting}
                      className="mt-1 accent-light-primary"
                    />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-label text-label-lg text-light-on-surface">
                        <MdCreditCard
                          className="text-[18px] text-light-primary"
                          aria-hidden="true"
                        />
                        <span>Card payment</span>
                      </span>
                      <span className="mt-0.5 block font-body text-label-sm text-light-on-surface-variant">
                        Pay securely online with SSLCommerz.
                      </span>
                    </span>
                  </label>
                </div>
                {pendingCardOrderId ? (
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    Order placed — complete your card payment to confirm it.
                  </p>
                ) : null}
              </fieldset>

              {error ? (
                <p
                  role="alert"
                  className="rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-label-md text-error"
                >
                  {error}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isOutOfStock}
                  className="inline-flex items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <MdSync
                      className="animate-spin text-[18px]"
                      aria-hidden="true"
                    />
                  ) : (
                    <MdShoppingCart
                      className="text-[18px]"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {isRedirecting
                      ? "Opening payment..."
                      : isSubmitting
                        ? payment === "CARD"
                          ? pendingCardOrderId
                            ? "Starting payment..."
                            : "Placing order..."
                          : "Placing order..."
                        : payment === "CARD"
                          ? "Continue to payment"
                          : "Place order"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
