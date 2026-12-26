import type { Metadata } from "next";
import { EventsDirectory } from "@/components/events/events-directory";

export const metadata: Metadata = { title: "My Promotions" };

export default function MyPromotionsPage() {
  return <EventsDirectory view="promotions" />;
}
