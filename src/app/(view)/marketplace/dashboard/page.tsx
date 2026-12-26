import { DashboardHome } from "@/components/marketplace-dashboard/dashboard-home";

export const metadata = { title: "Seller Dashboard · Bully Pedex Marketplace" };

export default function Page() {
  return <DashboardHome />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
