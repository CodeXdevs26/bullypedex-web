import type { Metadata } from "next";
import { BreederPlans } from "@/components/marketplace/breeder-plans";

export const metadata: Metadata = { title: "Breeder Plans" };

export default function BreederPlansPage() {
  return <BreederPlans />;
}
