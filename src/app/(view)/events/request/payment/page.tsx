import type { Metadata } from "next";
import { PromotionPaymentRoute } from "@/components/events/promotion-payment";

export const metadata: Metadata = { title: "Payment" };

export default function PromotionPaymentPage() {
  return <PromotionPaymentRoute />;
}
