"use client";

import { CirclePlusIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { DataTable, Td, Tr } from "@/components/admin/ui";
import { RESOURCE_CONTENT_TYPES } from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import { ConfirmDeleteDialog } from "./registration-dialogs";
import { useResources } from "./store";
import {
  BackLink,
  EmptyRow,
  FilterSelect,
  ListTh,
  RegistryPill,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

/** Figma "Resources Management" (44552:43740). */
export function ResourcesTable() {
  const { list, remove } = useResources();
  const [status, setStatus] = React.useState("all");
  const [type, setType] = React.useState("all");
  const [q, setQ] = React.useState("");
  const [deleting, setDeleting] = React.useState<string | null>(null);

  const s = q.trim().toLowerCase();
  const filtered = list.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (type === "all" || r.contentType === type) &&
      (!s ||
        [r.title, r.summary, r.category].some((v) =>
          v.toLowerCase().includes(s),
        )),
  );
  const paged = usePaged(filtered);
  const target = list.find((r) => r.id === deleting);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-ink sm:text-[32px] sm:leading-10">
        Resources Management
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { label: "TOTAL RESOURCES", value: list.length },
          {
            label: "PUBLISHED",
            value: list.filter((r) => r.status === "Published").length,
          },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-[#eef0f4] bg-white p-6"
          >
            <p className="text-[11px] font-semibold tracking-wider text-ink-muted">
              {c.label}
            </p>
            <p className="mt-3 text-[32px] leading-10 font-bold text-ink">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-3">
          <FilterSelect
            value={status}
            onChange={setStatus}
            options={["Published", "Unpublished"]}
          />
          <FilterSelect
            value={type}
            onChange={setType}
            options={RESOURCE_CONTENT_TYPES}
            allLabel="All Content Types"
            className="min-w-[168px]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SearchField
            value={q}
            onChange={setQ}
            placeholder="Search Resources..."
            className="w-full sm:w-72"
          />
          <Link
            href="/admin/resources/new"
            className="inline-flex h-[30px] items-center gap-1.5 rounded-[4px] bg-brand px-3 text-[13px] font-semibold text-white hover:bg-brand-hover"
          >
            <CirclePlusIcon className="size-4" />
            Add Resources
          </Link>
        </div>
      </div>

      <TableCard>
        <DataTable className="[&_table]:min-w-[960px]">
          <thead className="bg-[#f8fafc]">
            <tr className="border-b border-[#eef0f4]">
              <ListTh className="pl-[52px] text-left">Title Resource</ListTh>
              <ListTh>Category</ListTh>
              <ListTh>Published Date</ListTh>
              <ListTh>Status</ListTh>
              <ListTh>Actions</ListTh>
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((r) => (
              <Tr key={r.id}>
                <Td className="max-w-[300px] py-3">
                  <Link
                    href={`/admin/resources/${r.id}`}
                    className="group block"
                  >
                    <span className="block truncate text-sm font-medium text-ink group-hover:text-brand">
                      {r.title}
                    </span>
                    <span className="block truncate text-xs text-ink-muted">
                      {r.summary}
                    </span>
                  </Link>
                </Td>
                <Td className="text-center">
                  <span className="inline-flex h-[22px] items-center rounded-full bg-[#e6e8ea] px-2.5 text-[11px] font-semibold whitespace-nowrap text-ink">
                    {r.category}
                  </span>
                </Td>
                <Td
                  className={cn(
                    "text-center whitespace-nowrap",
                    r.publishedDate ? "text-base text-brand" : "text-base",
                  )}
                >
                  {r.publishedDate ?? "— (Unpublished)"}
                </Td>
                <Td className="text-center">
                  <RegistryPill square status={r.status} />
                </Td>
                <Td className="text-center">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold">
                    <Link
                      href={`/admin/resources/${r.id}`}
                      className="text-brand hover:underline"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleting(r.id)}
                      className="text-[#ba1a1a] hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
            {paged.pageItems.length === 0 ? <EmptyRow colSpan={5} /> : null}
          </tbody>
        </DataTable>
        <TablePager {...paged} />
      </TableCard>

      <ConfirmDeleteDialog
        open={!!target}
        onOpenChange={(o) => !o && setDeleting(null)}
        title="Delete resource?"
        description={`“${target?.title ?? ""}” will be removed from the resources library.`}
        onConfirm={() => {
          if (target) remove(target.id);
          setDeleting(null);
          toast.success("Resource deleted");
        }}
      />
    </div>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Figma resource preview (44552:45532). */
export function ResourceDetail({ id }: { id: string }) {
  const { list, update } = useResources();
  const res = list.find((r) => r.id === id);
  const [active, setActive] = React.useState(0);
  if (!res)
    return (
      <MissingRecord
        what="Resource"
        back={{ href: "/admin/resources", label: "Back to Resources List" }}
      />
    );

  const published = res.status === "Published";

  return (
    <div className="space-y-6">
      <BackLink href="/admin/resources" label="Back to Resources List" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="font-antonio text-3xl font-bold text-[#141b2b] sm:text-[40px] sm:leading-[48px]">
          {res.title}
        </h1>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-[22px] items-center rounded-md bg-[#e6e8ea] px-2.5 text-[11px] font-medium text-ink">
            {res.category}
          </span>
          <RegistryPill status={res.status} />
        </div>
      </div>

      <Image
        src={res.image}
        alt=""
        width={1121}
        height={541}
        className="!mt-[50px] aspect-[997/482] w-full object-cover"
        priority
      />

      <div className="!mt-[52px] grid gap-8 lg:grid-cols-[1fr_243px]">
        <article className="space-y-8 font-jakarta">
          {res.sections.map((s, i) => (
            <section
              key={s.heading}
              id={slug(s.heading)}
              className="scroll-mt-24 space-y-3"
            >
              <h2 className="text-xl font-bold text-[#141b2b]">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p
                  key={p}
                  className={cn(
                    "text-base leading-6",
                    i === 0 ? "text-ink-muted" : "text-[#474554]",
                  )}
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
        <aside className="h-fit rounded-lg border border-[#c7c4d8]/60 bg-white p-3.5 lg:sticky lg:top-24">
          <p className="text-sm font-semibold tracking-wide text-[#141b2b]">
            IN THIS GUIDE
          </p>
          <ul className="mt-3 space-y-1">
            {res.sections.map((s, i) => (
              <li key={s.heading}>
                <a
                  href={`#${slug(s.heading)}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "block truncate border-l-2 py-0.5 pl-3 text-sm",
                    i === active
                      ? "border-[#4526bf] font-jakarta font-semibold text-[#4526bf]"
                      : "border-transparent text-ink-muted hover:text-ink",
                  )}
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link
          href="/admin/resources"
          className="inline-flex h-10 items-center px-4 text-base font-medium text-ink-muted hover:text-ink"
        >
          Cancel
        </Link>
        <button
          type="button"
          onClick={() => {
            update(res.id, {
              status: published ? "Unpublished" : "Published",
              publishedDate: published
                ? null
                : new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  }),
            });
            toast.success(
              published ? "Resource unpublished" : "Resource published",
            );
          }}
          className="inline-flex h-11 items-center rounded-lg border border-[#d9d2ff] bg-white px-5 text-base font-medium text-brand hover:bg-lavender-soft"
        >
          {published ? "Unpublish" : "Publish"}
        </button>
        <Link
          href={`/admin/resources/${res.id}/edit`}
          className="inline-flex h-11 items-center rounded-md bg-brand px-5 text-base font-medium text-white hover:bg-brand-hover"
        >
          Edit Resources
        </Link>
      </div>
    </div>
  );
}
