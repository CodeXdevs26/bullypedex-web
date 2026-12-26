import type { Metadata } from "next";
import { ResourcesBrowser } from "@/components/site/resources-browser";

export const metadata: Metadata = { title: "Resources & Guides" };

export default function ResourcesPage() {
  return (
    <main className="relative isolate overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(50%_45%_at_90%_5%,#eeeaff_0%,transparent_70%)]" />
      <ResourcesBrowser />
    </main>
  );
}
