"use client";

import { CloudUploadIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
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
import {
  COUNTRIES,
  COUNTRY_STANDING_OPTIONS,
  DOG_OWNERSHIP_OPTIONS,
} from "@/lib/mock/account";
import { BREEDS, DOGS } from "@/lib/mock/core";
import { cn } from "@/lib/utils";
import { FieldError, readImage } from "./account-fields";
import { AccountHeading } from "./account-shell";
import { useMyDogs } from "./dogs-store";

type Values = {
  owner: string;
  sire: string;
  dam: string;
  regName: string;
  breed: string;
  kennel: string;
  gender: string;
  birthDate: string;
  birthCountry: string;
  standing: string;
  color: string;
  height: string;
  weight: string;
  dna: string;
};
type Errors = Partial<Record<keyof Values | "image", string>>;

const INITIAL: Values = {
  owner: DOG_OWNERSHIP_OPTIONS[0],
  sire: "",
  dam: "",
  regName: "",
  breed: "",
  kennel: "",
  gender: "",
  birthDate: "",
  birthCountry: "",
  standing: "",
  color: "",
  height: "",
  weight: "",
  dna: "",
};

const inputCls =
  "h-[42px] w-full rounded-lg border border-[#dde2e5] bg-white px-3 text-sm text-[#374151] outline-none transition-colors placeholder:text-base placeholder:text-[#9ca3af] focus:border-brand aria-invalid:border-danger";
const triggerCls =
  "h-[47px]! w-full rounded-lg border-[#dde2e5] bg-white px-3.5 text-sm text-[#374151] shadow-none aria-invalid:border-danger";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-[11px] leading-[16.5px] font-semibold tracking-[0.6px] text-ink-muted uppercase"
    >
      {children}
      {required && <span className="text-[#ef4444]"> *</span>}
    </label>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-1 text-[11px] leading-[16.5px] text-[#8e8e93]">
      {children}
    </p>
  );
}

