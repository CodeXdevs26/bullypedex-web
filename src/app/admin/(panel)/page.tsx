import { DogIcon, MoreHorizontalIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { DonutChart, RevenueBarChart } from "@/components/admin/charts";
import {
  AdminPageHeader,
  DateChip,
  Panel,
  StatCard,
  StatusPill,
} from "@/components/admin/ui";
import {
  ADMIN_OVERVIEW_STATS,
  RECENT_ACTIVITY,
  REGISTRATION_OVERVIEW,
  REGISTRATIONS,
  REVENUE_BY_MONTH,
} from "@/lib/mock/admin";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  const latest = REGISTRATIONS.slice(0, 5);

  return (
    <div className="space-y-5">
      <AdminPageHeader
        size="md"
        title="Dashboard"
        description="Welcome back! Here's what's happening with Bully Pedex."
        actions={<DateChip />}
      />

      <div className="-mt-1 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {ADMIN_OVERVIEW_STATS.map((s) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            className="min-h-[94px] shadow-xs"
          />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel
          title="Registration Overview"
          action={
            <Link
              href="/admin/registrations"
              aria-label="Open registrations"
              className="text-ink-muted hover:text-ink"
            >
              <MoreHorizontalIcon className="size-4" />
            </Link>
          }
        >
          <DonutChart slices={REGISTRATION_OVERVIEW} />
        </Panel>
        <Panel bodyClassName="p-8">
          <RevenueBarChart values={REVENUE_BY_MONTH} height={280} />
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[532fr_572fr]">
        <section className="overflow-hidden rounded-xl border border-[#eef0f4] bg-white">
          <div className="flex items-center justify-between px-5 py-5">
            <h2 className="text-sm font-semibold text-ink">
              Latest Registrations
            </h2>
            <Link
              href="/admin/registrations"
              className="text-xs font-semibold text-[#2563eb] hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-xs">
              <thead className="bg-[#f8fafc] text-[11px] font-semibold text-[#94a3b8]">
                <tr className="border-y border-[#eef0f4]">
                  <th className="py-3 pr-3 pl-12 font-semibold">Dog Name</th>
                  <th className="px-3 py-3 font-semibold">Owner</th>
                  <th className="px-3 py-3 font-semibold">Type</th>
                  <th className="px-3 py-3 text-center font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {latest.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-[#eef0f4] last:border-b-0 hover:bg-[#fafafa]"
                  >
                    <td className="px-3 py-3.5 pl-12">
                      <Link
                        href={`/admin/registrations/${r.id}`}
                        className="-ml-9 flex items-center gap-3 font-semibold text-ink hover:text-brand"
                      >
                        <span className="grid size-7 place-items-center rounded-full bg-[#e2e8f0] text-ink-muted shadow-xs">
                          <DogIcon className="size-3.5" />
                        </span>
                        {r.dogName}
                      </Link>
                    </td>
                    <td className="px-3 py-3.5 text-ink-muted">
                      {r.ownerName}
                    </td>
                    <td className="px-3 py-3.5 text-ink-muted">{r.type}</td>
                    <td className="px-3 py-3.5 text-center">
                      <StatusPill
                        status={r.status}
                        className="font-jakarta text-[10px]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Panel title="Recent Activity">
          <ul className="space-y-4">
            {RECENT_ACTIVITY.map((a) => (
              <li key={a.id}>
                <Link
                  href={a.href}
                  className="flex items-start justify-between gap-3 rounded-lg bg-[#f7f7f7] px-3 py-3 transition-colors hover:bg-lavender-soft"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-ink">
                      {a.title}
                    </span>
                    <span className="block truncate text-[11px] text-ink-muted">
                      {a.detail}
                    </span>
                  </span>
                  <span className="shrink-0 font-jakarta text-[10px] text-[#94a3b8]">
                    {a.time}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
