import type { Metadata } from "next";
import PaymentResultPage from "@/components/payment/PaymentResultPage";

export const metadata: Metadata = {
  title: "Payment Failed",
};

type PaymentFailPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PaymentFailPage({
  searchParams,
}: PaymentFailPageProps) {
  return (
    <PaymentResultPage
      outcome="fail"
      searchParams={searchParams}
    />
  );
}