function SelectField({
  id,
  value,
  onChange,
  options,
  placeholder,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder: string;
  invalid?: boolean;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id} aria-invalid={invalid} className={triggerCls}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper" className="max-h-72">
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Add Dog (Figma 44632:5496). */
export function AddDogForm() {
  const router = useRouter();
  const { dogs, add } = useMyDogs();
  const [v, setV] = React.useState<Values>(INITIAL);
  const [image, setImage] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Errors>({});
  const [dragging, setDragging] = React.useState(false);

  const setField = (k: keyof Values, value: string) => {
    setV((x) => ({ ...x, [k]: value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const bind = (k: keyof Values) => ({
    id: `dog-${k}`,
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setField(k, e.target.value),
    "aria-invalid": !!errors[k],
  });

  const takeFile = async (file?: File) => {
    if (!file) return;
    if (!/image\/(png|jpe?g)/.test(file.type)) {
      toast.error("Please upload a PNG or JPG image");
      return;
    }
    try {
      setImage(await readImage(file, 5_000_000));
      setErrors((x) => ({ ...x, image: undefined }));
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!v.regName.trim()) next.regName = "Registration name is required";
    if (!v.breed) next.breed = "Select a breed";
    if (!v.gender) next.gender = "Select a gender";
    if (!v.color.trim()) next.color = "Color is required";
    if (!image) next.image = "Upload a photo of your dog";
    if (v.height && Number.isNaN(Number(v.height)))
      next.height = "Height must be a number";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please complete the required fields");
      document.getElementById(`dog-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    add({
      name: v.regName.trim(),
      breed: v.breed,
      gender: v.gender,
      color: v.color.trim(),
      kennel: v.kennel.trim(),
      birthDate: v.birthDate,
      image: image as string,
    });
    toast.success(`${v.regName.trim()} has been added to your account`);
    setV(INITIAL);
    setImage(null);
    router.push("/account/dogs");
  };

  const males = DOGS.filter((d) => d.sex === "Male");
  const females = DOGS.filter((d) => d.sex === "Female");

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AccountHeading>Add Dog</AccountHeading>
        <Link
          href="/account/dogs"
          className="text-sm font-semibold text-brand hover:underline"
        >
          My Dogs{dogs.length ? ` (${dogs.length})` : ""}
        </Link>
      </div>
      <form noValidate onSubmit={onSubmit} className="mt-6 space-y-5">
        <div>
          <Label htmlFor="dog-owner">Are you the owner of this dog?</Label>
          <SelectField
            id="dog-owner"
            value={v.owner}
            onChange={(x) => setField("owner", x)}
            options={DOG_OWNERSHIP_OPTIONS}
            placeholder="Select"
          />
          <p className="mt-2 max-w-[840px] text-[11px] leading-[19px] text-ink-muted">
            Only dogs that belong to you will have pedigrees. You can add dogs
            that are owned by others, but they will not show in search results
            nor will they have an online pedigree.
          </p>
        </div>

        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="dog-sire">Sire</Label>
            <input
              {...bind("sire")}
              list="dog-sire-list"
              placeholder="Type to search..."
              className={inputCls}
            />
            <datalist id="dog-sire-list">
              {males.map((d) => (
                <option key={d.id} value={`${d.name} (${d.bpkcId})`} />
              ))}
            </datalist>
            <Hint>Type to search</Hint>
          </div>
          <div>
            <Label htmlFor="dog-dam">Dam</Label>
            <input
              {...bind("dam")}
              list="dog-dam-list"
              placeholder="Type to search..."
              className={inputCls}
            />
            <datalist id="dog-dam-list">
              {females.map((d) => (
                <option key={d.id} value={`${d.name} (${d.bpkcId})`} />
              ))}
            </datalist>
            <Hint>Type to search</Hint>
          </div>
          <div>
            <Label htmlFor="dog-regName" required>
              Registration name
            </Label>
            <input {...bind("regName")} className={inputCls} />
            <FieldError>{errors.regName}</FieldError>
          </div>
          <div>
            <Label htmlFor="dog-breed" required>
              Dog breed
            </Label>
            <SelectField
              id="dog-breed"
              value={v.breed}
              onChange={(x) => setField("breed", x)}
              options={BREEDS}
              placeholder="Select breed"
              invalid={!!errors.breed}
            />
            <FieldError>{errors.breed}</FieldError>
          </div>
          <div>
            <Label htmlFor="dog-kennel">Kennel name</Label>
            <input {...bind("kennel")} className={inputCls} />
          </div>
          <div>
            <Label htmlFor="dog-gender" required>
              Gender
            </Label>
            <SelectField
              id="dog-gender"
              value={v.gender}
              onChange={(x) => setField("gender", x)}
              options={["Male", "Female"]}
              placeholder="Select gender"
              invalid={!!errors.gender}
            />
            <FieldError>{errors.gender}</FieldError>
          </div>
          <div>
            <Label htmlFor="dog-birthDate">Birth date</Label>
            <input
              {...bind("birthDate")}
              type="date"
              className={cn(
                inputCls,
                "h-11 text-base",
                !v.birthDate && "text-ink-muted",
              )}
            />
            <Hint>To update the birthdate please contact us</Hint>
          </div>
          <div>
            <Label htmlFor="dog-birthCountry">Birth country</Label>
            <SelectField
              id="dog-birthCountry"
              value={v.birthCountry}
              onChange={(x) => setField("birthCountry", x)}
              options={COUNTRIES}
              placeholder="Select country"
            />
          </div>
          <div>
            <Label htmlFor="dog-standing">Country standing</Label>
            <SelectField
              id="dog-standing"
              value={v.standing}
              onChange={(x) => setField("standing", x)}
              options={COUNTRY_STANDING_OPTIONS}
              placeholder="Select standing"
            />
          </div>
          <div>
            <Label htmlFor="dog-color" required>
              Color
            </Label>
            <input {...bind("color")} className={cn(inputCls, "h-[47px]")} />
            <FieldError>{errors.color}</FieldError>
          </div>
          <div>
            <Label htmlFor="dog-height">Height (inches)</Label>
            <input
              {...bind("height")}
              inputMode="decimal"
              className={inputCls}
            />
            <FieldError>{errors.height}</FieldError>
          </div>
          <div>
            <Label htmlFor="dog-weight">Weight</Label>
            <input {...bind("weight")} className={inputCls} />
          </div>
        </div>

        <div>
          <Label htmlFor="dog-dna">DNA</Label>
          <input {...bind("dna")} className={inputCls} />
        </div>

        <div>
          <Label htmlFor="dog-image" required>
            Dog image
          </Label>
          {image ? (
            <div className="relative h-[155px] w-fit overflow-hidden rounded-xl border border-[#d2d6dc]">
              <Image
                src={image}
                alt="Dog preview"
                width={220}
                height={155}
                className="h-full w-auto object-cover"
              />
              <button
                type="button"
                onClick={() => setImage(null)}
                aria-label="Remove image"
                className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-white/90 text-ink shadow"
              >
                <XIcon className="size-4" />
              </button>
            </div>
          ) : (
            <label
              htmlFor="dog-image"
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                void takeFile(e.dataTransfer.files?.[0]);
              }}
              className={cn(
                "flex h-[155px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors",
                dragging
                  ? "border-brand bg-lavender-soft"
                  : errors.image
                    ? "border-danger"
                    : "border-[#d2d6dc] hover:border-brand",
              )}
            >
              <CloudUploadIcon
                className="size-8 text-[#9ca3af]"
                strokeWidth={1.5}
              />
              <span className="mt-3 text-xs leading-4 font-bold tracking-[0.3px] text-[#374151]">
                CLICK TO UPLOAD{" "}
                <span className="font-medium text-[#6b7280]">
                  OR DRAG AND DROP
                </span>
              </span>
              <span className="mt-1 text-[11px] leading-[16.5px] font-medium text-[#9ca3af]">
                PNG OR JPG
              </span>
            </label>
          )}
          <input
            id="dog-image"
            type="file"
            accept="image/png,image/jpeg"
            className="sr-only"
            onChange={(e) => {
              void takeFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <FieldError>{errors.image}</FieldError>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="h-10 rounded-lg bg-[#8075ff] px-6 text-[13px] font-bold tracking-[0.6px] text-white uppercase shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-brand"
          >
            Add Dog
          </button>
        </div>
      </form>
    </div>
  );
}
