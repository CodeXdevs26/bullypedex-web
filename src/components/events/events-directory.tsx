"use client";

import { ArrowRightIcon, SearchXIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import {
  EVENTS,
  type EventItem,
  findEvent,
  PROMOTION_STATUS_COPY,
  type PromotionRequest,
} from "@/lib/mock/events";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { CompactEventCard, FeaturedEventCard } from "./event-cards";
import {
  DEFAULT_FILTERS,
  EMPTY_FILTERS,
  type EventFilters,
  EventsFilters,
} from "./events-filters";
import { EventsHero } from "./events-hero";
import {
  useHydratedIdle,
  usePromotionRequests,
  useSavedEvents,
} from "./events-store";
import {
  PromotionGateDialog,
  RequestPromotionButton,
} from "./promotion-gate-dialog";

/** Illustrative listing shown first in "My Promotions" (Figma 44402:6004). */
const SAMPLE_PROMOTION_EVENT_ID = "american-bully-showcase";

export type DirectoryView = "upcoming" | "promotions" | "saved";

const TABS: { view: DirectoryView; label: string; href: string }[] = [
  { view: "upcoming", label: "Upcoming Events", href: "/events" },
  { view: "promotions", label: "My Promotions", href: "/events/my-promotions" },
  { view: "saved", label: "Saved Events", href: "/events/saved" },
];

const HEADINGS: Record<DirectoryView, string> = {
  upcoming: "Community Events",
  promotions: "My Promotions",
  saved: "Saved Events",
};

function matchesEvent(e: EventItem, q: string, scope: string, f: EventFilters) {
  if (scope !== "all" && e.category !== scope) return false;
  if (f.types.length && !f.types.includes(e.category)) return false;
  if (f.date && e.date !== f.date) return false;
  if (f.region && e.venue !== f.region) return false;
  if (!q) return true;
  return [
    e.title,
    e.venue,
    e.location,
    e.category,
    e.dateLabel,
    e.organizerLine,
    e.date ?? "",
  ]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

function matchesRequest(
  r: PromotionRequest,
  q: string,
  scope: string,
  f: EventFilters,
) {
  if (scope !== "all" && r.category !== scope) return false;
  if (f.types.length && !f.types.includes(r.category)) return false;
  if (f.date && r.date !== f.date) return false;
  if (f.region && r.venue !== f.region) return false;
  if (!q) return true;
  return [r.title, r.venue, r.category, r.organizer, r.date]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

/**
 * Events discovery page (Figma 44403:22356 public / 43776:2843 signed-in) and its
 * "My Promotions" (44402:6004) and "Saved Events" (46719:423) tabs.
 */
export function EventsDirectory({
  view,
  gateOpenInitially = false,
}: {
  view: DirectoryView;
  gateOpenInitially?: boolean;
}) {
  const router = useRouter();
  const { user, ready } = useSession();
  const { isSaved, toggle, saved } = useSavedEvents();
  const { requests } = usePromotionRequests();

  const [query, setQuery] = React.useState("");
  const [scope, setScope] = React.useState("all");
  const [filters, setFilters] = React.useState<EventFilters>(
    view === "upcoming" ? DEFAULT_FILTERS : EMPTY_FILTERS,
  );
  const [gateOpen, setGateOpen] = React.useState(false);
  const hydrated = useHydratedIdle();
  React.useEffect(() => {
    if (gateOpenInitially && hydrated) setGateOpen(true);
  }, [gateOpenInitially, hydrated]);

  const q = query.trim().toLowerCase();
  const signedIn = ready && !!user;

  const toggleSave = (event: EventItem) => {
    if (!user) {
      toast("Sign in to save events", {
        action: {
          label: "Sign in",
          onClick: () =>
            router.push(
              `/auth/signin?next=${encodeURIComponent(window.location.pathname)}`,
            ),
        },
      });
      return;
    }
    const nowSaved = toggle(event.id);
    toast.success(
      nowSaved
        ? `Saved “${event.title}”`
        : `Removed “${event.title}” from saved events`,
    );
  };

  const onGateChange = (open: boolean) => {
    setGateOpen(open);
    if (!open && gateOpenInitially) router.push("/events");
  };

  const clearAll = () => {
    setQuery("");
    setScope("all");
    setFilters(EMPTY_FILTERS);
  };

  let list: React.ReactNode;
  if (view !== "upcoming" && !signedIn) {
    list = <SignedOutListNotice view={view} />;
  } else if (view === "upcoming") {
    const items = EVENTS.filter((e) => matchesEvent(e, q, scope, filters));
    list = items.length ? (
      <div className="space-y-6">
        {items.map((e) => (
          <FeaturedEventCard key={e.id} event={e} />
        ))}
      </div>
    ) : (
      <NoResults onClear={clearAll} />
    );
  } else if (view === "promotions") {
    const sample = findEvent(SAMPLE_PROMOTION_EVENT_ID);
    const showSample = sample && matchesEvent(sample, q, scope, filters);
    const items = requests.filter((r) => matchesRequest(r, q, scope, filters));
    list =
      showSample || items.length ? (
        <div className="space-y-6">
          {sample && showSample && (
            <CompactEventCard
              href={`/events/${sample.id}`}
              image={sample.image}
              title={sample.title}
              subtitle="Illustrative event · Not an account submission"
              chip="SAMPLE · TBA"
              location="Venue to be announced"
              actionLabel="View Event"
              actionIcon="arrow"
              saved={isSaved(sample.id)}
              onToggleSave={() => toggleSave(sample)}
            />
          )}
          {items.map((r) => (
            <CompactEventCard
              key={r.id}
              href={`/events/my-promotions/${r.id}`}
              image={r.image}
              title={r.title}
              subtitle={`${r.category} · Submitted ${r.submittedAt}`}
              chip={PROMOTION_STATUS_COPY[r.status].badge}
              chipTone={
                r.status === "approved"
                  ? "success"
                  : r.status === "changes"
                    ? "warning"
                    : "brand"
              }
              location={r.venue}
              actionLabel="View Request Status"
            />
          ))}
        </div>
      ) : (
        <NoResults onClear={clearAll} />
      );
  } else {
    const items = EVENTS.filter(
      (e) => saved.includes(e.id) && matchesEvent(e, q, scope, filters),
    );
    list =
      saved.length === 0 ? (
        <SavedEmptyState />
      ) : items.length ? (
        <div className="space-y-6">
          {items.map((e) => (
            <CompactEventCard
              key={e.id}
              href={`/events/${e.id}`}
              image={e.image}
              title={e.title}
              subtitle={`${e.category} · ${e.organizerLine}`}
              chip={e.date ? e.dateLabel.toUpperCase() : "SAMPLE · TBA"}
              location={
                e.venue === "To be announced"
                  ? "Venue to be announced"
                  : e.venue
              }
              actionLabel="View Event"
              actionIcon="arrow"
              saved
              onToggleSave={() => toggleSave(e)}
            />
          ))}
        </div>
      ) : (
        <NoResults onClear={clearAll} />
      );
  }

  return (
    <main className="container-site pt-24 pb-16 md:pt-[110px] lg:px-9 lg:pb-[50px] xl:px-6 xl:pt-[164px]">
      <EventsHero
        query={query}
        onQueryChange={setQuery}
        scope={scope}
        onScopeChange={setScope}
      />

      <section
        id="event-listings"
        className="mt-5 grid scroll-mt-28 gap-8 py-2 lg:mt-[30px] lg:grid-cols-[201px_minmax(0,1fr)] lg:gap-x-[22px] xl:mt-[91px] xl:grid-cols-[289px_minmax(0,1fr)] xl:gap-x-8"
      >
        <div className="md:hidden lg:mt-[95px] lg:block xl:mt-0">
          <EventsFilters applied={filters} onApply={setFilters} />
        </div>

        <div className="min-w-0 lg:row-start-1 lg:col-start-2">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-ink xl:text-xl xl:leading-7 xl:font-semibold">
                {HEADINGS[view]}
              </h2>
              {signedIn && (
                <nav
                  aria-label="Event lists"
                  className="flex flex-wrap items-center gap-2"
                >
                  {TABS.map((t) => (
                    <Link
                      key={t.view}
                      href={t.href}
                      aria-current={t.view === view ? "page" : undefined}
                      className={cn(
                        "rounded-full px-5 py-1.5 text-xs leading-4 font-semibold transition-colors",
                        t.view === view
                          ? "bg-brand text-white shadow-[0_1px_2px_rgba(94,92,230,0.3)]"
                          : "border border-[#e5e7eb] bg-white text-ink-muted hover:text-ink",
                      )}
                    >
                      {t.label}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
            <RequestPromotionButton className="flex h-[45px] items-center justify-center rounded-lg bg-brand px-[18px] text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:w-[224px] lg:w-[254px] xl:mr-[42px] xl:h-[43px] xl:w-[285px] xl:rounded-[11px] xl:text-[14.6px] xl:font-bold" />
          </div>

          <div className="mt-10 lg:mt-[50px] xl:mt-[26px]">{list}</div>
        </div>
      </section>

      <PromotionGateDialog open={gateOpen} onOpenChange={onGateChange} />
    </main>
  );
}

function NoResults({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#d9dee8] bg-white px-6 py-16 text-center">
      <SearchXIcon className="size-10 text-ink-muted" />
      <p className="mt-4 text-lg font-semibold text-ink">
        No events match your search
      </p>
      <p className="mt-1 text-sm text-ink-muted">
        Try a different keyword or clear the filters.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 text-sm font-semibold text-brand hover:underline"
      >
        Clear search and filters
      </button>
    </div>
  );
}

/** Figma 46719:423 — "No saved events yet". */
function SavedEmptyState() {
  return (
    <div className="rounded-[15px] border border-[#d9dee8] bg-white px-6 py-14 sm:min-h-[443px] sm:px-14 sm:py-[92px]">
      <p className="text-[15px] font-bold text-brand">YOUR SAVED EVENTS</p>
      <h3 className="mt-6 text-[26px] font-bold text-ink sm:text-[32px]">
        No saved events yet
      </h3>
      <p className="mt-5 max-w-[830px] text-base leading-tight text-[#6e758a] sm:text-[17px]">
        Events you save will appear here. Tap the bookmark on any event to keep
        it for later.
      </p>
      <Link
        href="/events"
        className="mt-10 flex h-[49px] w-fit items-center gap-3 rounded-[9px] bg-brand px-4 text-base font-semibold text-white transition-colors hover:bg-brand-hover sm:w-[250px]"
      >
        Browse Events <ArrowRightIcon className="size-4" />
      </Link>
    </div>
  );
}

function SignedOutListNotice({ view }: { view: DirectoryView }) {
  return (
    <div className="rounded-[15px] border border-[#d9dee8] bg-white px-6 py-14 sm:px-14">
      <p className="text-[15px] font-bold text-brand">
        {view === "saved" ? "YOUR SAVED EVENTS" : "YOUR PROMOTIONS"}
      </p>
      <h3 className="mt-5 text-[26px] font-bold text-ink sm:text-[32px]">
        Sign in to continue
      </h3>
      <p className="mt-4 max-w-[640px] text-base text-[#6e758a]">
        {view === "saved"
          ? "Sign in to see the events you have saved."
          : "Sign in to track the event promotion requests you have submitted."}
      </p>
      <Link
        href={`/auth/signin?next=${encodeURIComponent(view === "saved" ? "/events/saved" : "/events/my-promotions")}`}
        className="mt-8 flex h-[49px] w-fit items-center gap-3 rounded-[9px] bg-brand px-6 text-base font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Sign In <ArrowRightIcon className="size-4" />
      </Link>
    </div>
  );
}
