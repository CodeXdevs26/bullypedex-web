import type { Metadata } from "next";
import { Suspense } from "react";

import { PromotionDetail } from "@/components/admin/events/promotion-detail";
import { DetailFallback } from "@/components/admin/marketplace/kit";

export const metadata: Metadata = { title: "Promotion Request" };

type Props = { params: Promise<{ id: string }> };

export default function AdminEventDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: Props) {
  const { id } = await params;
  return <PromotionDetail id={id} />;
}
