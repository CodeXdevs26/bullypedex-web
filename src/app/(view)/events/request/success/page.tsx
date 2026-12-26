import type { Metadata } from "next";
import { PromotionPaymentSuccess } from "@/components/events/promotion-payment";

export const metadata: Metadata = { title: "Payment Successful" };

export default function PromotionPaymentSuccessPage() {
  return <PromotionPaymentSuccess />;
}
