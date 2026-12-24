import type { Metadata } from "next";
import PaymentResultPage from "@/components/payment/PaymentResultPage";

export const metadata: Metadata = {
  title: "Payment Successful",
};

type PaymentSuccessPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PaymentSuccessPage({
  searchParams,
}: PaymentSuccessPageProps) {
  return (
    <PaymentResultPage
      outcome="success"
      searchParams={searchParams}
    />
  );
}
