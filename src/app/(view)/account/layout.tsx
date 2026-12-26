import type { Metadata } from "next";
import type React from "react";
import { Suspense } from "react";
import { AccountShell } from "@/components/account/account-shell";

export const metadata: Metadata = {
  title: { default: "My Account", template: "%s · Bully Pedex" },
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] pt-28" />}>
      <AccountShell>{children}</AccountShell>
    </Suspense>
  );
}
