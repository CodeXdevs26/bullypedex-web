"use client";

/** Single registration — "Registration Application" dog form (Figma 44089:15428). */
import { CalendarIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { BREEDS } from "@/lib/mock/core";
import { cn } from "@/lib/utils";
import {
  BackLink,
  ContinueButton,
  FieldError,
  FieldLabel,
  FlowHeading,
  FlowShell,
  PillInput,
  PillSelectTrigger,
} from "./flow-ui";
import { type DogInfo, flowHref, useRegistration } from "./registration-store";

export function DogInfoForm() {
  const router = useRouter();
  const { state, update } = useRegistration();
  const [dog, setDog] = useState<DogInfo>(state.dog);
  const [errors, setErrors] = useState<Partial<Record<keyof DogInfo, string>>>(
    {},
  );

  const set = <K extends keyof DogInfo>(key: K, value: DogInfo[K]) => {
    setDog((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!dog.name.trim()) next.name = "Enter the registered dog name.";
    if (!dog.breed) next.breed = "Select a breed.";
    if (!dog.dob) next.dob = "Enter the date of birth.";
    if (!dog.color.trim()) next.color = "Enter the primary color & pattern.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please complete the required fields.");
      return;
    }
    update({ dog });
    router.push(flowHref("/registry/apply/photos", "single"));
  };

  return (
    <FlowShell>
      <div className="flex flex-col gap-6">
        <BackLink href="/registry/how-it-works/single" />
        <FlowHeading
          title="Registration Application"
          subtitle="Fill in the details for the dog"
        />
      </div>

      <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-10">
        <section className="flex flex-col gap-6">
          <h2 className="text-lg leading-5 font-bold text-[#374151]">
            Dog Information
          </h2>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <FieldLabel htmlFor="dog-name">Registered Dog Name *</FieldLabel>
              <PillInput
                id="dog-name"
                placeholder="e.g. Ironclads King Titan"
                value={dog.name}
                onChange={(e) => set("name", e.target.value)}
                aria-invalid={!!errors.name}
              />
              <FieldError message={errors.name} />
            </div>

            <div className="flex flex-col gap-2">
              <FieldLabel className="font-semibold">Breed *</FieldLabel>
              <Select value={dog.breed} onValueChange={(v) => set("breed", v)}>
                <PillSelectTrigger
                  aria-invalid={!!errors.breed}
                  aria-label="Breed"
                >
                  <SelectValue placeholder="Select breed" />
                </PillSelectTrigger>
                <SelectContent>
                  {BREEDS.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError message={errors.breed} />
            </div>

            <div className="flex flex-col gap-2">
              <FieldLabel>Biological Sex *</FieldLabel>
              <div className="grid grid-cols-2 rounded-xl border border-slate-200/70 bg-white/90 p-1">
                {(["Male", "Female"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={dog.sex === s}
                    onClick={() => set("sex", s)}
                    className={cn(
                      "h-8 rounded-lg text-sm leading-4 transition-colors",
                      dog.sex === s
                        ? "bg-brand font-medium text-white shadow-xs"
                        : "text-ink-muted hover:text-ink",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <FieldLabel htmlFor="dog-dob">Date of Birth *</FieldLabel>
              <div className="relative">
                <PillInput
                  id="dog-dob"
                  type="date"
                  value={dog.dob}
                  max={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => set("dob", e.target.value)}
                  aria-invalid={!!errors.dob}
                  className="h-[38px] pr-10 text-[#374151] [&::-webkit-calendar-picker-indicator]:opacity-0"
                />
                <CalendarIcon className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#374151]" />
              </div>
              <FieldError message={errors.dob} />
            </div>

            <div className="flex flex-col gap-2">
              <FieldLabel htmlFor="dog-color">
                Primary Color &amp; Pattern *
              </FieldLabel>
              <PillInput
                id="dog-color"
                placeholder="e.g. Blue Fawn / White Markings"
                value={dog.color}
                onChange={(e) => set("color", e.target.value)}
                aria-invalid={!!errors.color}
              />
              <FieldError message={errors.color} />
            </div>

            <div className="flex flex-col gap-2">
              <FieldLabel htmlFor="dog-chip">
                Microchip Identification
              </FieldLabel>
              <PillInput
                id="dog-chip"
                inputMode="numeric"
                placeholder="982100000438301"
                value={dog.microchip}
                onChange={(e) =>
                  set(
                    "microchip",
                    e.target.value.replace(/[^0-9]/g, "").slice(0, 15),
                  )
                }
                className="h-[38px]"
              />
            </div>
          </div>
        </section>

        <div className="flex">
          <ContinueButton type="submit" />
        </div>
      </form>
    </FlowShell>
  );
}
