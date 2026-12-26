import type React from "react";
import { Suspense } from "react";
import {
  DashboardShell,
  ShellSkeleton,
} from "@/components/marketplace-dashboard/shell";

export default function MarketplaceDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The shell reads usePathname() + the client session, so it renders inside Suspense.
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
