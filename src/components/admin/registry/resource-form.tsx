"use client";

import {
  BadgeCheckIcon,
  BoldIcon,
  CodeIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  ListOrderedIcon,
  MaximizeIcon,
  MinimizeIcon,
  PaperclipIcon,
  QuoteIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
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
import { type AdminResource, RESOURCE_CATEGORIES } from "@/lib/mock/admin";
import { DOG_PHOTOS } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import { useResources } from "./store";
import { BackLink } from "./table-kit";
import { formatBytes, type PickedFile } from "./upload-field";

const SAMPLE_BODY = `# 1. Nutritional Caloric Foundation

Maintaining optimal muscle tone and joint integrity requires a minimum crude protein threshold of 28% and minimum crude fat of 18% sourced from clean, single-source animal proteins. Avoid synthetic binders and fillers.

## Standard Recommended Macronutrient Matrix:

- Crude Protein: 28% - 32% (Whole fowl, lamb, wild salmon)
- Crude Fat: 18% - 22% (Cold-pressed coconut, wild fish oil)
- Omega-3 Fatty Acids: Minimum 1.2% EPA/DHA compound

> "Conformation judging rewards functional mass, clean movement, and vascular stamina over mere stationary bulk." — Bully Pedex Standards Committee
`;

const toBody = (r: AdminResource) =>
  [
    `# ${r.title}`,
    r.summary,
    ...r.sections.map((s) => `## ${s.heading}\n\n${s.paragraphs.join("\n\n")}`),
  ].join("\n\n");

/** The first "# " heading is the resource title, the paragraph after it the summary. */
function splitBody(body: string) {
  const blocks = body.trim().split(/\n{2,}/);
  const first = blocks[0] ?? "";
  const title = /^# /.test(first) ? first.replace(/^# /, "").trim() : "";
  const rest = title ? blocks.slice(1) : blocks;
  const summary =
    rest[0] && !/^[#>-]/.test(rest[0])
      ? rest[0].replace(/[*_`]/g, "").trim()
      : "";
  return { title, summary, rest: rest.join("\n\n") };
}

/** Inline **bold** / _italic_ for the rendered editor view. */
function inline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).map((part, i) =>
    part.startsWith("**") ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: static split
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : part.startsWith("_") && part.endsWith("_") && part.length > 2 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: static split
      <em key={i}>{part.slice(1, -1)}</em>
    ) : (
      part.replace(/<\/?u>/g, "")
    ),
  );
}

/** Rendered (WYSIWYG-style) view of the body, as in the Figma editor. */
function RenderedBody({ body }: { body: string }) {
  return (
    <div className="space-y-3 text-sm leading-[1.45] text-[#4b5563]">
      {body
        .trim()
        .split(/\n{2,}/)
        .map((block, i) => {
          const key = `${i}-${block.slice(0, 12)}`;
          if (/^# /.test(block))
            return (
              <h2 key={key} className="text-lg font-semibold text-ink">
                {block.slice(2)}
              </h2>
            );
          if (/^## /.test(block))
            return (
              <h3 key={key} className="pt-2 text-base font-medium text-ink">
                {block.slice(3)}
              </h3>
            );
          if (/^(- |\d+\. )/.test(block))
            return (
              <ul
                key={key}
                className="-mt-1 space-y-1 pl-[18px] text-[#374151]"
              >
                {block.split("\n").map((line) => {
                  const t = line.replace(/^(- |\d+\. )/, "");
                  const [label, ...more] = t.split(":");
                  return (
                    <li key={line}>
                      {more.length ? (
                        <>
                          <strong className="font-semibold text-ink">
                            {label}:
                          </strong>
                          {inline(more.join(":"))}
                        </>
                      ) : (
                        inline(t)
                      )}
                    </li>
                  );
                })}
              </ul>
            );
          if (/^> /.test(block))
            return (
              <blockquote
                key={key}
                className="bg-[#f1f3f5] px-3.5 py-2 text-[#374151] italic"
              >
                <span className="block max-w-[480px]">
                  {inline(block.replace(/^> ?/gm, ""))}
                </span>
              </blockquote>
            );
          return (
            <p key={key} className="max-w-[500px]">
              {inline(block)}
            </p>
          );
        })}
      <p className="max-w-[440px] pt-1 text-[#6b7280]">
        Write the comprehensive resource guide content here. Markdown and rich
        formatting supported...
      </p>
    </div>
  );
}

/** Parse "## Heading" blocks back into sections for the preview page. */
function toSections(body: string): AdminResource["sections"] {
  const out: AdminResource["sections"] = [];
  for (const block of body.split(/\n(?=#{1,2} )/)) {
    const lines = block.trim().split("\n");
    const first = lines[0] ?? "";
    const heading = /^#{1,2} /.test(first)
      ? first.replace(/^#{1,2} /, "")
      : "Overview";
    const rest = (/^#{1,2} /.test(first) ? lines.slice(1) : lines).join("\n");
    const paragraphs = rest
      .split(/\n{2,}/)
      .map((p) =>
        p
          .replace(/^[-*>] ?/gm, "")
          .replace(/[*_`]/g, "")
          .trim(),
      )
      .filter(Boolean);
    if (paragraphs.length || heading !== "Overview")
      out.push({ heading, paragraphs });
  }
  return out;
}

