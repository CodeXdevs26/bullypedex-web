import type { Metadata } from "next";
import { EventsDirectory } from "@/components/events/events-directory";

export const metadata: Metadata = { title: "Community Events" };

export default function EventsPage() {
  return <EventsDirectory view="upcoming" />;
}
