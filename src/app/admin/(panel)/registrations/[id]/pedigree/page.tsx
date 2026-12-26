"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { MissingRecord } from "@/components/admin/registry/missing-record";
import { PedigreeView } from "@/components/admin/registry/pedigree-tree";
import { useRegistrations } from "@/components/admin/registry/store";
import { findDog } from "@/lib/mock/core";

export default function AdminRegistrationPedigreePage() {
  const { id } = useParams<{ id: string }>();
  const reg = useRegistrations().list.find((r) => r.id === id);
  if (!reg)
    return (
      <MissingRecord
        what="Registration"
        back={{ href: "/admin/registrations", label: "Back to Registrations" }}
      />
    );
  const dog = reg.dogId ? findDog(reg.dogId) : undefined;

  return (
    <PedigreeView
      subject={{
        name: reg.dogName,
        bpkcId: reg.bpkcId,
        sex: reg.sex,
        color: reg.color,
        photo: reg.photo,
        verified: reg.status === "Approved" || reg.status === "Completed",
        sireId: dog?.sireId,
        damId: dog?.damId,
      }}
      back={{
        href: `/admin/registrations/${reg.id}`,
        label: "Back to Registrations",
      }}
      footer={
        <Link
          href={`/admin/registrations/${reg.id}/progress`}
          className="flex h-[41px] w-full items-center justify-center rounded-lg bg-brand text-sm font-medium text-white hover:bg-brand-hover"
        >
          Registration Progress
        </Link>
      }
    />
  );
}
