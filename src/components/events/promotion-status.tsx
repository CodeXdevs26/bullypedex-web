"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { PROMOTION_STATUS_COPY } from "@/lib/mock/events";
import { useSession } from "@/lib/session";
import { EventNotFound } from "./event-detail-route";
import { EventsDirectory } from "./events-directory";
import { usePromotionRequests } from "./events-store";
import { PageBackLink } from "./promotion-guidelines";

/** Promotion request status (Figma 46653:848 pending · 46653:929 changes · 46653:1010 approved). */
export function PromotionStatusRoute() {
  const { id } = useParams<{ id: string }>();
  const { user, ready } = useSession();
  const router = useRouter();
  const { find, withdraw } = usePromotionRequests();

  if (!ready) return <div className="min-h-[70vh] pt-28" aria-busy="true" />;
  if (!user) return <EventsDirectory view="promotions" />;

  const request = find(id);
  if (!request)
    return (
      <EventNotFound message="This promotion request could not be found." />
    );
  const copy = PROMOTION_STATUS_COPY[request.status];
  const eventDate = new Date(`${request.date}T00:00:00`);
  const details: [string, string][] = [
    ["Event", request.title],
    ["Type", request.category],
    [
      "Date",
      Number.isNaN(eventDate.getTime())
        ? request.date
        : eventDate.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
    ],
    ["Venue", request.venue],
    ["Organizer", request.organizer],
    ["Website", request.website],
    ["Submitted", request.submittedAt],
  ];

  return (
    <main className="container-site pt-24 pb-16 md:pt-[137px] lg:pb-[72px]">
      <PageBackLink href="/events/my-promotions">My Promotions</PageBackLink>
      <p className="mt-7 text-sm font-bold tracking-[2.1px] text-[#4d2e6b] sm:text-[15px] lg:mt-[30px]">
        {copy.eyebrow}
      </p>
      <h1 className="mt-4 text-[34px] leading-tight font-bold text-ink sm:text-5xl lg:mt-[19px]">
        Event Promotion Request Status
      </h1>
      <p className="mt-2 text-base font-medium text-[#707585] sm:text-lg">
        Track approval and publication of third-party event promotions.
      </p>

      <section className="mt-8 rounded-[20px] border-[1.2px] border-[#dee0e8] bg-white px-5 pt-[31px] pb-10 sm:px-[35px] lg:mt-[58px] lg:min-h-[459px]">
        <span
          className="flex h-[38px] w-fit items-center rounded-[10px] bg-lavender px-3.5 text-[14.3px] font-bold text-brand sm:w-[270px]"
          title={`${request.title} · ${request.category} · Submitted ${request.submittedAt}`}
        >
          {copy.badge}
        </span>
        <h2 className="mt-6 text-[28px] font-bold text-ink sm:text-[34px] lg:mt-[29px]">
          {copy.headline}
        </h2>
        <p className="mt-5 max-w-[1164px] text-base leading-[29px] text-ink sm:text-lg lg:mt-[22px]">
          {copy.message}
        </p>

        <div className="mt-10 grid gap-4 border-t border-[#dee0e8] pt-[22px] md:grid-cols-[minmax(0,545px)_minmax(0,1fr)] lg:mt-[86px]">
          <div>
            <p className="text-[13px] font-bold text-[#707585]">NEXT STEP</p>
            <p className="mt-2 text-[19px] font-semibold text-ink">
              {copy.nextStep}
            </p>
          </div>
          <p className="max-w-[624px] text-[15px] leading-6 text-[#707585]">
            {copy.guidance}
          </p>
        </div>
      </section>

      <section className="mt-6 rounded-[20px] border-[1.2px] border-[#dee0e8] bg-white px-5 py-7 sm:px-[35px]">
        <p className="text-[13px] font-bold text-[#707585]">YOUR REQUEST</p>
        <dl className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-[13px] font-medium text-[#707585]">
                {label}
              </dt>
              <dd className="mt-1 text-base font-semibold break-words text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-[19px]">
        <Link
          href="/events/my-promotions"
          className="flex h-[55px] items-center justify-center rounded-xl bg-brand px-[30px] text-[17px] font-bold text-white transition-colors hover:bg-brand-hover sm:w-[277px]"
        >
          View My Promotions
        </Link>
        <Link
          href="/events/guidelines"
          className="flex h-[55px] items-center justify-center rounded-xl border-[1.5px] border-brand bg-white px-5 text-base font-bold text-brand transition-colors hover:bg-lavender-soft sm:w-[265px]"
        >
          Promotion Guidelines
        </Link>
        {request.status === "changes" && (
          <Link
            href={`/events/request?edit=${request.id}`}
            className="flex h-[55px] items-center justify-center rounded-xl border-[1.5px] border-brand bg-white px-5 text-base font-bold text-brand transition-colors hover:bg-lavender-soft sm:w-[220px]"
          >
            Update Request
          </Link>
        )}
        {request.status !== "approved" && (
          <button
            type="button"
            onClick={() => {
              withdraw(request.id);
              toast.success(`“${request.title}” was withdrawn`);
              router.push("/events/my-promotions");
            }}
            className="flex h-[55px] items-center justify-center px-3 text-base font-bold text-danger hover:underline"
          >
            Withdraw Request
          </button>
        )}
      </div>
    </main>
  );
}
