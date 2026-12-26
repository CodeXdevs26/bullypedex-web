"use client";

import { CameraIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import { toast } from "sonner";
import { ACCOUNT_PROFILE } from "@/lib/mock/account";
import { useSession } from "@/lib/session";
import {
  boxInputCls,
  LabeledField,
  PrimaryPillButton,
  readImage,
} from "./account-fields";
import { AccountHeading } from "./account-shell";

type Values = {
  first: string;
  last: string;
  email: string;
  phone: string;
  location: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const labelCls =
  "mb-2.5 px-1 text-xs leading-[18px] font-normal text-[#594139]";

/** Personal Information (Figma 44403:4995). */
export function PersonalInfoForm() {
  const { user, update } = useSession();
  const [first = ACCOUNT_PROFILE.firstName, ...rest] = (user?.name ?? "")
    .split(" ")
    .filter(Boolean);
  const [values, setValues] = React.useState<Values>({
    first,
    last: rest.join(" ") || (user?.name ? "" : ACCOUNT_PROFILE.lastName),
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    location: user?.location ?? "",
  });
  // Only a photo the member uploaded counts; the default avatar keeps "Add profile photo".
  const [photo, setPhoto] = React.useState<string | null>(
    user?.avatar?.startsWith("data:") ? user.avatar : null,
  );
  const [errors, setErrors] = React.useState<Errors>({});

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      setPhoto(await readImage(file));
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!values.first.trim()) next.first = "First name is required";
    if (!values.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email address";
    if (values.phone && !/^[+()\d\s-]{7,}$/.test(values.phone))
      next.phone = "Enter a valid phone number";
    setErrors(next);
    if (Object.keys(next).length) return;
    update({
      name: `${values.first.trim()} ${values.last.trim()}`.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      location: values.location.trim(),
      ...(photo ? { avatar: photo } : {}),
    });
    toast.success("Personal information saved");
  };

  return (
    <div>
      <AccountHeading>Personal Information</AccountHeading>
      <form noValidate onSubmit={onSubmit} className="mt-4 space-y-4">
        <label className="flex cursor-pointer items-center gap-3 rounded-[14px] border-[0.8px] border-[#e5e7eb] bg-white p-3 transition-colors hover:border-brand">
          <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-[14px] bg-[#f3f4f6] text-[#99a1af]">
            {photo ? (
              <Image
                src={photo}
                alt="Profile photo preview"
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              <CameraIcon className="size-5" />
            )}
          </span>
          <span>
            <span className="block text-[13px] leading-[19.5px] font-semibold text-[#1a1f36]">
              {photo ? "Change profile photo" : "Add profile photo"}
            </span>
            <span className="block max-w-[210px] text-[11px] leading-[16.5px] text-[#99a1af]">
              Optional · Recommended for govt applications
            </span>
          </span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={onPhoto}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <LabeledField
            label="First name"
            htmlFor="pi-first"
            labelClassName={labelCls}
            error={errors.first}
          >
            <input
              id="pi-first"
              value={values.first}
              onChange={set("first")}
              aria-invalid={!!errors.first}
              className={boxInputCls}
            />
          </LabeledField>
          <LabeledField
            label="Last name"
            htmlFor="pi-last"
            labelClassName={labelCls}
            error={errors.last}
          >
            <input
              id="pi-last"
              value={values.last}
              onChange={set("last")}
              className={boxInputCls}
            />
          </LabeledField>
        </div>
        <LabeledField
          label="Email"
          htmlFor="pi-email"
          labelClassName={labelCls}
          error={errors.email}
        >
          <input
            id="pi-email"
            type="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            className={boxInputCls}
          />
        </LabeledField>
        <LabeledField
          label="Phone"
          htmlFor="pi-phone"
          labelClassName={labelCls}
          error={errors.phone}
        >
          <input
            id="pi-phone"
            type="tel"
            value={values.phone}
            onChange={set("phone")}
            placeholder="+1 (555) 000-0000"
            aria-invalid={!!errors.phone}
            className={boxInputCls}
          />
        </LabeledField>
        <LabeledField
          label="Location"
          htmlFor="pi-location"
          labelClassName={labelCls}
          error={errors.location}
        >
          <input
            id="pi-location"
            value={values.location}
            onChange={set("location")}
            placeholder="City, State"
            className={boxInputCls}
          />
        </LabeledField>
        <div className="pt-2">
          <PrimaryPillButton type="submit">Save</PrimaryPillButton>
        </div>
      </form>
    </div>
  );
}
