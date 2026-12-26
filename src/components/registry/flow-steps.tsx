"use client";

/** Order summary, payment, success and registration-details steps of the registration flow. */
import { CheckIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  findApplication,
  formatUsd,
  orderTotals,
  packageFor,
  REGISTRATION_PROGRESS_STEPS,
  type RegistrationApplication,
  type RegistrationSlug,
} from "@/lib/mock/registry";
import { cn } from "@/lib/utils";
import {
  BackLink,
  FlowHeading,
  FlowShell,
  PrimaryWideButton,
  SuccessBadge,
  SummaryTable,
} from "./flow-ui";
import { PaymentForm } from "./payment-form";
import {
  flowHref,
  type RegistrationState,
  useRegistration,
} from "./registration-store";

const todayLabel = () =>
  new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

/** Order Summary (Figma 44089:16226 / 44090:22778 / 44327:6596). */
export function OrderSummary({ slug }: { slug: RegistrationSlug }) {
  const t = orderTotals(slug);
  return (
    <FlowShell className="flex flex-col items-center gap-6 md:pt-[201px] md:pb-[100px]">
      <FlowHeading
        center
        size="xl"
        title="Order Summary"
        subtitle={
          <>
            Your registration application has been successfully
            <br className="hidden sm:block" /> submitted.
          </>
        }
      />
      <div className="flex w-full max-w-[614px] flex-col items-center gap-8">
        <SummaryTable
          rows={[
            ["Registration Fee", formatUsd(t.fee)],
            ["Insured Parchment Shipping", formatUsd(t.shipping)],
            ["Estimated Tax", formatUsd(t.tax)],
            ["Total Due USD", formatUsd(t.total)],
          ]}
        />
        <PrimaryWideButton asChild>
          <Link href={flowHref("/registry/apply/checkout", slug)}>
            Check Out
          </Link>
        </PrimaryWideButton>
      </div>
    </FlowShell>
  );
}

/** Payment (Figma 44089:16321 / 44090:22873 / 44327:6687). */
export function RegistrationCheckout({ slug }: { slug: RegistrationSlug }) {
  const router = useRouter();
  const { state, update } = useRegistration();
  return (
    <PaymentForm
      amount={orderTotals(slug).total}
      backHref={flowHref("/registry/apply/summary", slug)}
      onPaid={() => {
        const paidAt = todayLabel();
        update({
          paidAt,
          submitted: draftApplication({ ...state, slug, paidAt }),
        });
        router.push(flowHref("/registry/apply/success", slug));
      }}
    />
  );
}

/** Application derived from the draft the user just paid for. */
export function draftApplication(
  state: RegistrationState,
): RegistrationApplication {
  const slug = state.slug;
  const dogName =
    slug === "litter"
      ? state.litter.identifier || `${state.litter.breed} Litter`
      : slug === "permanent"
        ? state.dog.name || "Registered Dog"
        : state.dog.name || "Your dog";
  const date = state.paidAt ?? todayLabel();
  return {
    id: "latest",
    slug,
    dogName,
    breed: (slug === "litter"
      ? state.litter.breed
      : state.dog.breed) as RegistrationApplication["breed"],
    photo:
      state.photos.front?.url ?? state.litter.groupPhoto?.url ?? "/doggo-3.jpg",
    submittedAt: date,
    amountPaid: orderTotals(slug).total,
    currentStep: 1,
    stepDates: { 0: date },
  };
}

function DogAvatar({ src, size }: { src: string; size: number }) {
  return (
    <div
      className="shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50"
      style={{ width: size, height: size }}
    >
      {/* biome-ignore lint/performance/noImgElement: may be a local object URL */}
      <img src={src} alt="" className="size-full object-cover" />
    </div>
  );
}

