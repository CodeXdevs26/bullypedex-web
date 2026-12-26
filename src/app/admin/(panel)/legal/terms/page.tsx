import type { Metadata } from "next";

import { LegalView } from "@/components/admin/registry/settings";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function Page() {
  return <LegalView kind="terms" />;
}
