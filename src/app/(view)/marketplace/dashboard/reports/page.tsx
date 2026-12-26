import { ReportsView } from "@/components/marketplace-dashboard/reports-view";

export const metadata = { title: "Listing Reports · Bully Pedex Marketplace" };

export default function Page() {
  return <ReportsView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