/** Payment Successful (Figma 44089:16474 / 44090:23026 / 44327:6840). */
export function RegistrationSuccess({ slug }: { slug: RegistrationSlug }) {
  const { state } = useRegistration();
  const app = draftApplication({ ...state, slug });
  const pkg = packageFor(slug);
  return (
    <FlowShell className="flex flex-col items-center gap-6 md:pt-[126px] md:pb-[110px]">
      <SuccessBadge />
      <FlowHeading
        center
        size="xl"
        title="Payment Successful"
        subtitle="Your payment has been received."
      />
      <div className="flex w-full max-w-[614px] flex-col gap-4">
        <div className="flex items-center gap-1.5 rounded-2xl border border-[#e5e5e5]/80 bg-white p-[13px]">
          <DogAvatar src={app.photo} size={67} />
          <div className="flex flex-col gap-0.5 px-2">
            <p className="text-lg leading-[23px] font-medium text-ink">
              {app.dogName}
            </p>
            <p className="text-xs leading-4 font-medium text-ink-muted">
              {pkg.title}
            </p>
          </div>
        </div>
        <SummaryTable
          rows={[
            ["Registration Type", pkg.title],
            slug === "permanent"
              ? ["Registration No.", state.paperwork.number || "—"]
              : [slug === "litter" ? "Litter" : "Dog", app.dogName],
            ["Amount Paid", formatUsd(app.amountPaid)],
            ["Payment Date", app.submittedAt],
          ]}
        />
      </div>
      <PrimaryWideButton asChild className="mt-2">
        <Link href="/registry/applications/latest">Continue</Link>
      </PrimaryWideButton>
    </FlowShell>
  );
}

/** Registration Details tracker (Figma 44089:16582 / 44090:23134 / 44327:6948). */
export function RegistrationDetails({ id }: { id: string }) {
  const { state } = useRegistration();
  const app =
    id === "latest"
      ? (state.submitted ?? draftApplication(state))
      : findApplication(id);

  if (!app)
    return (
      <FlowShell>
        <BackLink href="/registry" />
        <div className="mt-10 rounded-2xl border border-slate-100 p-10 text-center">
          <h1 className="text-2xl font-bold text-ink">
            Registration not found
          </h1>
          <p className="mt-2 text-ink-muted">
            We couldn&apos;t find a registration with that ID.
          </p>
        </div>
      </FlowShell>
    );

  const pkg = packageFor(app.slug);
  const done = app.currentStep >= REGISTRATION_PROGRESS_STEPS.length;
  const status = done
    ? "Delivered"
    : REGISTRATION_PROGRESS_STEPS[Math.max(0, app.currentStep - 1)];

  return (
    <FlowShell>
      <div className="flex flex-col gap-6">
        <BackLink href="/registry" />
        <FlowHeading title="Registration Details" size="xl" />
      </div>
      <div className="mt-6 flex flex-col gap-6">
        <section className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-4">
          <DogAvatar src={app.photo} size={80} />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 className="truncate text-lg leading-[23px] font-medium text-ink">
              {app.dogName}
            </h2>
            <p className="text-xs leading-4 font-medium text-ink-muted">
              {pkg.title}
            </p>
            <span className="mt-1.5 w-fit rounded-full bg-brand px-3 py-1 text-[11px] leading-[17px] text-white">
              {status}
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4">
          <h3 className="text-base leading-5 text-slate-900">
            Registration Progress
          </h3>
          <ol className="flex flex-col px-1">
            {REGISTRATION_PROGRESS_STEPS.map((step, i) => {
              const completed = i < app.currentStep;
              const active = i === app.currentStep;
              const last = i === REGISTRATION_PROGRESS_STEPS.length - 1;
              return (
                <li key={step} className="relative flex gap-3.5 pb-6 last:pb-0">
                  {!last && (
                    <span
                      className={cn(
                        "absolute top-6 left-[11px] h-[calc(100%-24px)] w-0.5",
                        completed ? "bg-[#6366f1]" : "bg-slate-200",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full",
                      completed && "bg-brand",
                      active && "border-2 border-brand bg-white",
                      !completed && !active && "bg-[#d9d9d9]",
                    )}
                  >
                    {completed && (
                      <CheckIcon
                        className="size-3.5 text-white"
                        strokeWidth={3}
                      />
                    )}
                    {active && (
                      <span className="size-2.5 rounded-full bg-brand" />
                    )}
                  </span>
                  <div className="flex flex-col gap-1.5 pt-0.5">
                    <span
                      className={cn(
                        "text-base leading-4",
                        completed || active ? "text-brand" : "text-slate-400",
                      )}
                    >
                      {step}
                    </span>
                    {app.stepDates[i] && (
                      <span className="text-xs text-slate-400">
                        {app.stepDates[i]}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </FlowShell>
  );
}
