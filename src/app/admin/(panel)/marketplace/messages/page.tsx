import type { Metadata } from "next";

import { MessagesModeration } from "@/components/admin/marketplace/messages-moderation";

export const metadata: Metadata = { title: "Messages & Link Moderation" };

export default function Page() {
  return <MessagesModeration />;
}
