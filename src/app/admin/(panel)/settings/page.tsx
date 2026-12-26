import type { Metadata } from "next";

import { LegalView } from "@/components/admin/registry/settings";

export const metadata: Metadata = { title: "Settings" };

/** Figma admin p75: Settings opens straight onto the legal pages editor. */
export default function Page() {
  return <LegalView kind="terms" />;
}
