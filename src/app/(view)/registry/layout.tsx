import type React from "react";
import { RegistrationProvider } from "@/components/registry/registration-store";

export default function RegistryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RegistrationProvider>{children}</RegistrationProvider>;
}
