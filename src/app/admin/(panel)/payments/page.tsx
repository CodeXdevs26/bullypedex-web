import type { Metadata } from "next";

import { PaymentsView } from "@/components/admin/registry/payments";

export const metadata: Metadata = { title: "Payments & Revenue" };

export default function AdminPaymentsPage() {
  return <PaymentsView />;
}
