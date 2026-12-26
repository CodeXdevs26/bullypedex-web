"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

import { AdminPageHeader, DataTable, Td, Tr } from "@/components/admin/ui";
import { avatarForEmail, REGISTRATION_STATUS_FILTERS } from "@/lib/mock/admin";

import { useRegistrations } from "./store";
import {
  EmptyRow,
  FilterSelect,
  ListTh,
  OwnerCell,
  RegistryPill,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

/** Figma admin p8 "Registrations". */
export function RegistrationsTable() {
  const { list } = useRegistrations();
  const [status, setStatus] = React.useState("all");
  const [q, setQ] = React.useState("");

  const s = q.trim().toLowerCase();
  const filtered = list.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (!s ||
        [r.bpkcId, r.number, r.dogName, r.ownerName, r.ownerEmail].some((v) =>
          v.toLowerCase().includes(s),
        )),
  );
  const paged = usePaged(filtered);

  return (
    <div className="-mt-5">
      <AdminPageHeader
        size="md"
        title="Registrations"
        description="Review and process dog registration applications."
      />
      <div className="-mt-1.5 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <FilterSelect
            value={status}
            onChange={setStatus}
            options={REGISTRATION_STATUS_FILTERS}
          />
          <SearchField
            value={q}
            onChange={setQ}
            placeholder="Search by Bkpc, email,name"
            className="sm:w-64"
          />
        </div>
        <Link
          href="/admin/registrations/new"
          className="inline-flex h-[34px] items-center rounded-md bg-brand px-3 text-sm font-medium text-white hover:bg-brand-hover"
        >
          Register Dog
        </Link>
      </div>

      <TableCard>
        <DataTable className="[&_table]:min-w-[900px]">
          <thead className="bg-[#f8fafc]">
            <tr className="border-b border-[#eef0f4]">
              <ListTh>Dog Name</ListTh>
              <ListTh>Owner</ListTh>
              <ListTh className="text-left">Reg Type</ListTh>
              <ListTh className="text-left">Submitted Date</ListTh>
              <ListTh>Status</ListTh>
              <ListTh>Actions</ListTh>
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((r) => (
              <Tr key={r.id}>
                <Td className="py-[11px] pl-8">
                  <Link
                    href={`/admin/registrations/${r.id}`}
                    className="group flex items-center gap-1.5 leading-tight text-ink"
                  >
                    <Image
                      src={r.photo}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 shrink-0 rounded-full object-cover"
                    />
                    <span>
                      <span className="block text-[10px]">{r.bpkcId}</span>
                      <span className="block text-xs font-semibold group-hover:text-brand">
                        {r.dogName}
                      </span>
                      <span className="block text-[10px]">{r.breed}</span>
                    </span>
                  </Link>
                </Td>
                <Td>
                  <OwnerCell
                    name={r.ownerName}
                    email={r.ownerEmail}
                    avatar={avatarForEmail(r.ownerEmail)}
                  />
                </Td>
                <Td>{r.type}</Td>
                <Td className="whitespace-nowrap">{r.submitted}</Td>
                <Td className="text-center">
                  <RegistryPill square status={r.status} />
                </Td>
                <Td className="text-center">
                  <div className="inline-flex items-center gap-4 text-xs font-semibold">
                    <Link
                      href={`/admin/registrations/${r.id}`}
                      className="text-brand hover:underline"
                    >
                      View
                    </Link>
                    {r.status === "Added by Admin" ? (
                      <Link
                        href={`/admin/registrations/${r.id}/edit`}
                        className="text-brand hover:underline"
                      >
                        Edit
                      </Link>
                    ) : null}
                  </div>
                </Td>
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
