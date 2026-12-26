import type { Metadata } from "next";

import { MessagesTable } from "@/components/admin/registry/messages";

export const metadata: Metadata = { title: "Support Messages" };

export default function AdminMessagesPage() {
  return <MessagesTable />;
}
