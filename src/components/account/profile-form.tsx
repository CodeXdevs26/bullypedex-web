"use client";

import { CameraIcon, PencilIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ACCOUNT_PROFILE, COUNTRIES } from "@/lib/mock/account";
import { useSession } from "@/lib/session";
import {
  LabeledField,
  PrimaryPillButton,
  pillInputCls,
  readImage,
} from "./account-fields";

type Errors = Partial<
  Record<"name" | "country" | "phone" | "city" | "street", string>
>;

/** Edit profile (Figma 44402:24499) — also rendered at /account. */
export function ProfileForm() {
  const { user, update } = useSession();
  const [name, setName] = React.useState(user?.name ?? "");
  const [country, setCountry] = React.useState<string>(
    user?.country ?? ACCOUNT_PROFILE.country,
  );
  const [phone, setPhone] = React.useState(
    user?.phone || ACCOUNT_PROFILE.phone,
  );
  const [city, setCity] = React.useState(user?.city ?? ACCOUNT_PROFILE.city);
  const [street, setStreet] = React.useState(
    user?.street ?? ACCOUNT_PROFILE.street,
  );
  const [avatar, setAvatar] = React.useState(user?.avatar ?? "/doggo-1.jpg");
  const [cover, setCover] = React.useState(
    user?.cover ?? ACCOUNT_PROFILE.cover,
  );
  const [errors, setErrors] = React.useState<Errors>({});

  const pick =
    (setter: (url: string) => void) =>
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        setter(await readImage(file));
      } catch (err) {
        toast.error((err as Error).message);
      }
    };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = "Name is required";
    if (!country) next.country = "Select your country";
    if (!/^[+()\d\s-]{7,}$/.test(phone.trim()))
      next.phone = "Enter a valid phone number";
    if (!city.trim()) next.city = "City is required";
    if (!street.trim()) next.street = "Street address is required";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    update({
      name: name.trim(),
      avatar,
      country,
      phone: phone.trim(),
      city: city.trim(),
      street: street.trim(),
      cover,
    });
    toast.success("Profile updated");
  };

  return (
    <div>
      <h1 className="text-2xl leading-9 font-extrabold text-ink">Profile</h1>

      <form noValidate onSubmit={onSubmit} className="mt-2.5">
        {/* Cover + avatar */}
        <div className="relative overflow-hidden rounded-[18.6px] border border-[#e2e8f0]/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <div className="relative h-[180px] bg-[#0f172a] sm:h-[247px]">
            <Image
              src={cover}
              alt="Profile cover"
              fill
              sizes="(min-width: 1312px) 976px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/40" />
            <label className="absolute top-[23px] right-5 grid size-[45px] cursor-pointer place-items-center rounded-full bg-[#8f43e2] text-white transition-opacity hover:opacity-90">
              <PencilIcon className="size-5" />
              <span className="sr-only">Change cover photo</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={pick(setCover)}
              />
            </label>
          </div>
          <div className="relative h-[88px] px-6">
            <div className="absolute -top-[49px] left-6 size-[111px] rounded-full border-[3px] border-white bg-[#0f172a] shadow-[0_6px_8px_-5px_rgba(0,0,0,0.1)]">
              <span className="relative block size-full overflow-hidden rounded-full">
                <Image
                  src={avatar}
                  alt={name || "Profile photo"}
                  fill
                  sizes="111px"
                  className="object-cover"
                />
              </span>
              <label className="absolute right-[-12px] bottom-[2px] grid size-[37px] cursor-pointer place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover">
                <CameraIcon className="size-[18px]" />
                <span className="sr-only">Change profile photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={pick(setAvatar)}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="mt-[3px] space-y-4">
          <LabeledField label="Name *" htmlFor="pf-name" error={errors.name}>
            <input
              id="pf-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              className={pillInputCls}
            />
          </LabeledField>
          <LabeledField
            label="Country *"
            htmlFor="pf-country"
            error={errors.country}
            className="pt-2"
          >
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger
                id="pf-country"
                className="h-11! w-full rounded-3xl border-[#e2e8f0] bg-white px-[14px] text-sm text-ink shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
              >
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent position="popper">
                {COUNTRIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </LabeledField>
          <LabeledField label="Phone *" htmlFor="pf-phone" error={errors.phone}>
            <input
              id="pf-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              aria-invalid={!!errors.phone}
              className={pillInputCls}
            />
          </LabeledField>
          <LabeledField label="City *" htmlFor="pf-city" error={errors.city}>
            <input
              id="pf-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-invalid={!!errors.city}
              className={pillInputCls}
            />
          </LabeledField>
          <LabeledField
            label="Street Address *"
            htmlFor="pf-street"
            error={errors.street}
          >
            <input
              id="pf-street"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              aria-invalid={!!errors.street}
              className={pillInputCls}
            />
          </LabeledField>
          <PrimaryPillButton type="submit">Save Changes</PrimaryPillButton>
        </div>
      </form>
    </div>
  );
}
