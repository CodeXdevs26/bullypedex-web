"use client";

import { PlusIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MpListing } from "@/lib/mock/admin-marketplace";
import { formatMoney } from "@/lib/mock/core";

import {
  EmptyRow,
  FilterSelect,
  MpStatusPill,
  SearchField,
  Segmented,
  TablePager,
  TH_CLASS,
  Thumb,
  usePaged,
} from "./kit";
import {
  addFeatured,
  removeFeatured,
  useMpFeatured,
  useMpListings,
} from "./store";

type Kind = "all" | "dogs" | "stud";
type Row = {
  key: string;
  listing: MpListing;
  date: string;
  status: string;
  href: string;
  featuredId?: string;
};

const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "Under Review", label: "Under Review" },
  { value: "Approved", label: "Approved" },
  { value: "Rejected", label: "Rejected" },
];

/**
 * Dog Listing Applications (44555:69151) and Featured Dogs (44556:80404) — same table layout.
 */
export function ListingsTable({ mode }: { mode: "applications" | "featured" }) {
  const listings = useMpListings();
  const featured = useMpFeatured();
  const [kind, setKind] = React.useState<Kind>("all");
  const [status, setStatus] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [adding, setAdding] = React.useState(false);

  const rows: Row[] =
    mode === "applications"
      ? listings.map((l) => ({
          key: l.id,
          listing: l,
          date: l.submitted,
          status: l.status,
          href: `/admin/marketplace/listings/${l.id}`,
        }))
      : featured.flatMap((f) => {
          const l = listings.find((x) => x.id === f.listingId);
          return l
            ? [
                {
                  key: f.id,
                  listing: l,
                  date: f.requested,
                  status: f.status,
                  href: `/admin/marketplace/featured/${f.id}`,
                  featuredId: f.id,
                },
              ]
            : [];
        });

  const q = query.trim().toLowerCase();
  const filtered = rows.filter(
    (r) =>
      (kind === "all" ||
        (kind === "stud"
          ? r.listing.category === "Stud"
          : r.listing.category !== "Stud")) &&
      (status === "all" || r.status === status) &&
      (!q ||
        `${r.listing.name} ${r.listing.breed} ${r.listing.category}`
          .toLowerCase()
          .includes(q)),
  );
  const paged = usePaged(filtered, 10);
  const reset = () => paged.setPage(1);

  const candidates = listings.filter(
    (l) =>
      l.status === "Approved" && !featured.some((f) => f.listingId === l.id),
  );

  return (
    <div className="mx-auto max-w-[1121px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">
          {mode === "applications"
            ? "Dog Listing Applications"
            : "Featured Dogs"}
        </h1>
        {mode === "featured" ? (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            <PlusIcon className="size-4" /> Add Featured Dog
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
        <FilterSelect
          label="Filter by status"
          value={status}
          onChange={(v) => {
            setStatus(v);
            reset();
          }}
          options={
            mode === "featured" ? STATUS_OPTIONS.slice(0, 3) : STATUS_OPTIONS
          }
        />
        <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#eef0f4] bg-white p-2 sm:flex-row sm:items-center sm:justify-between">
          <Segmented
            value={kind}
            onChange={(v) => {
              setKind(v);
              reset();
            }}
            options={[
              { value: "all", label: "All" },
              { value: "dogs", label: "Dogs" },
              { value: "stud", label: "Stud Service" },
            ]}
          />
          <SearchField
            tone="muted"
            value={query}
            onChange={(v) => {
              setQuery(v);
              reset();
            }}
            placeholder={
              mode === "applications"
                ? "Search application or kennel..."
                : "Search"
            }
            className="sm:w-[320px]"
          />
        </div>
      </div>

      <section className="mt-5 overflow-hidden rounded-xl border border-[#eef0f4] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-[#f8fafc]">
              <tr>
                {[
                  "Dog Name",
                  "Category",
                  "Type",
                  "Price",
                  "Submitted Date",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th key={h} className={TH_CLASS}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.rows.length === 0 ? <EmptyRow colSpan={7} /> : null}
              {paged.rows.map((r) => (
                <tr
                  key={r.key}
                  className="border-t border-[#f1f5f9] hover:bg-[#fafafa]"
                >
                  <td className="px-5 py-[18px]">
                    <Link
                      href={r.href}
                      className="flex items-center gap-3 font-medium text-ink hover:text-brand"
                    >
                      <Thumb src={r.listing.photo} alt={r.listing.name} />
                      <span className="whitespace-nowrap">
                        {r.listing.name}
                      </span>
                    </Link>
                  </td>
                  <td className="px-5 py-[18px] text-ink-muted">
                    {r.listing.category}
                  </td>
                  <td className="px-5 py-[18px] whitespace-nowrap text-ink-muted">
                    {r.listing.breed}
                  </td>
                  <td className="px-5 py-[18px] text-ink-muted">
                    {formatMoney(r.listing.price)}
                  </td>
                  <td className="px-5 py-[18px] whitespace-nowrap text-ink-muted">
                    {r.date}
                  </td>
                  <td className="px-5 py-[18px]">
                    <MpStatusPill status={r.status} />
                  </td>
                  <td className="px-5 py-[18px]">
                    <div className="flex items-center gap-4 font-medium">
                      <Link
                        href={r.href}
                        className="text-brand hover:underline"
                      >
                        View
                      </Link>
                      {r.featuredId && r.status === "Approved" ? (
                        <button
                          type="button"
                          onClick={() => {
                            removeFeatured(r.featuredId as string);
                            toast.success(
                              `${r.listing.name} removed from Featured Dogs.`,
                            );
                          }}
                          className="text-[#ba1a1a] hover:underline"
                        >
                          Remove
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePager {...paged} />
      </section>

      {mode === "featured" ? (
        <AddFeaturedDialog
          open={adding}
          onOpenChange={setAdding}
          candidates={candidates}
        />
      ) : null}
    </div>
  );
}

function AddFeaturedDialog({
  open,
  onOpenChange,
  candidates,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  candidates: MpListing[];
}) {
  const [selected, setSelected] = React.useState("");
  React.useEffect(() => {
    if (open) setSelected("");
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-[520px]">
        <div className="space-y-1">
          <DialogTitle className="text-xl font-semibold text-ink">
            Add Featured Dog
          </DialogTitle>
          <DialogDescription className="text-sm text-ink-muted">
            Choose an approved listing to feature on the marketplace.
          </DialogDescription>
        </div>
        {candidates.length === 0 ? (
          <p className="rounded-lg bg-[#f2f4f6] p-4 text-sm text-ink-muted">
            Every approved listing is already featured.
          </p>
        ) : (
          <ul
            className="max-h-[320px] space-y-2 overflow-y-auto"
            aria-label="Approved listings"
          >
            {candidates.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  aria-pressed={selected === l.id}
                  onClick={() => setSelected(l.id)}
                  className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left ${
                    selected === l.id
                      ? "border-brand bg-lavender-soft"
                      : "border-[#eef0f4] hover:bg-[#fafafa]"
                  }`}
                >
                  <Thumb src={l.photo} alt={l.name} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">
                      {l.name}
                    </span>
                    <span className="block text-xs text-ink-muted">
                      {l.category} · {l.breed}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-brand">
                    {formatMoney(l.price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="h-10 rounded-lg px-4 text-sm font-medium text-ink-muted hover:bg-[#f2f4f6]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!selected}
            onClick={() => {
              const l = candidates.find((x) => x.id === selected);
              addFeatured(selected);
              toast.success(`${l?.name ?? "Listing"} added to Featured Dogs.`);
              onOpenChange(false);
            }}
            className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-50"
          >
            Add to Featured
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
