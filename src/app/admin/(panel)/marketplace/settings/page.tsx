import type { Metadata } from "next";

import { LegalSettings } from "@/components/admin/marketplace/settings-panel";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function Page() {
  return <LegalSettings kind="terms" />;
}
