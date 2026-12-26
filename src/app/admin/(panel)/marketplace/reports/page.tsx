import type { Metadata } from "next";

import { ReportsBoard } from "@/components/admin/marketplace/reports-board";

export const metadata: Metadata = { title: "Reports & Violations" };

export default function Page() {
  return <ReportsBoard />;
}
