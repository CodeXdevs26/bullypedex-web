import type { Metadata } from "next";

import { UsersTable } from "@/components/admin/registry/users";
import { AdminPageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "User Management" };

export default function AdminUsersPage() {
  return (
    <div>
      <AdminPageHeader title="User Management" />
      <UsersTable />
    </div>
  );
}
