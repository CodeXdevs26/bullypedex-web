import type { Metadata } from "next";

import { ListingsTable } from "@/components/admin/marketplace/listings-table";

export const metadata: Metadata = { title: "Featured Dogs" };

export default function Page() {
  return <ListingsTable mode="featured" />;
}
