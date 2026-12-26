"use client";

import {
  CircleCheckIcon,
  CreditCardIcon,
  DownloadIcon,
  MailIcon,
  PhoneIcon,
  ReceiptTextIcon,
  RotateCcwIcon,
  UserRoundIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { RevenueBarChart } from "@/components/admin/charts";
import { DataTable, Tr } from "@/components/admin/ui";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  avatarForEmail,
  findTransaction,
  formatUSD,
  initials,
  PAYMENT_PERIODS,
  PAYMENT_STATS,
  PAYMENT_TYPES,
  REVENUE_BY_MONTH,
  TRANSACTIONS,
  type Transaction,
} from "@/lib/mock/admin";

import { MissingRecord } from "./missing-record";
import {
  BackLink,
  EmptyRow,
  FilterSelect,
  RegistryPill,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

/** Figma "Payments & Revenue list" (44553:48388). */
export function PaymentsView() {
  const [q, setQ] = React.useState("");
  const [period, setPeriod] = React.useState("all");
  const [type, setType] = React.useState("all");

  const s = q.trim().toLowerCase();
  const filtered = TRANSACTIONS.filter(
    (t) =>
      (period === "all" || t.period === period) &&
      (type === "all" || t.type === type) &&
      (!s ||
        [t.id, t.customerName, t.customerEmail].some((v) =>
          v.toLowerCase().includes(s),
        )),
  );
  const paged = usePaged(filtered);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-ink sm:text-[32px] sm:leading-10">
        Payments &amp; Revenue
      </h1>

      <div className="grid gap-4 md:grid-cols-3">
        {PAYMENT_STATS.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-[#eef0f4] bg-white p-4 shadow-xs"
          >
            <p className="text-[11px] font-semibold tracking-wider text-ink-muted">
              {c.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-ink">{c.value}</p>
            <p className="mt-1 text-xs text-ink-muted">{c.hint}</p>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-[#eef0f4] bg-white p-6 sm:p-8">
        <RevenueBarChart values={REVENUE_BY_MONTH} height={300} />
      </section>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchField
          value={q}
          onChange={setQ}
          placeholder="Search transactions by ID or customer..."
          className="h-10 w-full lg:w-[555px]"
        />
        <div className="flex flex-wrap gap-3">
          <FilterSelect
            value={period}
            onChange={setPeriod}
            options={PAYMENT_PERIODS}
            allLabel="All Periods"
            className="min-w-[192px] text-[13px] data-[size=default]:h-10"
          />
          <FilterSelect
            value={type}
            onChange={setType}
            options={PAYMENT_TYPES}
            allLabel="All Payment Types"
            className="min-w-[191px] text-[13px] data-[size=default]:h-10"
          />
        </div>
      </div>

      <TableCard>
        <DataTable className="[&_table]:min-w-[900px]">
          <thead className="bg-[#f2f4f6] text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
            <tr>
              {[
                "Transaction ID",
                "Customer",
                "Payment Type",
                "Amount",
                "Date",
                "Action",
              ].map((h) => (
                <th key={h} className="px-5 py-4 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((t) => (
              <Tr key={t.id}>
                <td className="px-5 py-3">
                  <Link
                    href={`/admin/payments/${t.id}`}
                    className="text-xs font-medium whitespace-nowrap text-brand hover:underline"
                  >
                    #{t.id}
                  </Link>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <Image
                      src={avatarForEmail(t.customerEmail)}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 shrink-0 rounded-full object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium text-ink">
                        {t.customerName}
                      </span>
                      <span className="block truncate text-xs text-ink-muted">
                        {t.customerEmail}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="inline-flex h-6 items-center rounded-md bg-[#f2f4f6] px-2 text-[11px] font-medium whitespace-nowrap text-brand">
                    {t.type}
                  </span>
                </td>
                <td className="px-5 py-3 text-base font-semibold text-ink">
                  {formatUSD(t.amount)}
                </td>
                <td className="px-5 py-3 text-xs whitespace-nowrap text-ink">
                  {t.date}
                </td>
                <td className="px-5 py-3">
                  <Link
                    href={`/admin/payments/${t.id}`}
                    className="inline-flex h-[26px] w-full max-w-[155px] items-center justify-center rounded-md bg-[#f2f4f6] text-[13px] font-medium text-ink hover:bg-lavender"
                  >
                    Details
                  </Link>
                </td>
              </Tr>
            ))}
            {paged.pageItems.length === 0 ? <EmptyRow colSpan={6} /> : null}
          </tbody>
        </DataTable>
        <TablePager {...paged} />
      </TableCard>
    </div>
  );
}

function Metric({
  label,
  value,
  hint,
}: {
  label: string;
  value: React.ReactNode;
  hint: string;
}) {
  return (
    <div className="space-y-1 px-4 py-4">
      <p className="text-[11px] font-semibold tracking-wider text-ink-muted">
        {label}
      </p>
      <div className="flex items-center gap-1.5 text-base font-semibold text-ink">
        {value}
      </div>
      <p className="text-xs text-ink-muted">{hint}</p>
    </div>
  );
}

/** Figma "Payments & Revenue details" (44553:48734). */
export function PaymentDetail({ id }: { id: string }) {
  const base = findTransaction(decodeURIComponent(id));
  const [txn, setTxn] = React.useState<Transaction | undefined>(base);
  const [refundOpen, setRefundOpen] = React.useState(false);
  if (!txn)
    return (
      <MissingRecord
        what="Transaction"
        back={{ href: "/admin/payments", label: "Back to Payments & Revenue" }}
      />
    );

  const net = txn.amount * 0.961;

  return (
    <div className="space-y-6">
      <BackLink href="/admin/payments" label="Back to Payments & Revenue" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">Transaction #{txn.id}</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Processed {txn.date} · {txn.time.slice(0, 5)} UTC
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => toast.success(`Receipt for #${txn.id} downloaded`)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-4 text-sm font-medium text-ink hover:bg-[#f8fafc]"
          >
            <DownloadIcon className="size-4" />
            Download Receipt
          </button>
          {txn.status !== "Refunded" ? (
            <button
              type="button"
              onClick={() => setRefundOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#fecdd3] bg-white px-4 text-sm font-medium text-[#e11d48] hover:bg-[#fff1f2]"
            >
              <RotateCcwIcon className="size-4" />
              Issue Refund
            </button>
          ) : null}
        </div>
      </div>

      <section className="grid divide-y divide-[#eef0f4] rounded-lg bg-white py-1 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        <div className="space-y-1 px-4 py-3">
          <p className="text-[11px] font-semibold tracking-wider text-ink-muted">
            TOTAL PAID
          </p>
          <p className="text-[32px] leading-10 font-bold text-ink">
            {formatUSD(txn.amount)}
          </p>
          <p className="text-xs text-ink-muted">USD Gross</p>
        </div>
        <Metric
          label="PAYMENT METHOD"
          value={
            <>
              <CreditCardIcon className="size-4 text-brand" />
              {txn.method}
            </>
          }
          hint={txn.methodExpiry}
        />
        <Metric label="PAYMENT DATE" value={txn.date} hint={txn.time} />
        <Metric
          label="STATUS"
          value={
            <>
              <CircleCheckIcon
                className={
                  txn.status === "Refunded"
                    ? "size-4 text-[#e11d48]"
                    : txn.status === "Pending"
                      ? "size-4 text-[#d97706]"
                      : "size-4 text-brand"
                }
              />
              {txn.status}
            </>
          }
          hint={`Net Payout: ${formatUSD(txn.status === "Refunded" ? 0 : net)}`}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="h-fit overflow-hidden rounded-lg bg-white">
          <div className="flex items-center justify-between bg-[#f2f4f6] px-6 py-4">
            <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
              <ReceiptTextIcon className="size-5 text-brand" />
              Payment Breakdown
            </h2>
            <span className="text-[11px] font-semibold text-ink-muted">
              USD ($)
            </span>
          </div>
          <div className="p-6">
            <dl className="overflow-hidden rounded-lg border border-[#eef0f4] text-sm">
              {txn.breakdown.map((b, i) => (
                <div
                  key={b.label}
                  className={
                    i % 2
                      ? "flex justify-between bg-white px-4 py-4"
                      : "flex justify-between bg-[#f9fafb] px-4 py-4"
                  }
                >
                  <dt className="text-ink-muted">{b.label}</dt>
                  <dd className="font-medium text-ink">
                    {formatUSD(b.amount)}
                  </dd>
                </div>
              ))}
              <div className="flex justify-between border-t border-[#eef0f4] bg-[#f9fafb] px-4 py-4">
                <dt className="text-ink-muted">Total Due USD</dt>
                <dd className="font-semibold text-ink">
                  {formatUSD(txn.amount)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="h-fit overflow-hidden rounded-lg bg-white">
          <h2 className="flex items-center gap-2 bg-[#f2f4f6] px-6 py-4 text-base font-semibold text-ink">
            <UserRoundIcon className="size-5 text-brand" />
            Customer Details
          </h2>
          <div className="flex items-center gap-3.5 px-5 pt-6">
            <span className="grid size-[43px] place-items-center rounded-md bg-brand text-xl font-semibold text-white">
              {initials(txn.customerName)}
            </span>
            <div>
              <p className="text-base font-semibold text-ink">
                {txn.customerName}
              </p>
              <p className="text-xs font-medium text-brand">{txn.kennel}</p>
              <p className="text-xs text-ink-muted">ID: {txn.customerId}</p>
            </div>
          </div>
          <dl className="space-y-2 px-5 pt-5 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-[#f2f4f6] px-2 py-2">
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <MailIcon className="size-3.5" />
                Email
              </dt>
              <dd className="text-[13px] font-medium break-all text-ink">
                {txn.customerEmail}
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-[#f2f4f6] px-2 py-2">
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <PhoneIcon className="size-3.5" />
                Phone
              </dt>
              <dd className="text-[13px] font-medium text-ink">
                {txn.customerPhone}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <Dialog open={refundOpen} onOpenChange={setRefundOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle className="text-lg font-semibold text-ink">
            Issue a full refund?
          </DialogTitle>
          <DialogDescription className="text-sm text-ink-muted">
            {formatUSD(txn.amount)} will be returned to {txn.customerName}
            &apos;s {txn.method}.
          </DialogDescription>
          <div className="flex justify-end gap-3">
            <DialogClose className="h-10 rounded-lg border border-[#e5e7eb] px-4 text-xs font-medium text-black hover:bg-[#f8f8f8]">
              Cancel
            </DialogClose>
            <button
              type="button"
              onClick={() => {
                setTxn({ ...txn, status: "Refunded" });
                setRefundOpen(false);
                toast.success("Refund issued");
              }}
              className="h-10 rounded-lg bg-[#e11d48] px-5 text-xs font-medium text-white hover:bg-[#be123c]"
            >
              Refund {formatUSD(txn.amount)}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
