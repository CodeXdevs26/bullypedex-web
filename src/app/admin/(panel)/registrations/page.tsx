import type { Metadata } from "next";

import { RegistrationsTable } from "@/components/admin/registry/registrations-table";

export const metadata: Metadata = { title: "Registrations" };

export default function AdminRegistrationsPage() {
  return <RegistrationsTable />;
}
