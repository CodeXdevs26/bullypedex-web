"use client";

import { useParams } from "next/navigation";

import { UserDetail } from "@/components/admin/registry/user-detail";

export default function AdminUserDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <UserDetail id={id} />;
}
