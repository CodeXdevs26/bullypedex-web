"use client";

import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { AdminPageHeader, DataTable, Td, Tr } from "@/components/admin/ui";
import { avatarForEmail } from "@/lib/mock/admin";

import { usePedigree } from "./store";
import {
  EmptyRow,
  FilterSelect,
  ListTh,
  OwnerCell,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

/** Figma admin p21 "Pedigree Database". */
export function PedigreeTable() {
  const [status, setStatus] = React.useState("all");
  const [q, setQ] = React.useState("");
  const { list: rows } = usePedigree();

  const s = q.trim().toLowerCase();
  const filtered = rows.filter(
    (p) =>
      (status === "all" ||
        (status === "Verified" ? !!p.verifiedAt : !p.verifiedAt)) &&
      (!s ||
        [p.bpkcId, p.name, p.ownerName, p.ownerEmail].some((v) =>
          v.toLowerCase().includes(s),
        )),
  );
  const paged = usePaged(filtered);

  return (
    <div className="-mt-1">
      <AdminPageHeader
        size="md"
        title="Pedigree Database"
        description="Review and process dog registration applications."
      />
      <div className="-mt-1.5 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <FilterSelect
            value={status}
            onChange={setStatus}
            options={["Verified", "Not Verified"]}
          />
          <SearchField
            value={q}
            onChange={setQ}
            placeholder="Search by Bkpc, email,name"
            className="sm:w-64"
          />
        </div>
        <Link
          href="/admin/pedigree/new"
          className="inline-flex h-[34px] items-center rounded-md bg-brand px-3 text-sm font-medium text-white hover:bg-brand-hover"
        >
          Add Dog
        </Link>
      </div>
      <TableCard>
        <DataTable className="[&_table]:min-w-[860px]">
          <thead className="bg-[#f8fafc]">
            <tr className="border-b border-[#eef0f4]">
              <ListTh>Pedigree</ListTh>
              <ListTh className="text-left">Owner</ListTh>
              <ListTh>More Information</ListTh>
              <ListTh>Actions</ListTh>
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((p) => (
              <Tr key={p.id}>
                <Td className="py-4 pl-[76px]">
                  <Link
                    href={`/admin/pedigree/${p.id}`}
                    className="group flex items-center gap-1.5 leading-tight text-ink"
                  >
                    <Image
                      src={p.photo}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 shrink-0 rounded-full object-cover"
                    />
                    <span>
                      <span className="block text-[10px]">{p.bpkcId}</span>
                      <span className="block text-xs font-semibold group-hover:text-brand">
                        {p.name}
                      </span>
                      <span className="block text-[10px]">{p.breed}</span>
                    </span>
                  </Link>
                </Td>
                <Td>
                  <OwnerCell
                    name={p.ownerName}
                    email={p.ownerEmail}
                    avatar={avatarForEmail(p.ownerEmail)}
                  />
                </Td>
                <Td className="text-center text-xs">
                  <dl className="space-y-1.5">
                    <div>
                      <dt className="text-ink-muted uppercase">
                        Registered At
                      </dt>
                      <dd className="text-ink">{p.registeredAt}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted uppercase">Verified At</dt>
                      <dd className="text-ink">
                        {p.verifiedAt ?? "Not Verified"}
                      </dd>
                    </div>
                  </dl>
                </Td>
                <Td className="text-center">
                  <Link
                    href={`/admin/pedigree/${p.id}`}
                    className="inline-flex h-[30px] items-center justify-center gap-1.5 rounded-[4px] bg-brand px-4 text-xs font-medium text-white hover:bg-brand-hover"
                  >
                    <EyeIcon className="size-3.5" />
                    View Pedigree
                  </Link>
                </Td>
              </Tr>
            ))}
            {paged.pageItems.length === 0 ? <EmptyRow colSpan={4} /> : null}
          </tbody>
        </DataTable>
        <TablePager {...paged} />
      </TableCard>
    </div>
  );
}
