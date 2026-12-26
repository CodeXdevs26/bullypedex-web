import type { Metadata } from "next";
import { Suspense } from "react";

import { DetailFallback } from "@/components/admin/marketplace/kit";
import { UserDetail } from "@/components/admin/marketplace/user-detail";

export const metadata: Metadata = { title: "Breeder Profile" };

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
};

export default function Page({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <Detail params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Detail({ params, searchParams }: Props) {
  const { id } = await params;
  const { from } = await searchParams;
  // "View Profile" on a listing passes `?from=` so "Back to Listing" returns there.
  const back =
    typeof from === "string" && from.startsWith("/admin/marketplace/")
      ? from
      : undefined;
  return <UserDetail id={id} backHref={back} />;
}
