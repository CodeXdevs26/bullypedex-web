import type { Metadata } from "next";
import { AccessRestored } from "@/components/database/upgrade";

export const metadata: Metadata = { title: "Access Restored" };

/** /account/access/restored — "Access Restored!" after the restore checkout (website PDF p.343). */
export default function Page() {
  return <AccessRestored />;
}
