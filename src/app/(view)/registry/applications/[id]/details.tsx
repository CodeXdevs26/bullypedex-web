"use client";

import { useParams } from "next/navigation";
import { RegistrationDetails } from "@/components/registry/flow-steps";
import { RequireAuth } from "@/components/registry/require-auth";

export default function Details() {
  const { id } = useParams<{ id: string }>();
  return (
    <RequireAuth message="Sign in to view your registration.">
      <RegistrationDetails id={id} />
    </RequireAuth>
  );
}
