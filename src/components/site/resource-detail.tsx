"use client";

import { ArrowLeftIcon, HeartIcon, Share2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { LimitAccessPanel } from "@/components/database/access";
import { findResource } from "@/lib/mock/site";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

/** Resource details (Figma 44403:25321 public / 43666:21080 signed-in — identical apart from the header). */
export function ResourceDetail() {
  const params = useParams<{ id: string }>();
  const resource = findResource(params.id);
  const { user } = useSession();
  const router = useRouter();
  const [saved, setSaved] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string | null>(
    resource?.sections[0]?.id ?? null,
  );

  // Highlight the section currently in view in the "In this guide" list.
  React.useEffect(() => {
    if (!resource) return;
    const els = resource.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (top) setActiveId(top.target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [resource]);

  if (!resource) {
    return (
      <section className="container-site flex flex-col items-center gap-4 pt-36 pb-28 text-center">
        <h1 className="text-3xl font-bold text-ink">Resource not found</h1>
        <p className="text-ink-muted">
          The guide you're looking for may have been moved or removed.
        </p>
        <Link
          href="/resources"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Resources
        </Link>
      </section>
    );
  }

  // Free members get the same "Limit Access" wall as the resources list.
  if (user?.plan === "free") {
    return (
      <section className="container-site pt-28 pb-24 md:pt-36">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Resources
        </Link>
        <LimitAccessPanel className="mt-8" />
      </section>
    );
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: resource?.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    } catch (err) {
      // AbortError: the member closed the share sheet
      if ((err as Error).name !== "AbortError")
        toast.error("Could not copy the link");
    }
  }

  return (
    <article className="container-site pt-28 pb-14 md:pt-[110px]">
      <div className="border-b border-[#f0eef6] px-5 pb-4">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Resources List
        </Link>
      </div>

      <h1 className="mt-5 font-antonio text-[32px] leading-[1.2] font-bold text-ink md:text-[40px]">
        {resource.title}
      </h1>

      <div className="relative mt-4 aspect-[1264/541] overflow-hidden bg-lavender-soft">
        <Image
          src={resource.image}
          alt={resource.title}
          fill
          priority
          sizes="(min-width: 1312px) 1264px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={() => {
            if (!user) {
              toast("Sign in to save resources", {
                action: {
                  label: "Sign in",
                  onClick: () =>
                    router.push(
                      `/auth/signin?next=${encodeURIComponent(window.location.pathname)}`,
                    ),
                },
              });
              return;
            }
            setSaved((s) => !s);
            toast.success(
              saved
                ? "Removed from saved resources"
                : "Saved to your resources",
            );
          }}
          aria-pressed={saved}
          className={cn(
            "inline-flex h-[38px] items-center gap-2 rounded-md border border-brand px-4 text-sm font-medium transition-colors",
            saved
              ? "bg-brand text-white"
              : "bg-white text-brand hover:bg-lavender-soft",
          )}
        >
          <HeartIcon className={cn("size-4", saved && "fill-current")} />
          {saved ? "Saved" : "Save"}
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex h-[38px] items-center gap-2 rounded-md border border-brand bg-white px-4 text-sm font-medium text-brand transition-colors hover:bg-lavender-soft"
        >
          <Share2Icon className="size-4" />
          Share
        </button>
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_286px] lg:gap-10">
        <div className="flex flex-col gap-8">
          {resource.sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="flex scroll-mt-32 flex-col gap-3"
            >
              <h2 className="font-poppins text-xl font-medium text-ink">
                {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 48)}
                  className="font-jakarta text-[15px] leading-6 text-ink-muted"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <nav
          aria-label="In this guide"
          className="order-first rounded-xl border border-[#dcd6ff] bg-[#fcfcff] p-4 lg:sticky lg:top-32 lg:order-none"
        >
          <p className="text-sm font-bold tracking-[0.04em] text-ink uppercase">
            In this guide
          </p>
          <ul className="mt-3 flex flex-col gap-1">
            {resource.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setActiveId(s.id)}
                  className={cn(
                    "block py-1 text-sm transition-colors",
                    activeId === s.id
                      ? "font-medium text-brand"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
