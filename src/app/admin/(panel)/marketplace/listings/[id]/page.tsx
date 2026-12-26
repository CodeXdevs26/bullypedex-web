import type { Metadata } from "next";
import { Suspense } from "react";

import { DetailFallback } from "@/components/admin/marketplace/kit";
import { ListingDetail } from "@/components/admin/marketplace/listing-detail";

export const metadata: Metadata = { title: "Application Details" };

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
  return <ListingDetail id={id} mode="applications" />;
}
