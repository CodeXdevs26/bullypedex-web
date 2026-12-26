"use client";

/**
 * /database/mating-simulator — pick a sire + dam, run the simulation, see the predicted result.
 * Figma: 44403:8066 (empty), 44926:7568 (search results), 44926:8036 (no match), 44403:10690 (view all),
 * 44403:11774 (simulating), 44926:8613 (result). Free users: Limit Access (44463:5992).
 */
import {
  ArrowLeftIcon,
  FlaskConicalIcon,
  InfoIcon,
  RotateCcwIcon,
  SearchIcon,
} from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { BpModal, ModalClose } from "@/components/registry/modal";
import { SignInGate } from "@/components/registry/sign-in-gate";
import { Button } from "@/components/ui/button";
import {
  DATABASE_DOGS,
  type DatabaseDog,
  simulateMating,
} from "@/lib/mock/registry";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { LimitAccessPanel } from "./access";
import { DatabaseHeader } from "./database-header";
import {
  CandidateCard,
  ResultView,
  ROLE,
  type Role,
  RoleBadge,
  SearchPill,
  SimulatingView,
} from "./mating-parts";

const candidatesFor = (kind: Role) =>
  DATABASE_DOGS.filter(
    (d) => d.sex === ROLE[kind].sex && d.status === "Registered",
  );

const matches = (list: DatabaseDog[], q: string) => {
  const s = q.trim().toLowerCase();
  return s
    ? list.filter(
        (d) =>
          d.name.toLowerCase().includes(s) ||
          d.regNo.toLowerCase().includes(s) ||
          d.kennel.toLowerCase().includes(s),
      )
    : list;
};

function Illustration() {
  return (
    // biome-ignore lint/performance/noImgElement: decorative artwork from the design
    <img
      src="/figma/database/mating-dogs.webp"
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute -top-[30px] right-0 hidden w-[340px] select-none lg:block"
    />
  );
}

function HowItWorks() {
  const [open, setOpen] = useState(false);
  const steps = [
    "Search and select a registered sire (male).",
    "Search and select a registered dam (female).",
    "Run the simulation — we analyse both documented pedigrees.",
    "Review predicted coat colors, traits and shared ancestry (COI).",
  ];
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-fit items-center gap-1.5 text-base text-brand hover:underline"
      >
        <InfoIcon className="size-5" strokeWidth={1.6} /> How It Works
      </button>
      <BpModal
        open={open}
        onOpenChange={setOpen}
        title="How the Mating Simulator Works"
        className="max-w-[560px] p-6"
      >
        <h2 className="text-xl font-bold text-ink">
          How the Mating Simulator Works
        </h2>
        <ol className="mt-4 flex flex-col gap-3">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3 text-[15px] text-slate-700">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lavender text-xs font-bold text-brand">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-ink-muted">
          Results are estimates for planning only and are not a guarantee of
          outcome.
        </p>
        <ModalClose asChild>
          <Button className="mt-6 h-11 w-full rounded-3xl">Got It</Button>
        </ModalClose>
      </BpModal>
    </>
  );
}

