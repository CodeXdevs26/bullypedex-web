import type { Metadata } from "next";

import { AdminSignInForm } from "@/components/admin/registry/admin-auth";

export const metadata: Metadata = { title: "Admin Sign In" };

export default function Page() {
  return <AdminSignInForm />;
}
