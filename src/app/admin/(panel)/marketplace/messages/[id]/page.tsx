import type { Metadata } from "next";
import { Suspense } from "react";

import { DetailFallback } from "@/components/admin/marketplace/kit";
import { MessagesModeration } from "@/components/admin/marketplace/messages-moderation";

export const metadata: Metadata = { title: "Messages & Link Moderation" };

type Props = { params: Promise<{ id: string }> };

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: Props) {
  const { id } = await params;
  return <MessagesModeration selectedId={id} />;
}
