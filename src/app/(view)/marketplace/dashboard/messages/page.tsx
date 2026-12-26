import { MessagesView } from "@/components/marketplace-dashboard/messages-view";

export const metadata = { title: "Messages · Bully Pedex Marketplace" };

export default function Page() {
  return <MessagesView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
