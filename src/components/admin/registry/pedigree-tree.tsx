import { BadgeCheckIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { findPedigree } from "@/lib/mock/admin";
import { findDog } from "@/lib/mock/core";

import { BackLink } from "./table-kit";

type Ancestor = { name: string; bpkc: string; photo: string; href?: string };

const FALLBACK: Ancestor[] = [
  { name: "Titan's King", bpkc: "BPKC #BP-102", photo: "/doggo-2.jpg" },
  { name: "Lady Storm", bpkc: "BPKC #BP-103", photo: "/doggo-3.jpg" },
];

function resolve(
  id: string | undefined,
  fallbackIndex: 0 | 1,
): Ancestor & { sireId?: string; damId?: string } {
  const dog = id ? (findDog(id) ?? findPedigree(id)) : undefined;
  if (!dog) return FALLBACK[fallbackIndex];
  return {
    name: dog.name,
    bpkc: `BPKC #${dog.bpkcId.replace("BPKC-", "")}`,
    photo: dog.photo,
    href: `/admin/pedigree/${dog.id}`,
    sireId: dog.sireId,
    damId: dog.damId,
  };
}

const box = "rounded-xl border-[3px] border-[#c084fc] bg-white";

function Linked({
  a,
  className,
  children,
}: {
  a: Ancestor;
  className: string;
  children: React.ReactNode;
}) {
  return a.href ? (
    <Link
      href={a.href}
      className={`${className} transition-shadow hover:shadow-md`}
    >
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

function SmallBox({ a, size }: { a: Ancestor; size: "md" | "sm" }) {
  const img = size === "md" ? 68 : 44;
  return (
    <Linked
      a={a}
      className={`${box} flex items-center gap-3 p-2 ${size === "md" ? "h-[92px] w-[288px]" : "h-[64px] w-[330px]"}`}
    >
      <Image
        src={a.photo}
        alt={a.name}
        width={img}
        height={img}
        className="shrink-0 rounded-lg object-cover"
        style={{ width: img, height: img }}
      />
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold text-ink uppercase">
          {a.name}
        </span>
        <span className="block text-[15px] text-[#99a1af]">{a.bpkc}</span>
      </span>
    </Linked>
  );
}

function Branch({
  label,
  parent,
}: {
  label: "Sire" | "Dam";
  parent: ReturnType<typeof resolve>;
}) {
  const gps = [resolve(parent.sireId, 0), resolve(parent.damId, 1)];
  return (
    <div className="flex items-center gap-4">
      <Linked
        a={parent}
        className={`${box} relative flex w-[182px] shrink-0 flex-col items-center gap-3 px-3 pt-5 pb-4`}
      >
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-[17px] font-semibold tracking-wide text-white uppercase shadow">
          {label}
        </span>
        <Image
          src={parent.photo}
          alt={parent.name}
          width={142}
          height={142}
          className="aspect-square w-full rounded-xl object-cover"
        />
        <span className="text-center text-[15px] font-semibold text-ink uppercase">
          {parent.name}
        </span>
      </Linked>
      <div className="flex flex-col gap-10">
        {gps.map((gp, i) => {
          const ggps = [resolve(gp.sireId, 0), resolve(gp.damId, 1)];
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed sire/dam slots
            <div key={i} className="flex items-center">
              <SmallBox a={gp} size="md" />
              <span className="h-[3px] w-3 bg-[#c084fc]" />
              <span className="h-[76px] w-3 rounded-l-sm border-y-[3px] border-l-[3px] border-[#c084fc]" />
              <div className="flex flex-col gap-3">
                {ggps.map((g, j) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed sire/dam slots
                  <SmallBox key={j} a={g} size="sm" />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export type PedigreeSubject = {
  name: string;
  bpkcId: string;
  sex: string;
  color: string;
  photo: string;
  verified?: boolean;
  sireId?: string;
  damId?: string;
};

/** Figma "View Pedigree" (44544:31297 / 44638:10400). */
export function PedigreeView({
  title = "View Pedigree",
  subject,
  back,
  footer,
}: {
  title?: string;
  subject: PedigreeSubject;
  back: { href: string; label: string };
  footer?: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <BackLink href={back.href} label={back.label} />
      <h1 className="-mt-1 border-b border-[#e5e7eb] pb-2 text-2xl font-bold text-ink">
        {title}
      </h1>

      <section>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <Image
            src={subject.photo}
            alt={subject.name}
            width={236}
            height={214}
            className="h-[200px] w-full rounded-xl object-cover sm:h-[214px] sm:w-[236px]"
          />
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              {subject.name}
            </h2>
            {subject.verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 text-xs font-medium text-brand">
                <BadgeCheckIcon className="size-4" />
                Verified Registration
              </span>
            ) : null}
            <p className="text-sm text-ink-muted">BPKC ID</p>
            <p className="text-2xl font-semibold text-ink">{subject.bpkcId}</p>
            <p className="text-lg text-[#4b5563]">
              {subject.sex} • {subject.color}
            </p>
          </div>
        </div>

        <div className="mt-14 overflow-x-auto pb-2">
          <div className="flex min-w-[860px] flex-col gap-14 pt-4">
            <Branch label="Sire" parent={resolve(subject.sireId, 0)} />
            <Branch label="Dam" parent={resolve(subject.damId, 1)} />
          </div>
        </div>
      </section>

      {footer}
    </div>
  );
}
