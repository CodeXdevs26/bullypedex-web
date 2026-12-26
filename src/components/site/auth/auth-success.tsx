import Image from "next/image";
import Link from "next/link";
import { AuthCard } from "./auth-card";

/** Success state (Figma web p22 "You're All Set!" / p25 "Account Created"). */
export function AuthSuccess({
  title,
  description,
  href = "/",
}: {
  title: string;
  description: string;
  /** Where "Continue" goes (the page that sent the visitor to sign in, or home). */
  href?: string;
}) {
  return (
    <AuthCard className="text-center">
      <div className="flex flex-col items-center gap-3">
        <Image
          src="/figma/registry/success-check.webp"
          alt=""
          width={88}
          height={88}
          className="size-[88px]"
        />
        <div className="mt-6 flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-ink">{title}</h1>
          <p className="mx-auto max-w-[380px] text-sm text-[#9ca3af]">
            {description}
          </p>
        </div>
        <Link
          href={href}
          className="mt-4 inline-flex h-12 w-full max-w-[350px] items-center justify-center rounded-full bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Continue
        </Link>
      </div>
    </AuthCard>
  );
}
