import { InquiriesView } from "@/components/marketplace-dashboard/inquiries-view";

export const metadata = { title: "Inquiries · Bully Pedex Marketplace" };

export default function Page() {
  return <InquiriesView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
