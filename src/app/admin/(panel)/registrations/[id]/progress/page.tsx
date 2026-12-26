"use client";

import { useParams } from "next/navigation";

import { RegistrationProgress } from "@/components/admin/registry/registration-progress";

export default function AdminRegistrationProgressPage() {
  const { id } = useParams<{ id: string }>();
  return <RegistrationProgress id={id} />;
}
