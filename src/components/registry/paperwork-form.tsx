"use client";

/** Permanent registration — "Upload Registration Paperwork" (Figma 44090:22445). */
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
import { CURRENT_REGISTRIES } from "@/lib/mock/registry";
import {
  DashedAddButton,
  DocumentField,
  FilePreviewItem,
  useFilePicker,
} from "./file-fields";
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
import {
  flowHref,
  type Paperwork,
  useRegistration,
} from "./registration-store";

export function PaperworkForm() {
  const router = useRouter();
  const { state, update } = useRegistration();
  const [pw, setPw] = useState<Paperwork>(state.paperwork);
  const [errors, setErrors] = useState<
    Partial<Record<"registry" | "number" | "front", string>>
  >({});
  const extraPicker = useFilePicker((f) =>
    setPw((p) => ({ ...p, extras: [...p.extras, f] })),
  );

  const patch = (p: Partial<Paperwork>) => {
    setPw((cur) => ({ ...cur, ...p }));
    setErrors((e) => ({
      ...e,
      ...Object.fromEntries(Object.keys(p).map((k) => [k, undefined])),
    }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!pw.registry) next.registry = "Select the current registry.";
    if (!pw.number.trim())
      next.number = "Enter the current registration number.";
    if (!pw.front) next.front = "Upload the front of the paperwork.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please complete the required fields.");
      return;
    }
    update({ paperwork: pw });
    router.push(flowHref("/registry/apply/review", "permanent"));
  };

  return (
    <FlowShell>
      <div className="flex flex-col gap-6">
        <BackLink href="/registry/how-it-works/permanent" />
        <FlowHeading
          title="Upload Registration Paperwork"
          subtitle="Fill in the details for the dog"
        />
      </div>

      <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <FieldLabel className="text-base">
              Current Registration Name *
            </FieldLabel>
            <Select
              value={pw.registry}
              onValueChange={(v) => patch({ registry: v })}
            >
              <PillSelectTrigger
                className="h-[38px]!"
                aria-label="Current registry"
                aria-invalid={!!errors.registry}
              >
                <SelectValue placeholder="ABKC (American Bully Kennel Club)" />
              </PillSelectTrigger>
              <SelectContent>
                {CURRENT_REGISTRIES.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError message={errors.registry} />
          </div>
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="reg-number" className="text-base">
              Current Registration Number *
            </FieldLabel>
            <PillInput
              id="reg-number"
              placeholder="ABKC-2024-88492X"
              value={pw.number}
              onChange={(e) => patch({ number: e.target.value })}
              aria-invalid={!!errors.number}
              className="h-[38px] border-[#d1d5db]"
            />
            <FieldError message={errors.number} />
          </div>

          <DocumentField
            label="Front of Paperwork *"
            value={pw.front}
            onChange={(front) => patch({ front })}
            error={errors.front}
          />
          <DocumentField
            label="Back of Paperwork (If applicable)"
            value={pw.back}
            onChange={(back) => patch({ back })}
          />

          <div className="flex flex-col gap-2">
            <span className="text-base leading-5 font-bold text-[#374151]">
              Additional Documents{" "}
              <span className="font-normal">(Optional)</span>
            </span>
            <p className="text-xs leading-[18px] font-medium text-ink-muted">
              Upload any supporting documents required for this dog&apos;s
              registration.
            </p>
            {pw.extras.map((f, i) => (
              <FilePreviewItem
                key={`${f.name}-${i}`}
                file={f}
                onRemove={() =>
                  setPw((p) => ({
                    ...p,
                    extras: p.extras.filter((_, j) => j !== i),
                  }))
                }
              />
            ))}
            <DashedAddButton onClick={extraPicker.open}>
              Add Document
            </DashedAddButton>
            {extraPicker.inputs}
          </div>
        </div>

        <div className="flex">
          <ContinueButton type="submit" />
        </div>
      </form>
    </FlowShell>
  );
}
