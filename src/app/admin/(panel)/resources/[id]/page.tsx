"use client";

import { useParams } from "next/navigation";

import { ResourceDetail } from "@/components/admin/registry/resources";

export default function AdminResourceDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <ResourceDetail id={id} />;
}
