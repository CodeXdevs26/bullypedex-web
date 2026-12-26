import type { Metadata } from "next";
import { Suspense } from "react";
import {
  EventDetailRoute,
  RouteFallback,
} from "@/components/events/event-detail-route";

export const metadata: Metadata = { title: "Event Details" };

export default function EventDetailsPage() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <EventDetailRoute />
    </Suspense>
  );
}
