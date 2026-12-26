import type { Metadata } from "next";

import { ProfileManage } from "@/components/admin/marketplace/settings-panel";

export const metadata: Metadata = { title: "Profile Manage" };

export default function Page() {
  return <ProfileManage />;
}
