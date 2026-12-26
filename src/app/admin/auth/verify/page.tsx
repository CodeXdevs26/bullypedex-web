import type { Metadata } from "next";

import { AdminVerifyForm } from "@/components/admin/registry/admin-auth";

export const metadata: Metadata = { title: "Verify Email" };

export default function Page() {
  return <AdminVerifyForm />;
}
