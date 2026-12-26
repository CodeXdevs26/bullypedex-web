import type { Metadata } from "next";

import { RegisterDogFlow } from "@/components/admin/registry/register-dog";

export const metadata: Metadata = { title: "Register Dog" };

export default function AdminNewRegistrationPage() {
  return <RegisterDogFlow />;
}
