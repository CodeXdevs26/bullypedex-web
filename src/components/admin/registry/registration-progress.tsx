"use client";

import { CheckIcon, LockKeyholeOpenIcon } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { REGISTRATION_PROGRESS_STEPS } from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import { useRegistrations } from "./store";
import { BackLink } from "./table-kit";

/** Figma "progress" (44545:15507): vertical timeline of the registration fulfilment steps. */
export function RegistrationProgress({ id }: { id: string }) {
  const { list, update } = useRegistrations();
  const reg = list.find((r) => r.id === id);
  if (!reg)
    return (
      <MissingRecord
        what="Registration"
        back={{ href: "/admin/registrations", label: "Back to Registrations" }}
      />
    );

  const blocked =
    reg.status === "Rejected" || reg.status === "Correction Required";

  const advance = (index: number) => {
    const step = REGISTRATION_PROGRESS_STEPS[index];
    const patch: Parameters<typeof update>[1] = { progress: index };
    if (
      index >= 2 &&
      (reg.status === "Under Review" || reg.status === "Submitted")
    )
      patch.status = "Approved";
    if (index === REGISTRATION_PROGRESS_STEPS.length - 1)
      patch.status = "Completed";
    update(reg.id, patch);
    toast.success(`${step.title} — ${reg.dogName}`);
  };

  const outlined =
    "inline-flex h-[29px] items-center rounded-md border border-[#8b5cf6] px-3.5 text-[13px] font-semibold whitespace-nowrap text-brand transition-colors";

  return (
    <div>
      <BackLink
        href={`/admin/registrations/${reg.id}`}
        label="Back to Registrations"
      />
      <div className="mt-5">
        <h1 className="text-2xl font-bold text-[#0f172a]">
          Registration Progress
        </h1>
        <p className="mt-1 text-sm font-semibold tracking-wide text-[#1e40af]">
          #{reg.number}
        </p>
      </div>

      <ol className="relative mt-6">
        {REGISTRATION_PROGRESS_STEPS.map((step, i) => {
          const done = i <= reg.progress;
          const next = i === reg.progress + 1;
          const last = i === REGISTRATION_PROGRESS_STEPS.length - 1;
          const actionHref =
            i <= 2 && !(next && i === 2)
              ? `/admin/registrations/${reg.id}`
              : null;
          return (
            <li key={step.title} className="relative flex gap-3 pb-7 last:pb-0">
              {last ? null : (
                <span
                  className={cn(
                    "absolute top-[37px] left-[17px] h-[calc(100%-38px)] w-0.5",
                    i < reg.progress && i < 2 ? "bg-[#16a34a]" : "bg-[#cbd5e1]",
                  )}
                />
              )}
              <span
                className={cn(
                  "relative z-10 grid size-9 shrink-0 place-items-center rounded-full shadow-[0_0_0_3px_#fff]",
                  done ? "bg-brand text-white" : "bg-[#eef2f7] text-[#64748b]",
                )}
              >
                {done ? (
                  <CheckIcon className="size-4" strokeWidth={2.5} />
                ) : (
                  <LockKeyholeOpenIcon className="size-3.5" />
                )}
              </span>
              <div className="flex min-h-9 min-w-0 flex-1 flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-ink">{step.title}</p>
                  {i === 0 ? (
                    <p className="text-xs text-[#94a3b8]">{reg.submitted}</p>
                  ) : null}
                  {step.hint && i === 1 ? (
                    <p className="text-xs text-[#94a3b8]">{step.hint}</p>
                  ) : null}
                </div>
                {i === 0 ? (
                  <Link
                    href={`/admin/registrations/${reg.id}`}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    {step.action}
                  </Link>
                ) : actionHref && (done || next) ? (
                  <Link
                    href={actionHref}
                    className={cn(outlined, "hover:bg-lavender-soft")}
                  >
                    {step.action}
                  </Link>
                ) : next && !blocked ? (
                  <button
                    type="button"
                    onClick={() => advance(i)}
                    className={cn(outlined, "hover:bg-lavender-soft")}
                  >
                    {step.action}
                  </button>
                ) : (
                  <span
                    aria-disabled
                    title={
                      done ? "Completed" : "Complete the previous step first"
                    }
                    className={cn(outlined, !done && "opacity-50")}
                  >
                    {step.action}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {blocked ? (
        <p className="mt-6 max-w-3xl rounded-lg border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm text-[#b91c1c]">
          This registration is {reg.status.toLowerCase()}; progress resumes once
          it is approved.
        </p>
      ) : null}
    </div>
  );
}
