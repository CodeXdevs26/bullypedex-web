"use client";

import { Loader2Icon } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_SUBJECTS } from "@/lib/mock/site";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { EMAIL_RE } from "./subscribe-form";

type Values = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const fieldClass =
  "h-12 rounded-lg border-[#e6e8ec] bg-[#f7f9fb] px-4 text-base shadow-none placeholder:text-[#9a8f8a] focus-visible:border-brand focus-visible:ring-brand/20 md:text-base";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim()))
    e.email = "Please enter a valid email address.";
  if (!v.subject) e.subject = "Please choose a subject.";
  if (v.message.trim().length < 10)
    e.message = "Your message should be at least 10 characters.";
  return e;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-[#594139]">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}

/** "Send us a message" card (Figma 43667:24243). */
export function ContactForm() {
  const { user } = useSession();
  const [values, setValues] = React.useState<Values>({
    name: "",
    email: "",
    subject: CONTACT_SUBJECTS[0],
    message: "",
  });
  const [errors, setErrors] = React.useState<Errors>({});
  const [sending, setSending] = React.useState(false);

  // Prefill from the mock session once it is known.
  React.useEffect(() => {
    if (user)
      setValues((v) => ({
        ...v,
        name: v.name || user.name,
        email: v.email || user.email,
      }));
  }, [user]);

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setValues((v) => ({ ...v, subject: CONTACT_SUBJECTS[0], message: "" }));
      toast.success("Message sent", {
        description:
          "Thanks for reaching out. Our team will reply within 1 business day.",
      });
    }, 700);
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-2xl border border-[#eceef2] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(16,13,37,0.18)] md:p-10"
    >
      <h2 className="text-2xl font-semibold text-[#191c1e]">
        Send us a message
      </h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Your name" error={errors.name}>
          <Input
            id="contact-name"
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="John Doe"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={fieldClass}
          />
        </Field>
        <Field id="contact-email" label="Email address" error={errors.email}>
          <Input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            placeholder="john@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={fieldClass}
          />
        </Field>
      </div>
      <Field id="contact-subject" label="Subject" error={errors.subject}>
        <Select value={values.subject} onValueChange={set("subject")}>
          <SelectTrigger
            id="contact-subject"
            aria-invalid={!!errors.subject}
            className={cn(fieldClass, "w-full data-[size=default]:h-12")}
          >
            <SelectValue placeholder="Choose a subject" />
          </SelectTrigger>
          <SelectContent>
            {CONTACT_SUBJECTS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field id="contact-message" label="Message" error={errors.message}>
        <Textarea
          id="contact-message"
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          placeholder="How can we help you?"
          rows={5}
          aria-invalid={!!errors.message}
          className={cn(fieldClass, "min-h-[122px] resize-none py-3")}
        />
      </Field>
      <button
        type="submit"
        disabled={sending}
        className="mt-1 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#00214d] text-sm font-semibold text-white transition-colors hover:bg-[#001a3d] disabled:opacity-70"
      >
        {sending && <Loader2Icon className="size-4 animate-spin" />}
        {sending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
