import type { Metadata } from "next";

import { PedigreeTable } from "@/components/admin/registry/pedigree-table";

export const metadata: Metadata = { title: "Pedigree Database" };

export default function AdminPedigreePage() {
  return <PedigreeTable />;
}
