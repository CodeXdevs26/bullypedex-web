"use client";

import { useParams } from "next/navigation";

import { RegistrationDetail } from "@/components/admin/registry/registration-detail";

export default function AdminRegistrationDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <RegistrationDetail id={id} />;
}
