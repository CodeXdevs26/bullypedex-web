import type { Metadata } from "next";
import { EventsDirectory } from "@/components/events/events-directory";

export const metadata: Metadata = { title: "Saved Events" };

export default function SavedEventsPage() {
  return <EventsDirectory view="saved" />;
}
