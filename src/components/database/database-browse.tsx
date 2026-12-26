"use client";

/**
 * /database browse: header, search form, registered dog grid, load more.
 * Public (44403:18659) / sign-in gate (46585:4792) / signed-in (44327:9745).
 */
import { ArrowDownIcon, SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { SignInGate } from "@/components/registry/sign-in-gate";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BREEDS } from "@/lib/mock/core";
import { DATABASE_DOGS, type DatabaseDog } from "@/lib/mock/registry";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { DatabaseHeader } from "./database-header";
import { DogCard } from "./dog-card";

const PAGE_SIZE = 6;
const ALL = "all";

const filterTrigger =
  "h-12! rounded-lg border-transparent bg-[#f9fafb] px-3 text-sm text-ink-muted shadow-none data-placeholder:text-ink-muted";

export function DatabaseBrowse() {
  const router = useRouter();
  const { user, ready } = useSession();
  const [gate, setGate] = useState(false);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [breed, setBreed] = useState(ALL);
  const [sex, setSex] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DATABASE_DOGS.filter(
      (d) =>
        (!q ||
          [d.name, d.regNo, d.kennel, d.breed].some((v) =>
            v.toLowerCase().includes(q),
          )) &&
        (breed === ALL || d.breed === breed) &&
        (sex === ALL || d.sex === sex) &&
        (status === ALL || d.status === status),
    );
  }, [query, breed, sex, status]);

  const signedIn = ready && !!user;
  const view = (dog: DatabaseDog) =>
    signedIn ? router.push(`/database/${dog.id}`) : setGate(true);

  return (
    <main className="container-site pt-24 pb-20 md:pt-[142px] lg:pb-[100px]">
      <DatabaseHeader
        active="search"
        variant={signedIn ? "member" : "public"}
        onGatedClick={() => setGate(true)}
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(draft);
          setVisible(PAGE_SIZE);
        }}
        className="mt-[22px] flex flex-col gap-2 rounded-xl border border-gray-100 bg-white p-2 shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)] lg:flex-row"
      >
        <label className="relative flex-1">
          <span className="sr-only">Search the database</span>
          <SearchIcon className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-muted" />
          <input
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (!e.target.value) setQuery("");
            }}
            placeholder="Search by dog name, BPKC ID or bloodline..."
            className="h-12 w-full rounded-lg bg-white pr-3 pl-10 text-sm text-ink outline-none placeholder:text-ink-muted focus-visible:ring-2 focus-visible:ring-brand/30"
          />
        </label>
        <div className="grid grid-cols-3 gap-2 lg:flex">
          <Select
            value={breed}
            onValueChange={(v) => {
              setBreed(v);
              setVisible(PAGE_SIZE);
            }}
          >
            <SelectTrigger
              className={cn(filterTrigger, "w-full lg:w-auto lg:min-w-[73px]")}
              aria-label="Breed"
            >
              <SelectValue placeholder="Breed">
                {breed === ALL ? "Breed" : breed}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All breeds</SelectItem>
              {BREEDS.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={sex}
            onValueChange={(v) => {
              setSex(v);
              setVisible(PAGE_SIZE);
            }}
          >
            <SelectTrigger
              className={cn(filterTrigger, "w-full lg:w-auto lg:min-w-[73px]")}
              aria-label="Sex"
            >
              <SelectValue placeholder="Sex">
                {sex === ALL ? "Sex" : sex}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Any sex</SelectItem>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={status}
            onValueChange={(v) => {
              setStatus(v);
              setVisible(PAGE_SIZE);
            }}
          >
            <SelectTrigger
              className={cn(filterTrigger, "w-full lg:w-auto lg:min-w-[168px]")}
              aria-label="Registration status"
            >
              <SelectValue placeholder="Registration status">
                {status === ALL ? "Registration status" : status}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Any status</SelectItem>
              <SelectItem value="Registered">Registered</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="submit"
          className="h-[46px] rounded-lg px-8 text-sm font-medium lg:w-[111px]"
        >
          Search
        </Button>
      </form>

      <section className="mt-[65px] flex flex-col gap-2.5">
        <h2 className="text-base leading-9 font-bold text-[#1f2937]">
          {results.length} {results.length === 1 ? "Dog" : "Dogs"} Found
        </h2>
        {results.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-slate-200 p-12 text-center text-ink-muted">
            <p>
              No dogs match your search. Try a different name, BPKC ID or
              filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setDraft("");
                setQuery("");
                setBreed(ALL);
                setSex(ALL);
                setStatus(ALL);
              }}
              className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.slice(0, visible).map((dog) => (
              <DogCard key={dog.id} dog={dog} onView={() => view(dog)} />
            ))}
          </div>
        )}
      </section>

      {visible < results.length && (
        <div className="mt-6 flex justify-center">
          <Button
            type="button"
            variant="ghost"
            onClick={() =>
              signedIn ? setVisible((v) => v + PAGE_SIZE) : setGate(true)
            }
            className="h-12 rounded-lg border border-[#f9f5ff] bg-[#f9f5ff] px-5 text-base font-medium text-[#6941c6] shadow-xs hover:bg-[#f4ebff] hover:text-[#6941c6]"
          >
            <ArrowDownIcon className="size-5" /> Load more
          </Button>
        </div>
      )}

      <SignInGate
        open={gate}
        onOpenChange={setGate}
        message="Create a free account to view full pedigrees or use the simulator."
        backLabel="Back to Database"
      />
    </main>
  );
}
