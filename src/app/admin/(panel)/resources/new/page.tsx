import type { Metadata } from "next";

import { ResourceForm } from "@/components/admin/registry/resource-form";

export const metadata: Metadata = { title: "Add New Resource" };

export default function AdminNewResourcePage() {
  return <ResourceForm />;
}
