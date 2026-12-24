import type { Metadata } from "next";
import PaymentResultPage from "@/components/payment/PaymentResultPage";

export const metadata: Metadata = {
  title: "Payment Cancelled",
};

type PaymentCancelPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PaymentCancelPage({
  searchParams,
}: PaymentCancelPageProps) {
  return (
    <PaymentResultPage
      outcome="cancel"
      searchParams={searchParams}
    />
  );
}
