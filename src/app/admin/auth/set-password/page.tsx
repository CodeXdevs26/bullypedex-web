import type { Metadata } from "next";

import { AdminAllSet } from "@/components/admin/registry/admin-auth";

export const metadata: Metadata = { title: "You're All Set" };

export default function Page() {
  return <AdminAllSet />;
}