const TOOLBAR: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  before: string;
  after?: string;
  line?: boolean;
}[] = [
  { icon: BoldIcon, label: "Bold", before: "**", after: "**" },
  { icon: ItalicIcon, label: "Italic", before: "_", after: "_" },
  { icon: LinkIcon, label: "Link", before: "[", after: "](https://)" },
];
const TOOLBAR2: typeof TOOLBAR = [
  { icon: ListIcon, label: "Bulleted list", before: "- ", line: true },
  { icon: ListOrderedIcon, label: "Numbered list", before: "1. ", line: true },
  { icon: QuoteIcon, label: "Quote", before: "> ", line: true },
  { icon: CodeIcon, label: "Code", before: "`", after: "`" },
];

/** Figma "Add New Resource" (44552:44743); also used for editing. */
export function ResourceForm({ editId }: { editId?: string }) {
  const router = useRouter();
  const { list, add, update } = useResources();
  const editing = editId ? list.find((r) => r.id === editId) : undefined;
  const bodyRef = React.useRef<HTMLTextAreaElement>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const [category, setCategory] = React.useState(editing?.category ?? "Guides");
  const [writing, setWriting] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const [body, setBody] = React.useState(
    editing ? toBody(editing) : SAMPLE_BODY,
  );
  const [file, setFile] = React.useState<PickedFile | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  if (editId && !editing)
    return (
      <MissingRecord
        what="Resource"
        back={{ href: "/admin/resources", label: "Back to Resources List" }}
      />
    );

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;

  const apply = (t: (typeof TOOLBAR)[number]) => {
    const el = bodyRef.current;
    if (!el) {
      setWriting(true);
      return;
    }
    const { selectionStart: a, selectionEnd: b } = el;
    const sel = body.slice(a, b);
    const lineStart = body.lastIndexOf("\n", a - 1) + 1;
    const next = t.line
      ? body.slice(0, lineStart) + t.before + body.slice(lineStart)
      : body.slice(0, a) + t.before + sel + (t.after ?? "") + body.slice(b);
    setBody(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = t.line
        ? b + t.before.length
        : a + t.before.length + sel.length;
      el.setSelectionRange(pos, pos);
    });
  };
  const heading = (level: 1 | 2) =>
    apply({
      icon: BoldIcon,
      label: "",
      before: `${"#".repeat(level)} `,
      line: true,
    });

  const pickFile = (f?: File) => {
    if (!f) return;
    if (!/\.(pdf|docx|zip)$/i.test(f.name))
      return toast.error("Supported formats: PDF, DOCX, ZIP");
    if (f.size > 25 * 1024 * 1024) return toast.error("Max file size is 25MB");
    setFile({ name: f.name, size: formatBytes(f.size) });
  };

  const submit = (status: AdminResource["status"]) => {
    const { title, summary, rest } = splitBody(body);
    const next: Record<string, string> = {};
    if (!category) next.category = "Select a category";
    if (title.length < 5)
      next.body =
        "Start the content with a “# Title” line (at least 5 characters)";
    else if (words < 20) next.body = "Write at least 20 words of content";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    const date =
      status === "Published"
        ? new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
        : null;
    const data = {
      title,
      summary: summary || title,
      category,
      contentType: file
        ? "PDF Download"
        : category === "Guides"
          ? "Guide"
          : (editing?.contentType ?? "Article"),
      status,
      publishedDate: date,
      sections: toSections(rest),
    };
    if (editing) {
      update(editing.id, {
        ...data,
        publishedDate:
          status === "Published" ? (editing.publishedDate ?? date) : null,
      });
      toast.success("Resource updated");
      router.push(`/admin/resources/${editing.id}`);
    } else {
      const id = `res_new_${Date.now().toString(36)}`;
      add({ id, image: DOG_PHOTOS[list.length % DOG_PHOTOS.length], ...data });
      toast.success(
        status === "Published" ? "Resource published" : "Draft saved",
      );
      router.push(`/admin/resources/${id}`);
    }
  };

  const back = editing ? `/admin/resources/${editing.id}` : "/admin/resources";

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit("Published");
      }}
      className="space-y-6"
    >
      <BackLink href={back} label="Back to Resources List" />
      <div className="-mt-1">
        <h1 className="text-2xl font-semibold text-ink">
          {editing ? "Edit Resource" : "Add New Resource"}
        </h1>
        <p className="mt-1 max-w-[500px] text-sm text-ink-muted">
          Create and publish educational articles, breed guides, registry
          documentation, and downloadable PDFs.
        </p>
      </div>

      <div className="-mt-3 space-y-1">
        <span className="block text-sm font-semibold text-ink">
          Category <span className="text-[#ef4444]">*</span>
        </span>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger
            aria-label="Category"
            className="w-full rounded-none border-0 border-b border-[#e2e8f0] bg-white text-sm text-ink shadow-none data-[size=default]:h-9"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {RESOURCE_CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <section className="space-y-4 rounded-xl bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="grid size-[30px] place-items-center rounded-md bg-[#f2f4f6] text-brand">
              <PaperclipIcon className="size-4" />
            </span>
            <div>
              <p className="text-base font-semibold text-ink">
                Attachment &amp; Downloadable File
              </p>
              <p className="text-xs text-ink-muted">
                Provide a printable companion guide, certification ledger, or
                PDF
              </p>
            </div>
          </div>
          <span className="rounded-md bg-[#f2f4f6] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink-muted">
            OPTIONAL
          </span>
        </div>
        {file ? (
          <div className="flex items-center justify-between rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-sm">
            <span className="truncate text-ink">
              {file.name}{" "}
              <span className="text-xs text-ink-muted">· {file.size}</span>
            </span>
            <button
              type="button"
              onClick={() => setFile(null)}
              aria-label="Remove attachment"
              className="grid size-8 place-items-center rounded-full hover:bg-white"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pickFile(e.dataTransfer.files[0]);
            }}
            className={cn(
              "flex min-h-[138px] w-full flex-col items-center justify-center gap-2 rounded-lg border bg-[#f2f4f6] px-4 text-center transition-colors",
              dragging
                ? "border-brand bg-lavender-soft"
                : "border-[#eceef0] hover:border-brand",
            )}
          >
            <span className="grid size-12 place-items-center rounded-lg bg-lavender text-brand">
              <UploadCloudIcon className="size-6" />
            </span>
            <span className="text-base font-medium text-[#191c1e]">
              Drop your PDF, DOCX or printable guide here, or{" "}
              <span className="text-[#6c5ce7]">browse files</span>
            </span>
            <span className="text-xs text-ink-muted">
              Supported formats: PDF, DOCX, ZIP (Max limit 25MB)
            </span>
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.docx,.zip"
          className="hidden"
          onChange={(e) => pickFile(e.target.files?.[0])}
        />
      </section>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-semibold text-ink">
            Resource Body Content
          </span>
          <span className="text-xs text-ink-muted">
            Markdown &amp; Rich HTML
          </span>
        </div>
        <div
          className={cn(
            "overflow-hidden rounded-lg border bg-white",
            errors.body ? "border-danger" : "border-transparent",
            expanded && "fixed inset-4 z-50 flex flex-col shadow-2xl",
          )}
        >
          <div className="flex flex-wrap items-center gap-0.5 bg-[#eceef0] px-2 py-1.5">
            {TOOLBAR.map((t) => (
              <button
                key={t.label}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => apply(t)}
                aria-label={t.label}
                className="grid size-7 place-items-center rounded text-ink-muted hover:bg-white"
              >
                <t.icon className="size-3.5" />
              </button>
            ))}
            <span className="mx-1 h-4 w-px bg-[#c7c4d8]" />
            <button
              type="button"
              onClick={() => heading(1)}
              onMouseDown={(e) => e.preventDefault()}
              className="h-7 rounded px-2 text-[13px] font-semibold text-ink-muted hover:bg-white"
            >
              H1
            </button>
            <button
              type="button"
              onClick={() => heading(2)}
              onMouseDown={(e) => e.preventDefault()}
              className="h-7 rounded px-2 text-[13px] font-semibold text-ink-muted hover:bg-white"
            >
              H2
            </button>
            <span className="mx-1 h-4 w-px bg-[#c7c4d8]" />
            {TOOLBAR2.map((t) => (
              <button
                key={t.label}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => apply(t)}
                aria-label={t.label}
                className="grid size-7 place-items-center rounded text-ink-muted hover:bg-white"
              >
                <t.icon className="size-3.5" />
              </button>
            ))}
            <span className="ml-auto text-xs text-ink-muted">
              Words: {words}
            </span>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Exit full screen" : "Full screen"}
              className="ml-2 grid size-7 place-items-center rounded text-ink-muted hover:bg-white"
            >
              {expanded ? (
                <MinimizeIcon className="size-4" />
              ) : (
                <MaximizeIcon className="size-4" />
              )}
            </button>
          </div>
          {writing ? (
            <textarea
              ref={bodyRef}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              onBlur={() => setWriting(false)}
              // biome-ignore lint/a11y/noAutofocus: opened by an explicit click on the rendered body
              autoFocus
              rows={16}
              aria-label="Resource body content"
              placeholder="Write the comprehensive resource guide content here. Markdown and rich formatting supported..."
              className={cn(
                "block w-full resize-y px-3.5 py-4 font-mono text-sm leading-6 text-ink outline-none placeholder:font-sans placeholder:text-ink-muted",
                expanded ? "flex-1" : "min-h-[340px]",
              )}
            />
          ) : (
            <button
              type="button"
              onClick={() => setWriting(true)}
              aria-label="Edit resource body content"
              className={cn(
                "block w-full cursor-text overflow-y-auto px-3.5 py-4 text-left",
                expanded ? "flex-1" : "min-h-[340px]",
              )}
            >
              <RenderedBody body={body} />
            </button>
          )}
        </div>
        {errors.body ? (
          <p className="text-xs text-danger">{errors.body}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push(back)}
          className="h-11 px-4 text-base font-medium text-ink-muted hover:text-ink"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex h-11 items-center gap-2 rounded-md bg-brand px-4 text-base font-semibold text-white hover:bg-brand-hover"
        >
          <BadgeCheckIcon className="size-5" />
          {editing ? "Save & Publish" : "Publish Resources"}
        </button>
      </div>
    </form>
  );
}
