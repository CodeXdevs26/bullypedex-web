"use client";

import { useParams } from "next/navigation";

import { MessageDetail } from "@/components/admin/registry/messages";

export default function AdminMessageDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <MessageDetail id={id} />;
}
