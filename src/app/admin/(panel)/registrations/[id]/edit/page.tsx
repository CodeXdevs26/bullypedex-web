"use client";

import { useParams } from "next/navigation";

import { RegisterDogFlow } from "@/components/admin/registry/register-dog";

export default function AdminEditRegistrationPage() {
  const { id } = useParams<{ id: string }>();
  return <RegisterDogFlow editId={id} />;
}
