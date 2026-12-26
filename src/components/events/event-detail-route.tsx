"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { findEvent } from "@/lib/mock/events";
import { EventDetails } from "./event-details";
import { useHydratedIdle } from "./events-store";
import { ShareEventDialog } from "./share-event-dialog";

/** Client entry for /events/[id] and /events/[id]/share (reads the id with useParams). */
export function EventDetailRoute({ share = false }: { share?: boolean }) {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const event = findEvent(id);
  const mounted = useHydratedIdle();

  if (!event) return <EventNotFound />;

  return (
    <>
      <EventDetails event={event} />
      {share && (
        <ShareEventDialog
          event={event}
          open={mounted}
          onOpenChange={(open) => {
            if (!open) router.push(`/events/${event.id}`, { scroll: false });
          }}
        />
      )}
    </>
  );
}

export function EventNotFound({
  message = "This event could not be found.",
}: {
  message?: string;
}) {
  return (
    <main className="container-site flex min-h-[60vh] flex-col items-center justify-center pt-28 pb-16 text-center">
      <p className="text-sm font-bold tracking-[0.2em] text-brand">EVENTS</p>
      <h1 className="mt-3 text-3xl font-bold text-ink">Event not found</h1>
      <p className="mt-2 text-ink-muted">{message}</p>
      <Link
        href="/events"
        className="mt-6 rounded-[10px] bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
      >
        Back to Events
      </Link>
    </main>
  );
}

export function RouteFallback() {
  return <div className="min-h-[70vh] pt-28" aria-busy="true" />;
}
