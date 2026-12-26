"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/session";
import { isFreeMember, MarketplaceLimitAccess } from "./access-flow";
import { MarketplaceBrowse } from "./browse";
import { type BrowseCategory, MarketplaceLanding } from "./landing";
import { SignInGate } from "./sign-in-gate";

const CATEGORIES: BrowseCategory[] = ["all", "puppies", "adult", "stud"];

/**
 * `/marketplace`
 * - signed out: public landing (hero + categories). Categories open the public browse grid
 *   (`?browse=<category>`, V2 PDF 1 p.15 / PDF 1b p.19-21); Create Listing opens the sign-in gate (p.17).
 * - signed in, free plan (member without Full Access): "Limit Access" options (PDF p.243).
 * - signed in: browse grid (premium breeders get the "Premium Breeder • Active" variant).
 */
export function MarketplaceHome() {
  const { user, ready } = useSession();
  const params = useSearchParams();
  const router = useRouter();
  const [gateOpen, setGateOpen] = useState(false);

  const browseParam = params.get("browse") as BrowseCategory | null;
  const initialTab =
    browseParam && CATEGORIES.includes(browseParam) ? browseParam : "all";

  if (!ready) return <div className="min-h-[70vh]" />;

  if (!user && !browseParam) {
    return (
      <>
        <MarketplaceLanding
          onCategory={(c) => router.push(`/marketplace?browse=${c}`)}
          onCreateListing={() => setGateOpen(true)}
        />
        <SignInGate
          open={gateOpen}
          onOpenChange={setGateOpen}
          message="Create a free account to create a listing."
        />
      </>
    );
  }

  const gate = (
    <SignInGate
      open={gateOpen}
      onOpenChange={setGateOpen}
      message="Create a free account to contact sellers or save listings."
    />
  );

  if (isFreeMember(user)) {
    return <MarketplaceLimitAccess />;
  }

  return (
    <>
      <MarketplaceBrowse
        key={initialTab}
        initialTab={initialTab}
        onRequireAuth={() => setGateOpen(true)}
      />
      {gate}
    </>
  );
}
