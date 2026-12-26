import type { Metadata } from "next";

import { ResourcesTable } from "@/components/admin/registry/resources";

export const metadata: Metadata = { title: "Resources" };

export default function AdminResourcesPage() {
  return <ResourcesTable />;
}
