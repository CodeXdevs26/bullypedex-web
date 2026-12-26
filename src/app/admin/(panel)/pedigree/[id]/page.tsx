"use client";

import { BadgeCheckIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import { MissingRecord } from "@/components/admin/registry/missing-record";
import { PedigreeView } from "@/components/admin/registry/pedigree-tree";
import { usePedigree } from "@/components/admin/registry/store";

export default function AdminPedigreeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { list, update } = usePedigree();
  const dog = list.find((d) => d.id === id || d.bpkcId === id);
  if (!dog)
    return (
      <MissingRecord
        what="Dog"
        back={{ href: "/admin/pedigree", label: "Back to Pedigree" }}
      />
    );

  return (
    <PedigreeView
      title="Pedigree"
      subject={{ ...dog, verified: !!dog.verifiedAt }}
      back={{ href: "/admin/pedigree", label: "Back to Pedigree" }}
      footer={
        dog.verifiedAt ? (
          <p className="text-center text-sm text-ink-muted">
            Verified {dog.verifiedAt} · Owner: {dog.ownerName}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              update(dog.id, {
                verifiedAt: new Date().toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }),
              });
              toast.success(`${dog.name} verified`);
            }}
            className="flex h-[41px] w-full items-center justify-center gap-2 rounded-lg bg-brand text-sm font-medium text-white hover:bg-brand-hover"
          >
            <BadgeCheckIcon className="size-4" />
            Verify Pedigree
          </button>
        )
      }
    />
  );
}
