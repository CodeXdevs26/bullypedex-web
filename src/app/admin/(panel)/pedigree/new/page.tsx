import type { Metadata } from "next";

import { AddDogForm } from "@/components/admin/registry/add-dog-form";

export const metadata: Metadata = { title: "Add Dog" };

export default function AdminAddDogPage() {
  return <AddDogForm />;
}
