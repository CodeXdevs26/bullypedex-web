"use client";

import {
  CheckIcon,
  CircleUserRoundIcon,
  FileTextIcon,
  InfoIcon,
  MapPinCheckIcon,
  SquarePenIcon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  type AdminRegistration,
  formatUSD,
  type RegistrationDocument,
} from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import {
  ApproveDialog,
  ConfirmDeleteDialog,
  RejectDialog,
  RequestCorrectionDialog,
} from "./registration-dialogs";
import { useRegistrations } from "./store";
import { BackLink, RegistryPill } from "./table-kit";

export function Card({
  title,
  icon,
  action,
  children,
  className,
}: {
  title: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-xl border border-[#eef0f4] bg-white p-6",
        className,
      )}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-ink uppercase">
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <p className="text-xs font-medium tracking-wide text-[#94a3b8] uppercase">
        {label}
      </p>
      <div className="text-sm font-medium text-ink">{children}</div>
    </div>
  );
}

const btn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors";

export function RegistrationDetail({ id }: { id: string }) {
  const router = useRouter();
  const { list, update, remove } = useRegistrations();
  const reg = list.find((r) => r.id === id);
  const [modal, setModal] = React.useState<
    "correction" | "approve" | "reject" | "delete" | null
  >(null);
  const [preview, setPreview] = React.useState<RegistrationDocument | null>(
    null,
  );
  const [notes, setNotes] = React.useState("");

  if (!reg)
    return (
      <MissingRecord
        what="Registration"
        back={{ href: "/admin/registrations", label: "Back to Registrations" }}
      />
    );

  const reviewable =
    reg.status === "Under Review" || reg.status === "Submitted";
  const approved = reg.status === "Approved" || reg.status === "Completed";
  const close = (o: boolean) => !o && setModal(null);

  return (
    <div className="space-y-6">
      <BackLink href="/admin/registrations" label="Back to Registrations" />

      <div className="-mt-1 flex flex-col gap-4 border-b border-[#e5e7eb] pb-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-ink">Registration Details</h1>
          <RegistryPill square status={reg.status} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {reviewable ? (
            <>
              <button
                type="button"
                onClick={() => setModal("approve")}
                className={cn(
                  btn,
                  "min-w-[113px] bg-[#059669] text-white hover:bg-[#047857]",
                )}
              >
                <CheckIcon className="size-4" />
                Approve
              </button>
              <button
                type="button"
                onClick={() => setModal("reject")}
                className={cn(
                  btn,
                  "h-[38px] min-w-[100px] border border-[#fecdd3] bg-white text-[#e11d48] hover:bg-[#fff1f2]",
                )}
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => setModal("correction")}
                className={cn(
                  btn,
                  "h-[38px] border border-[#d9d2ff] bg-white text-brand hover:bg-lavender-soft",
                )}
              >
                <SquarePenIcon className="size-4" />
                Request Correction
              </button>
            </>
          ) : null}
          {reg.status === "Added by Admin" ? (
            <>
              <button
                type="button"
                onClick={() => setModal("delete")}
                className={cn(
                  btn,
                  "bg-[#ba1a1a] text-white hover:bg-[#a01616]",
                )}
              >
                Delete
              </button>
              <Link
                href={`/admin/registrations/${reg.id}/edit`}
                className={cn(
                  btn,
                  "h-[38px] min-w-[74px] border border-[#d9d2ff] bg-white text-brand hover:bg-lavender-soft",
                )}
              >
                <SquarePenIcon className="size-4" />
                Edit
              </Link>
            </>
          ) : null}
          {approved ? (
            <>
              <Link
                href={`/admin/registrations/${reg.id}/pedigree`}
                className={cn(
                  btn,
                  "h-[38px] border border-[#d9d2ff] bg-white text-brand hover:bg-lavender-soft",
                )}
              >
                View Pedigree
              </Link>
              <Link
                href={`/admin/registrations/${reg.id}/progress`}
                className={cn(btn, "bg-brand text-white hover:bg-brand-hover")}
              >
                Registration Progress
              </Link>
            </>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[629fr_468fr]">
        <div className="space-y-6">
          <ApplicantCard reg={reg} />
          <DocumentsCard reg={reg} onView={setPreview} />
        </div>
        <div className="space-y-6">
          <DogCard reg={reg} />
          <PhotosCard reg={reg} />
        </div>
      </div>

      {reg.status === "Correction Required" && reg.correction ? (
        <CorrectionNoticeCard reg={reg} />
      ) : (
        <Card title="Review Notes">
          <div className="relative">
            <textarea
              value={notes}
              maxLength={500}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Add your notes here..."
              className="h-[106px] w-full resize-none rounded-lg border border-[#e2e8f0] bg-white p-3 text-sm text-ink outline-none placeholder:text-[#94a3b8] focus:border-brand"
            />
            <span className="absolute right-3 bottom-3 text-xs text-[#94a3b8]">
              {notes.length}/500
            </span>
          </div>
        </Card>
      )}

      <RequestCorrectionDialog
        open={modal === "correction"}
        onOpenChange={close}
        registration={reg}
        onSubmit={(notice) => {
          update(reg.id, { status: "Correction Required", correction: notice });
          setModal(null);
          toast.success("Correction request sent to the applicant");
        }}
      />
      <ApproveDialog
        open={modal === "approve"}
        onOpenChange={(o) => {
          if (o) return;
          // closing after the "approved" step still keeps the approval
          if (reviewable) {
            update(reg.id, {
              status: "Approved",
              progress: Math.max(reg.progress, 2),
            });
            toast.success(`${reg.dogName}'s registration approved`);
          }
          setModal(null);
        }}
        registration={reg}
        onAssign={(bpkcId) => {
          update(reg.id, {
            status: "Approved",
            bpkcId,
            progress: Math.max(reg.progress, 5),
          });
          setModal(null);
          toast.success(`Approved and assigned ${bpkcId}`);
        }}
      />
      <RejectDialog
        open={modal === "reject"}
        onOpenChange={close}
        onReject={() => {
          update(reg.id, { status: "Rejected" });
          setModal(null);
          toast.error(`${reg.dogName}'s registration was rejected`);
        }}
      />
      <ConfirmDeleteDialog
        open={modal === "delete"}
        onOpenChange={close}
        title="Delete registration?"
        description={`${reg.dogName}'s registration will be permanently removed.`}
        onConfirm={() => {
          remove(reg.id);
          toast.success("Registration deleted");
          router.push("/admin/registrations");
        }}
      />
      <DocumentPreview doc={preview} onClose={() => setPreview(null)} />
    </div>
  );
}

function ApplicantCard({ reg }: { reg: AdminRegistration }) {
  return (
    <Card
      title="Applicant / Owner Information"
      icon={<CircleUserRoundIcon className="size-4 text-[#94a3b8]" />}
      action={
        <span className="inline-flex h-[23px] items-center rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 text-[11px] font-medium text-[#059669]">
          {reg.status === "Added by Admin"
            ? "Paid"
            : `Paid · ${formatUSD(reg.amount)}`}
        </span>
      }
    >
      <div className="space-y-5">
        <Field label="Owner Name">{reg.ownerName}</Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email">
            <span className="break-all">{reg.ownerEmail}</span>
          </Field>
          <Field label="Phone">{reg.ownerPhone}</Field>
        </div>
        <Field label="Mailing Address">{reg.mailingAddress}</Field>
        <p className="flex items-center gap-2 rounded-lg border border-[#c7d2fe] bg-[#eef2ff] px-3 py-3 text-xs text-brand">
          <MapPinCheckIcon className="size-4 shrink-0" />
          Mailing address verified for physical paperwork shipment
        </p>
      </div>
    </Card>
  );
}

function DogCard({ reg }: { reg: AdminRegistration }) {
  return (
    <Card
      title="Dog Information"
      icon={<InfoIcon className="size-4 text-[#94a3b8]" />}
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        <Field label="Registered Dog Name">
          {reg.dogName}
          <p className="mt-0.5 text-[11px] font-normal text-ink-muted">
            Call Name: {reg.callName}
          </p>
        </Field>
        <Field label="Breed">{reg.breed}</Field>
        <Field label="Sex">{reg.sex}</Field>
        <Field label="Date of Birth">{reg.dateOfBirth}</Field>
        <Field label="Color & Pattern">{reg.color}</Field>
        <Field label="Microchip Identification">
          <span className="text-xs">{reg.microchip}</span>
        </Field>
      </div>
      <p className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#eef0f4] pt-4 text-xs">
        <span className="font-medium text-[#94a3b8] uppercase">Package</span>
        <span className="font-medium text-brand">
          {reg.type} Package ({formatUSD(reg.amount)} - Paid)
        </span>
      </p>
    </Card>
  );
}

function DocumentsCard({
  reg,
  onView,
}: {
  reg: AdminRegistration;
  onView: (d: RegistrationDocument) => void;
}) {
  return (
    <Card title="Submitted Documents">
      <ul className="space-y-3">
        {reg.documents.map((d) => (
          <li
            key={d.name}
            className="flex items-center gap-3 rounded-lg border border-[#eef0f4] bg-[#f8fafc] px-3 py-3"
          >
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-lg text-xs font-semibold",
                d.kind === "PDF"
                  ? "bg-[#fff1f2] text-[#e11d48]"
                  : "bg-lavender text-brand",
              )}
            >
              {d.kind}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink">
                {d.name}
              </span>
              <span className="block text-xs text-[#94a3b8]">{d.label}</span>
            </span>
            <button
              type="button"
              onClick={() => onView(d)}
              className="text-xs font-medium text-brand hover:underline"
            >
              View
            </button>
            <button
              type="button"
              onClick={() => toast.success(`Downloading ${d.name}`)}
              className="text-xs font-medium text-ink-muted hover:text-ink"
            >
              Download
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function PhotosCard({ reg }: { reg: AdminRegistration }) {
  return (
    <Card title="Dog Photos (Mandatory 3-Photo)">
      <div className="grid grid-cols-3 gap-3">
        {reg.photos.map((p) => (
          <figure key={p.title} className="space-y-2">
            <Image
              src={p.src}
              alt={`${reg.dogName} — ${p.title}`}
              width={258}
              height={144}
              className="aspect-[129/72] w-full rounded-lg object-cover"
            />
            <figcaption>
              <span className="block text-xs font-medium text-ink">
                {p.title}
              </span>
              <span className="block text-[10px] text-[#94a3b8]">
                {p.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Card>
  );
}

/** Figma "Correction Required" state (44545:5523): read-only copy of the notice sent to the customer. */
function CorrectionNoticeCard({ reg }: { reg: AdminRegistration }) {
  const c = reg.correction;
  if (!c) return null;
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-ink">
        Request Application Correction / Issue Action Notice
      </h2>
      <div className="space-y-3 rounded-xl border border-[#eef0f4] bg-white p-4">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink uppercase">
          <span className="grid size-4 place-items-center rounded-full bg-brand text-[10px] text-white">
            1
          </span>
          Correction Category / Quick Preset
        </p>
        <p className="flex h-10 items-center gap-2.5 rounded-lg border border-brand bg-[#eef2ff] px-3 text-xs font-medium text-[#312e81] sm:max-w-[540px]">
          <span className="grid size-3.5 place-items-center rounded-full border-2 border-[#0075ff]">
            <span className="size-1.5 rounded-full bg-[#0075ff]" />
          </span>
          {c.category}
        </p>
      </div>
      <div className="space-y-3 rounded-xl border border-[#eef0f4] bg-white p-4">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink uppercase">
          <span className="grid size-4 place-items-center rounded-full bg-brand text-[10px] text-white">
            2
          </span>
          Customer Notice &amp; Message
        </p>
        <div className="space-y-1.5">
          <p className="text-xs text-ink-muted">
            Notice Headline (Customer Status Title)
          </p>
          <p className="flex h-[38px] items-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 text-sm text-ink">
            {c.headline}
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs text-ink-muted">
            Customer Instructions / Explanation
          </p>
          <p className="min-h-[77px] rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs leading-5 text-ink">
            {c.message}
          </p>
        </div>
      </div>
    </section>
  );
}

function DocumentPreview({
  doc,
  onClose,
}: {
  doc: RegistrationDocument | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!doc} onOpenChange={(o) => !o && onClose()}>
      <DialogContent showCloseButton={false} className="sm:max-w-lg">
        <div className="flex items-center justify-between">
          <DialogTitle className="text-base font-semibold text-ink">
            {doc?.name}
          </DialogTitle>
          <DialogClose
            className="grid size-9 place-items-center rounded-full bg-[#f8f8f8]"
            aria-label="Close"
          >
            <XIcon className="size-4" />
          </DialogClose>
        </div>
        <DialogDescription className="sr-only">
          Document preview
        </DialogDescription>
        <div className="grid aspect-[4/3] place-items-center rounded-lg border border-dashed border-[#e2e8f0] bg-[#f8fafc] text-center text-sm text-ink-muted">
          <div>
            <FileTextIcon className="mx-auto mb-2 size-10 text-[#94a3b8]" />
            {doc?.label} · {doc?.size}
            <p className="text-xs">
              Preview is available once documents are served by the API.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
