import type { Metadata } from "next";
import { Suspense } from "react";
import { ResourceDetail } from "@/components/site/resource-detail";

export const metadata: Metadata = { title: "Resource" };

function DetailFallback() {
  return (
    <div className="container-site animate-pulse pt-28 pb-24 md:pt-36">
      <div className="h-4 w-40 rounded bg-lavender" />
      <div className="mt-6 h-10 w-2/3 rounded bg-lavender" />
      <div className="mt-8 aspect-[1264/541] rounded-2xl bg-lavender-soft" />
    </div>
  );
}

export default function ResourceDetailPage() {
  // useParams() suspends for request-time params under Cache Components, so keep it inside Suspense.
  return (
    <main className="overflow-x-clip">
      <Suspense fallback={<DetailFallback />}>
        <ResourceDetail />
      </Suspense>
    </main>
  );
}
