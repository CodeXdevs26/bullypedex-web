"use client";

import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { PLAN_LIMITS } from "@/lib/mock/marketplace-dashboard";
import { useSession } from "@/lib/session";
import { ListingRow } from "./listing-row";
import { DASH, sellerTier } from "./shell";
import { useDashboard } from "./store";
import { DCard, PageHeader } from "./ui";

function greetingFor(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function AddListingButton() {
  return (
    <Button
      asChild
      className="h-10 rounded-lg bg-brand px-4 text-sm font-semibold hover:bg-brand-hover"
    >
      <Link href={`${DASH}/listings/new`}>
        <Plus className="size-4" />
        Add New Listing
      </Link>
    </Button>
  );
}

function Kpi({
  label,
  value,
  suffix,
}: {
  label: string;
  value: React.ReactNode;
  suffix?: string;
}) {
  return (
    <DCard className="p-4">
      <p className="text-xs leading-4 font-medium text-ink-muted">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl leading-8 font-bold text-ink">{value}</span>
        {suffix ? (
          <span className="text-sm text-slate-400">{suffix}</span>
        ) : null}
      </p>
    </DCard>
  );
}

export function DashboardHome() {
  const { user } = useSession();
  const { listings, inquiries } = useDashboard();
  // Greeting depends on the local clock: compute after mount to avoid hydration mismatch.
  const [greeting, setGreeting] = React.useState("Good morning");
  React.useEffect(() => setGreeting(greetingFor(new Date().getHours())), []);

  const limit = PLAN_LIMITS[sellerTier(user)].listings;
  const active = listings.filter((l) => l.status === "Active").length;
  const views = listings.reduce((s, l) => s + l.views, 0);
  const received = inquiries.filter((q) => q.direction === "received").length;
  const totalInquiries =
    listings.reduce((s, l) => s + l.inquiries, 0) + received;
  const featured = listings.filter((l) => l.featured).length;
  const recent = [...listings]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader
        size="md"
        title={`${greeting}, ${user?.name ?? ""}`}
        action={<AddListingButton />}
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Kpi label="Active Listings" value={active} suffix={`/ ${limit}`} />
        <Kpi label="Total Views" value={views.toLocaleString()} />
        <Kpi label="Inquiries" value={totalInquiries} />
        <Kpi label="Featured Listings" value={featured} />
      </div>

      <DCard className="p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-base font-semibold text-ink">Recent Listings</h2>
          <Link
            href={`${DASH}/listings`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
          >
            View All
            <ArrowRight className="size-3" />
          </Link>
        </div>
        <div className="mt-1">
          {recent.map((l) => (
            <ListingRow key={l.id} listing={l} />
          ))}
        </div>
      </DCard>
    </div>
  );
}
