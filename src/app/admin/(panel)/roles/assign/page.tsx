import type { Metadata } from "next";

import { RolesView } from "@/components/admin/registry/roles";

export const metadata: Metadata = { title: "Assign Role" };

export default function AdminAssignRolePage() {
  return <RolesView assignOpen />;
}
