"use client";

import { DogIcon } from "lucide-react";
import Link from "next/link";

import { RevenueBarChart } from "@/components/admin/charts";
import {
  AdminPageHeader,
  DateChip,
  StatCard,
  StatusPill,
} from "@/components/admin/ui";
import {
  findMpUser,
  MP_ACTIVITY,
  MP_REVENUE,
  MP_STATS,
} from "@/lib/mock/admin-marketplace";
import { formatMoney } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { useMpListings } from "./store";

/** Marketplace admin dashboard (44554:65567). */
export function MarketplaceOverview() {
  const listings = useMpListings();
  const recent = listings.slice(0, 5);

  return (
    <div className="mx-auto max-w-[1121px]">
      <AdminPageHeader
        title="Dashboard"
        description="Welcome back! Here's what's happening with Bully Pedex."
        actions={<DateChip />}
      />

      <div className="grid gap-4 sm:grid-cols-3 lg:gap-[16px]">
        <StatCard
          label="Total Users"
          value={MP_STATS.totalUsers.toLocaleString()}
          className="p-5"
        />
        <StatCard
          label="Registered Listings"
          value={MP_STATS.registeredListings.toLocaleString()}
          className="p-5"
        />
        <StatCard
          label="Total Revenue"
          value={formatMoney(MP_STATS.totalRevenue)}
          className="p-5"
        />
      </div>

      <section className="mt-4 rounded-xl border border-[#eef0f4] bg-white p-5 sm:p-8">
        <RevenueBarChart values={MP_REVENUE} initialActive={7} />
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[532fr_572fr]">
        <section className="overflow-hidden rounded-xl border border-[#eef0f4] bg-white">
          <div className="flex items-center justify-between border-b border-[#eef0f4] px-4 py-4">
            <h2 className="text-base font-semibold text-ink">
              Recent Listings for Review
            </h2>
            <Link
              href="/admin/marketplace/listings"
              className="text-xs font-semibold text-[#2563eb] hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-xs">
              <thead className="bg-[#f8fafc] text-[11px] text-[#94a3b8]">
                <tr>
                  <th className="px-4 py-2.5 font-medium uppercase">Listing</th>
                  <th className="px-3 py-2.5 font-medium">Owner</th>
                  <th className="px-3 py-2.5 font-medium">Type</th>
                  <th className="px-3 py-2.5 text-center font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recent.map((l) => (
                  <tr
                    key={l.id}
                    className="border-t border-[#f1f5f9] hover:bg-[#fafafa]"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/marketplace/listings/${l.id}`}
                        className="flex items-center gap-3 font-semibold text-ink hover:text-brand"
                      >
                        <span className="grid size-7 place-items-center rounded-full bg-[#e2e8f0] text-[#64748b]">
                          <DogIcon className="size-3.5" />
                        </span>
                        {l.name}
                      </Link>
                    </td>
                    <td className="px-3 py-3 text-ink-muted">
                      {findMpUser(l.sellerId)?.name}
                    </td>
                    <td className="px-3 py-3 text-ink-muted">{l.category}</td>
                    <td className="px-3 py-3 text-center">
                      <StatusPill
                        status={l.status}
                        className="px-2.5 text-[10px]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#eef0f4] bg-white p-5">
          <h2 className="mb-4 text-sm font-semibold text-ink">
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {MP_ACTIVITY.map((a) => (
              <li key={a.id}>
                <Link
                  href={a.href}
                  className="flex items-start justify-between gap-4 rounded-lg bg-[#f7f7f7] px-2.5 py-3 hover:bg-lavender-soft"
                >
                  <div className="min-w-0 space-y-1">
                    <p
                      className={cn(
                        "text-[13px] font-medium",
                        a.tone === "danger" ? "text-[#ba1a1a]" : "text-ink",
                      )}
                    >
                      {a.title}
                    </p>
                    <p className="text-xs text-ink-muted">{a.detail}</p>
                  </div>
                  <span className="shrink-0 text-[10px] text-[#94a3b8]">
                    {a.time}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
