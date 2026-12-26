"use client";

import { useParams } from "next/navigation";

import { ResourceForm } from "@/components/admin/registry/resource-form";

export default function AdminEditResourcePage() {
  const { id } = useParams<{ id: string }>();
  return <ResourceForm editId={id} />;
}
