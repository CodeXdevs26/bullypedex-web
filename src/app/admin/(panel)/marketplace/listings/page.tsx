import type { Metadata } from "next";

import { ListingsTable } from "@/components/admin/marketplace/listings-table";

export const metadata: Metadata = { title: "Dog Listing Applications" };

export default function Page() {
  return <ListingsTable mode="applications" />;
}
