import type { Metadata } from "next";

import { UsersTable } from "@/components/admin/marketplace/users-table";

export const metadata: Metadata = { title: "Marketplace Users" };

export default function Page() {
  return <UsersTable />;
}
