"use client";

import { ImagePlusIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PedigreeEntry } from "@/lib/mock/admin";
import { BREEDS } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { usePedigree } from "./store";
import { BackLink } from "./table-kit";

const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Mexico",
  "Australia",
  "Germany",
];
const label =
  "block text-[11px] font-semibold tracking-wider text-ink-muted uppercase";
const input =
  "h-[42px] w-full rounded-lg border bg-white px-3 text-sm text-ink outline-none placeholder:text-[#9ca3af] focus:border-brand";
const hint = "text-[11px] text-[#8e8e93]";

function Labeled({
  text,
  error,
  children,
  className,
}: {
  text: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <span className={label}>{text}</span>
      {children}
      {error ? (
        <span className="block text-xs text-danger">{error}</span>
      ) : null}
    </div>
  );
}

function Pick({
  value,
  onChange,
  options,
  placeholder = "Select",
  error,
  ariaLabel,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder?: string;
  error?: string;
  ariaLabel: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={ariaLabel}
        aria-invalid={!!error}
        className={cn(
          "w-full rounded-lg bg-white text-sm data-[size=default]:h-[47px]",
          error ? "border-danger" : "border-[#e5e7eb]",
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** "Type to search" sire / dam picker backed by the pedigree database. */
function ParentSearch({
  sex,
  value,
  onChange,
  ariaLabel,
}: {
  sex: "Male" | "Female";
  value: PedigreeEntry | null;
  onChange: (p: PedigreeEntry | null) => void;
  ariaLabel: string;
}) {
  const { list } = usePedigree();
  const [q, setQ] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const s = q.trim().toLowerCase();
  const matches = list
    .filter(
      (p) =>
        p.sex === sex &&
        (!s ||
          p.name.toLowerCase().includes(s) ||
          p.bpkcId.toLowerCase().includes(s)),
    )
    .slice(0, 6);

  if (value) {
    return (
      <div className="flex h-[43px] items-center justify-between rounded-lg border border-brand bg-lavender-soft px-3 text-sm">
        <span className="truncate text-ink">
          {value.name}{" "}
          <span className="text-xs text-ink-muted">· {value.bpkcId}</span>
        </span>
        <button
          type="button"
          onClick={() => onChange(null)}
          aria-label={`Clear ${ariaLabel}`}
          className="grid size-7 place-items-center rounded-full hover:bg-white"
        >
          <XIcon className="size-4" />
        </button>
      </div>
    );
  }
  return (
    <div className="relative">
      <input
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Type to search..."
        aria-label={ariaLabel}
        className={cn(input, "h-[43px] border-[#e5e7eb] text-base")}
      />
      {open && matches.length ? (
        <ul className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-auto rounded-lg border border-[#e5e7eb] bg-white py-1 shadow-lg">
          {matches.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(m);
                  setQ("");
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-lavender-soft"
              >
                <Image
                  src={m.photo}
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 rounded-full object-cover"
                />
                <span className="min-w-0 flex-1 truncate text-ink">
                  {m.name}
                </span>
                <span className="text-xs text-ink-muted">{m.bpkcId}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** Figma "Add dog" (44638:10725). */
export function AddDogForm() {
  const router = useRouter();
  const { list, add } = usePedigree();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [ownerChoice, setOwnerChoice] = React.useState("I am the owner");
  const [sire, setSire] = React.useState<PedigreeEntry | null>(null);
  const [dam, setDam] = React.useState<PedigreeEntry | null>(null);
  const [f, setF] = React.useState({
    name: "",
    breed: "",
    kennel: "",
    gender: "",
    birth: "",
    birthCountry: "",
    standing: "",
    color: "",
    height: "",
    weight: "",
    dna: "",
  });
  const [image, setImage] = React.useState<{
    name: string;
    url: string;
  } | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (v: string) =>
    setF((cur) => ({ ...cur, [k]: v }));

  React.useEffect(
    () => () => {
      if (image) URL.revokeObjectURL(image.url);
    },
    [image],
  );

  const pickImage = (file?: File) => {
    if (!file) return;
    if (!/image\/(png|jpe?g)/.test(file.type)) {
      setErrors((e) => ({ ...e, image: "Use a PNG or JPG image" }));
      return;
    }
    setImage({ name: file.name, url: URL.createObjectURL(file) });
    setErrors((e) => ({ ...e, image: "" }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!f.name.trim()) next.name = "Registration name is required";
    if (!f.breed) next.breed = "Select a breed";
    if (!f.gender) next.gender = "Select a gender";
    if (!f.color.trim()) next.color = "Color is required";
    if (f.height && Number.isNaN(Number(f.height)))
      next.height = "Height must be a number";
    if (!image) next.image = "Upload a dog image";
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      toast.error("Please fill in the required fields");
      return;
    }
    const n = list.length + 1;
    const entry: PedigreeEntry = {
      id: `dog_new_${Date.now().toString(36)}`,
      bpkcId: `BPKC-00${3000 + n}`,
      name: f.name.trim(),
      breed: f.breed,
      sex: f.gender as "Male" | "Female",
      color: f.color.trim(),
      photo: "/doggo-1.jpg",
      ownerName:
        ownerChoice === "I am the owner"
          ? "Bully Pedex Admin"
          : "External owner",
      ownerEmail: "admin@bullypedex.com",
      registeredAt: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      verifiedAt: null,
      sireId: sire?.id,
      damId: dam?.id,
    };
    add(entry);
    toast.success(`${entry.name} added to the pedigree database`);
    router.push(`/admin/pedigree/${entry.id}`);
  };

  return (
    <div className="space-y-6">
      <BackLink href="/admin/pedigree" label="Back to Pedigree" />
      <form
        onSubmit={submit}
        noValidate
        className="space-y-6 rounded-xl border border-[#eef0f4] bg-white p-5 sm:p-8"
      >
        <h1 className="text-3xl font-bold text-[#141b2b] sm:text-[40px] sm:leading-[48px]">
          Add Dog
        </h1>

        <Labeled text="Are you the owner of this dog?">
          <Pick
            ariaLabel="Are you the owner of this dog?"
            value={ownerChoice}
            onChange={setOwnerChoice}
            options={["I am the owner", "Someone else owns this dog"]}
          />
          <p className="text-[11.5px] leading-4 text-[#8e8e93]">
            Only dogs that belong to you will have pedigrees. You can add dogs
            that are owned by others, but they will not show in search results
            nor will they have an online pedigree.
          </p>
        </Labeled>

        <div className="grid gap-6 md:grid-cols-2">
          <Labeled text="Sire">
            <ParentSearch
              sex="Male"
              value={sire}
              onChange={setSire}
              ariaLabel="Sire"
            />
            <p className={hint}>Type to search</p>
          </Labeled>
          <Labeled text="Dam">
            <ParentSearch
              sex="Female"
              value={dam}
              onChange={setDam}
              ariaLabel="Dam"
            />
            <p className={hint}>Type to search</p>
          </Labeled>

          <Labeled text="Registration Name *" error={errors.name}>
            <input
              value={f.name}
              onChange={(e) => set("name")(e.target.value)}
              aria-label="Registration name"
              className={cn(
                input,
                errors.name ? "border-danger" : "border-[#e5e7eb]",
              )}
            />
          </Labeled>
          <Labeled text="Dog Breed *" error={errors.breed}>
            <Pick
              ariaLabel="Dog breed"
              value={f.breed}
              onChange={set("breed")}
              options={BREEDS}
              error={errors.breed}
            />
          </Labeled>

          <Labeled text="Kennel Name">
            <input
              value={f.kennel}
              onChange={(e) => set("kennel")(e.target.value)}
              aria-label="Kennel name"
              className={cn(input, "border-[#e5e7eb]")}
            />
          </Labeled>
          <Labeled text="Gender *" error={errors.gender}>
            <Pick
              ariaLabel="Gender"
              value={f.gender}
              onChange={set("gender")}
              options={["Male", "Female"]}
              error={errors.gender}
            />
          </Labeled>

          <Labeled text="Birth Date">
            <input
              type="date"
              value={f.birth}
              onChange={(e) => set("birth")(e.target.value)}
              aria-label="Birth date"
              className={cn(input, "h-11 border-[#e5e7eb] text-[#6b7280]")}
            />
            <p className={hint}>To update the birthdate please contact us</p>
          </Labeled>
          <Labeled text="Birth Country">
            <Pick
              ariaLabel="Birth country"
              value={f.birthCountry}
              onChange={set("birthCountry")}
              options={COUNTRIES}
            />
          </Labeled>

          <Labeled text="Country Standing">
            <Pick
              ariaLabel="Country standing"
              value={f.standing}
              onChange={set("standing")}
              options={COUNTRIES}
            />
          </Labeled>
          <Labeled text="Color *" error={errors.color}>
            <input
              value={f.color}
              onChange={(e) => set("color")(e.target.value)}
              aria-label="Color"
              className={cn(
                input,
                errors.color ? "border-danger" : "border-[#e5e7eb]",
              )}
            />
          </Labeled>

          <Labeled text="Height (Inches)" error={errors.height}>
            <input
              inputMode="decimal"
              value={f.height}
              onChange={(e) => set("height")(e.target.value)}
              aria-label="Height in inches"
              className={cn(
                input,
                errors.height ? "border-danger" : "border-[#e5e7eb]",
              )}
            />
          </Labeled>
          <Labeled text="Weight">
            <input
              value={f.weight}
              onChange={(e) => set("weight")(e.target.value)}
              aria-label="Weight"
              className={cn(input, "border-[#e5e7eb]")}
            />
          </Labeled>

          <Labeled text="DNA" className="md:col-span-2">
            <input
              value={f.dna}
              onChange={(e) => set("dna")(e.target.value)}
              aria-label="DNA"
              className={cn(input, "border-[#e5e7eb]")}
            />
          </Labeled>

          <Labeled
            text="Dog Image *"
            error={errors.image}
            className="md:col-span-2"
          >
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                pickImage(e.dataTransfer.files[0]);
              }}
              className={cn(
                "flex min-h-[140px] w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed bg-[#fafafa] p-4 text-center hover:border-brand",
                errors.image ? "border-danger" : "border-[#e5e7eb]",
              )}
            >
              {image ? (
                <>
                  {/* biome-ignore lint/performance/noImgElement: local object URL preview */}
                  <img
                    src={image.url}
                    alt="Selected dog"
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                  <span className="text-xs text-ink-muted">
                    {image.name} — click to replace
                  </span>
                </>
              ) : (
                <>
                  <ImagePlusIcon className="size-7 text-[#9ca3af]" />
                  <span className="text-xs font-semibold tracking-wide text-[#374151]">
                    CLICK TO UPLOAD OR DRAG AND DROP
                  </span>
                  <span className="text-[11px] text-[#9ca3af]">PNG OR JPG</span>
                </>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => pickImage(e.target.files?.[0])}
            />
          </Labeled>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="h-10 rounded-lg bg-[#8075ff] px-6 text-[13px] font-semibold tracking-wide text-white hover:bg-brand"
          >
            ADD DOG
          </button>
        </div>
      </form>
    </div>
  );
}
