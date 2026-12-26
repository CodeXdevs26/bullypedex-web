import type { Metadata } from "next";
import type React from "react";
import { Suspense } from "react";

import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Bully Pedex Admin" },
};

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-admin-bg" />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