function SelectionCard({
  kind,
  selected,
  onSelect,
  onViewAll,
}: {
  kind: Role;
  selected?: DatabaseDog;
  onSelect: (dog?: DatabaseDog) => void;
  onViewAll: () => void;
}) {
  const [q, setQ] = useState("");
  const all = useMemo(() => candidatesFor(kind), [kind]);
  const found = matches(all, q);
  const noMatch = q.trim() !== "" && found.length === 0;
  const shown = (noMatch ? all : found).slice(0, 2);
  const label = kind === "sire" ? "Sire" : "Dam";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border bg-white p-4 shadow-xs",
        kind === "sire" ? "border-blue-100" : "border-rose-100",
      )}
    >
      <RoleBadge kind={kind} />
      <div className="flex flex-col gap-0.5">
        <h3 className="text-sm leading-5 font-bold text-ink">
          {ROLE[kind].title}
        </h3>
        <p className="text-xs leading-4 text-ink-muted">{ROLE[kind].sub}</p>
      </div>
      <SearchPill
        value={selected ? selected.regNo : q}
        onChange={(v) => {
          if (selected) onSelect(undefined);
          setQ(v);
        }}
        placeholder={`Search ${label}`}
      />
      {selected ? (
        <CandidateCard
          dog={selected}
          kind={kind}
          selected
          onSelect={() => {
            onSelect(undefined);
            setQ("");
          }}
        />
      ) : (
        q.trim() !== "" && (
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-4 text-xs leading-4">
              <span className="text-ink-muted">
                {noMatch
                  ? "BPKC not found — related BPKC"
                  : `${found.length} match${found.length === 1 ? "" : "es"}`}
              </span>
              <button
                type="button"
                onClick={onViewAll}
                className="font-semibold text-brand hover:underline"
              >
                View All
              </button>
            </div>
            {shown.map((d) => (
              <CandidateCard
                key={d.id}
                dog={d}
                kind={kind}
                onSelect={() => onSelect(d)}
              />
            ))}
          </div>
        )
      )}
    </div>
  );
}

function ViewAll({
  kind,
  onBack,
  onSelect,
}: {
  kind: Role;
  onBack: () => void;
  onSelect: (d: DatabaseDog) => void;
}) {
  const [draft, setDraft] = useState("");
  const [q, setQ] = useState("");
  const list = matches(candidatesFor(kind), q);
  return (
    <section className="flex flex-col gap-3">
      <div className="border-b border-[#f3f4f6] py-6 md:px-6">
        <button
          type="button"
          onClick={onBack}
          className="flex w-fit items-center gap-2 text-sm leading-5 font-medium text-brand hover:underline"
        >
          <ArrowLeftIcon className="size-3.5" /> Back
        </button>
      </div>
      <h1 className="pt-3 pb-5 text-4xl leading-[48px] font-bold tracking-[-1px] text-ink">
        Select {kind === "sire" ? "Sire" : "Dam"}
      </h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setQ(draft);
        }}
        className="flex gap-2 rounded-xl border border-gray-100 bg-white p-2 shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)]"
      >
        <label className="relative flex-1">
          <span className="sr-only">Search</span>
          <SearchIcon className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-muted" />
          <input
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (!e.target.value) setQ("");
            }}
            placeholder="Search by dog name, registration number..."
            className="h-[45px] w-full rounded-lg pr-3 pl-10 text-sm outline-none placeholder:text-ink-muted"
          />
        </label>
        <Button type="submit" className="h-[46px] rounded-lg px-6 sm:w-[111px]">
          Search
        </Button>
      </form>
      {list.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-ink-muted">
          No dogs match “{q}”.
        </p>
      ) : (
        list.map((d) => (
          <CandidateCard
            key={d.id}
            dog={d}
            kind={kind}
            wide
            onSelect={() => onSelect(d)}
          />
        ))
      )}
    </section>
  );
}

