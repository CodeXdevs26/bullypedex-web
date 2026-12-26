"use client";

/** "Upload Dog Photos" (Figma 44089:15565 empty, 44089:15722 partial, 44089:15892 complete). */
import { CameraIcon, CircleCheckIcon, LockIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PHOTO_SLOTS, type PhotoSlotKey } from "@/lib/mock/registry";
import { useFilePicker } from "./file-fields";
import { BackLink, ContinueButton, FlowHeading, FlowShell } from "./flow-ui";
import { type FileMeta, flowHref, useRegistration } from "./registration-store";

function PhotoBox({
  slot,
  value,
  onChange,
}: {
  slot: (typeof PHOTO_SLOTS)[number];
  value?: FileMeta;
  onChange: (f?: FileMeta) => void;
}) {
  const picker = useFilePicker((f) => onChange(f), "image/*");
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#e5e5e5]/90 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center">
          <span className="rounded-md bg-lavender px-2.5 py-0.5 text-xs leading-[18px] font-extrabold text-brand">
            {slot.index}
          </span>
          <h3 className="px-2.5 text-base leading-6 font-bold text-[#171717]">
            {slot.title}
          </h3>
        </div>
        {value ? (
          <span className="flex items-center gap-1 px-1 py-1 text-xs leading-4 font-medium text-[#0e0d12]">
            <CircleCheckIcon className="size-4 fill-[#0e0d12] text-white" />{" "}
            Verified
          </span>
        ) : (
          <span className="flex items-center gap-1 rounded-full border border-rose-100 bg-[#dcc1fc]/20 px-2.5 py-1 text-[11px] leading-[17px] font-semibold text-brand">
            <span className="size-1.5 rounded-full bg-brand" /> Required
          </span>
        )}
      </div>

      {value?.url ? (
        <div className="flex flex-col gap-3">
          {/* biome-ignore lint/performance/noImgElement: local object URL preview */}
          <img
            src={value.url}
            alt={`${slot.title} upload`}
            className="h-[207px] w-full rounded-xl object-cover"
          />
          <div className="flex items-center text-xs leading-4 font-semibold">
            <button
              type="button"
              onClick={picker.open}
              className="pr-1 text-ink underline underline-offset-2 hover:text-brand"
            >
              Replace
            </button>
            <span className="px-1.5 text-base text-[#c6c6cd]">|</span>
            <button
              type="button"
              onClick={() => onChange(undefined)}
              className="px-1 text-[#ba1a1a] hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[199px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#e5e5e5] bg-[#fafafa]/70 p-4 text-center">
          <Image
            src={slot.sample}
            alt=""
            width={140}
            height={93}
            className="h-[93px] w-auto object-contain"
          />
          <p className="pt-1 pb-3 text-sm leading-[18px] font-medium text-[#737373]">
            [ Dog position sample: {slot.hint} ]
          </p>
          <button
            type="button"
            onClick={picker.open}
            className="h-10 rounded-xl border border-[#e5e7eb] bg-lavender px-4 text-base leading-5 font-semibold text-[#4f35e5] transition-colors hover:bg-[#e3ddff]"
          >
            + Upload Photo
          </button>
        </div>
      )}
      {picker.inputs}
    </div>
  );
}

export function PhotoUpload() {
  const router = useRouter();
  const { state, update } = useRegistration();
  const photos = state.photos;
  const done = PHOTO_SLOTS.filter((s) => photos[s.key]).length;
  const missing = PHOTO_SLOTS.filter((s) => !photos[s.key]);

  const setPhoto = (key: PhotoSlotKey, f?: FileMeta) =>
    update({ photos: { ...photos, [key]: f } });

  return (
    <FlowShell>
      <div className="flex flex-col gap-6">
        <BackLink href={flowHref("/registry/apply", "single")} />
        <FlowHeading
          title={<span className="text-[#0a2540]">Upload Dog Photos</span>}
          subtitle="This is a mandatory three-photo requirement. You must upload all three before continuing."
        />
      </div>

      <div className="mt-6 flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <div className="flex rounded-2xl border border-[#e5e5e5]/80 bg-white p-4">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-lavender">
              <CameraIcon className="size-4 text-brand" />
            </span>
            <div className="flex flex-col gap-1 px-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base leading-[23px] font-bold text-[#171717]">
                  Add 3 Required Dog Photos
                </h2>
                <span className="rounded-full border border-[#878787]/10 bg-[#faf6ff] px-2 py-0.5 text-[10px] leading-3 font-semibold text-brand">
                  {done} of 3 Completed
                </span>
              </div>
              <p className="text-sm leading-[18px] text-[#737373]">
                Add clear photos of your dog from each required position. All 3
                positions must be uploaded to proceed.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PHOTO_SLOTS.map((slot) => (
              <PhotoBox
                key={slot.key}
                slot={slot}
                value={photos[slot.key]}
                onChange={(f) => setPhoto(slot.key, f)}
              />
            ))}
          </div>

          {done > 0 && done < 3 && (
            <div className="flex items-center justify-between gap-3 py-1">
              <p className="flex items-center gap-2 text-xs leading-4 font-medium text-[#331200]">
                <LockIcon className="size-3.5 shrink-0 text-[#331200]" />
                {missing.length} photo{missing.length > 1 ? "s" : ""} remaining
                (Upload {missing.map((m) => m.label).join(" & ")} photograph to
                unlock Continue)
              </p>
              <span className="text-[10px] leading-[14px] font-bold text-[#331200]">
                {done}/3
              </span>
            </div>
          )}
        </div>

        <div className="flex">
          <ContinueButton
            disabled={done < 3}
            onClick={() => {
              if (done < 3)
                return toast.error("Upload all 3 photos to continue.");
              router.push(flowHref("/registry/apply/review", "single"));
            }}
          />
        </div>
      </div>
    </FlowShell>
  );
}
