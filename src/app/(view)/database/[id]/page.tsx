import { Suspense } from "react";
import Detail from "./detail";

/** /database/[id] — pedigree detail (Figma 44327:10054). */
export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="container-site min-h-[60vh] pt-24 md:pt-[142px]" />
      }
    >
      <Detail />
    </Suspense>
  );
}