export function MatingSimulator() {
  const { user, ready } = useSession();
  const [gate, setGate] = useState(false);
  const [sire, setSire] = useState<DatabaseDog>();
  const [dam, setDam] = useState<DatabaseDog>();
  const [viewAll, setViewAll] = useState<Role | null>(null);
  const [phase, setPhase] = useState<"select" | "simulating" | "result">(
    "select",
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== "simulating") return;
    setProgress(0);
    const t = window.setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 3 + Math.random() * 4);
        if (next >= 100) {
          window.clearInterval(t);
          window.setTimeout(() => setPhase("result"), 300);
        }
        return next;
      });
    }, 70);
    return () => window.clearInterval(t);
  }, [phase]);

  const result = useMemo(
    () => (sire && dam ? simulateMating(sire, dam) : null),
    [sire, dam],
  );
  const ready2 = !!sire && !!dam;
  const full = ready && user?.plan === "full";

  let body: React.ReactNode;
  if (!ready)
    body = <div className="h-64 animate-pulse rounded-2xl bg-slate-50" />;
  else if (!user)
    body = (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-slate-200 p-10 text-center">
        <p className="text-ink-muted">
          Sign in to simulate a breeding between two registered dogs.
        </p>
        <Button onClick={() => setGate(true)} className="rounded-lg px-5">
          Sign in to continue
        </Button>
      </div>
    );
  else if (!full) body = <LimitAccessPanel />;
  else if (viewAll)
    body = (
      <ViewAll
        kind={viewAll}
        onBack={() => setViewAll(null)}
        onSelect={(d) => {
          if (viewAll === "sire") setSire(d);
          else setDam(d);
          setViewAll(null);
        }}
      />
    );
  else if (phase === "simulating" && sire && dam)
    body = <SimulatingView sire={sire} dam={dam} progress={progress} />;
  else if (phase === "result" && sire && dam && result)
    body = (
      <div className="flex flex-col gap-6">
        <ResultView sire={sire} dam={dam} result={result} />
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => {
              setPhase("select");
              setSire(undefined);
              setDam(undefined);
            }}
            className="h-11 rounded-3xl px-6"
          >
            <RotateCcwIcon className="size-4" /> Run Another Simulation
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-3xl border-brand px-6 text-brand"
          >
            <Link href={`/database/${sire.id}`}>View Sire Pedigree</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-3xl border-brand px-6 text-brand"
          >
            <Link href={`/database/${dam.id}`}>View Dam Pedigree</Link>
          </Button>
        </div>
      </div>
    );
  else
    body = (
      <section className="flex flex-col gap-3.5 py-1">
        <div className="grid grid-cols-1 items-start gap-3.5 md:grid-cols-2">
          <SelectionCard
            kind="sire"
            selected={sire}
            onSelect={setSire}
            onViewAll={() => setViewAll("sire")}
          />
          <SelectionCard
            kind="dam"
            selected={dam}
            onSelect={setDam}
            onViewAll={() => setViewAll("dam")}
          />
        </div>
        <div className="flex flex-col gap-2 py-3">
          <button
            type="button"
            disabled={!ready2}
            onClick={() => setPhase("simulating")}
            className={cn(
              "flex h-12 items-center justify-center gap-2 rounded-3xl text-sm font-bold text-white transition-opacity",
              ready2
                ? "bg-[radial-gradient(circle,#8f43e2_0%,#6a54e5_100%)] hover:opacity-95"
                : "cursor-not-allowed bg-[#c4a8ff]",
            )}
          >
            <FlaskConicalIcon className="size-4" /> Run Simulation
          </button>
          {!ready2 && (
            <p className="text-center text-[11px] text-slate-400">
              Select both dogs to continue
            </p>
          )}
        </div>
      </section>
    );

  // "Select Sire/Dam" and "Simulating" are full screens without the database header (p.205, p.206).
  const bare = full && (!!viewAll || phase === "simulating");

  return (
    <main
      className={cn(
        "container-site pt-24 pb-20 lg:pb-[100px]",
        bare ? "md:pt-[160px]" : "md:pt-[142px]",
      )}
    >
      {!bare && (
        <DatabaseHeader
          active="mating"
          variant={ready && user ? "member" : "public"}
          size="sm"
          onGatedClick={() => setGate(true)}
          aside={full ? <Illustration /> : undefined}
          below={full ? <HowItWorks /> : undefined}
        />
      )}
      <div className={bare ? "" : "mt-[65px]"}>{body}</div>
      <SignInGate
        open={gate}
        onOpenChange={setGate}
        message="Create a free account to view full pedigrees or use the simulator."
        backLabel="Back to Database"
      />
    </main>
  );
}
