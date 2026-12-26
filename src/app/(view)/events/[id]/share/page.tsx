import type { Metadata } from "next";
import { Suspense } from "react";
import {
  EventDetailRoute,
  RouteFallback,
} from "@/components/events/event-detail-route";

export const metadata: Metadata = { title: "Share Event" };

export default function ShareEventPage() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <EventDetailRoute share />
    </Suspense>
  );
}
