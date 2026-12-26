"use client";

import { CheckIcon, LockIcon, SlidersHorizontalIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

import { AdminPageHeader, DataTable, Td, Tr } from "@/components/admin/ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ADMIN_MODULES,
  type AdminModule,
  initials,
  LOCKED_MODULES,
  STAFF_ROLES,
  type StaffMember,
} from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { useStaff } from "./store";
import {
  EmptyRow,
  ListTh,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

type DialogState =
  | { mode: "add" }
  | { mode: "edit" | "view"; id: string }
  | null;

export function RolesView({ assignOpen = false }: { assignOpen?: boolean }) {
  const router = useRouter();
  const { list } = useStaff();
  const [q, setQ] = React.useState("");
  const [dialog, setDialog] = React.useState<DialogState>(
    assignOpen ? { mode: "add" } : null,
  );

  const s = q.trim().toLowerCase();
  const filtered = list.filter(
    (m) =>
      !s ||
      [m.name, m.email, m.id, m.role].some((v) => v.toLowerCase().includes(s)),
  );
  const paged = usePaged(filtered);
  const member =
    dialog && dialog.mode !== "add"
      ? list.find((m) => m.id === dialog.id)
      : undefined;

  const close = () => {
    setDialog(null);
    if (assignOpen) router.push("/admin/roles");
  };

  return (
    <div>
      <div className="-mt-5">
        <AdminPageHeader
          size="md"
          title="Roles"
          description="Manage staff accounts and assigned role permissions."
        />
      </div>
      <div className="-mt-3 mb-4 flex flex-wrap items-center justify-between gap-3">
        <SearchField
          value={q}
          onChange={setQ}
          placeholder="Search staff by name or email..."
          className="h-[30px] w-full text-xs sm:w-64"
        />
        <button
          type="button"
          onClick={() => setDialog({ mode: "add" })}
          className="inline-flex h-9 items-center rounded-md bg-brand px-3 text-sm font-medium text-white hover:bg-brand-hover"
        >
          Add Role
        </button>
      </div>

      <TableCard>
        <DataTable className="[&_table]:min-w-[720px]">
          <thead className="bg-[#f8fafc]">
            <tr className="border-b border-[#eef0f4]">
              <ListTh>Staff Member</ListTh>
              <ListTh>Role</ListTh>
              <ListTh>Actions</ListTh>
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((m) => (
              <Tr key={m.id}>
                <Td className="py-3.5 pl-[68px]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#5341cd]/10 text-xs font-semibold text-brand">
                      {initials(m.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-ink">
                        {m.name}
                        <span className="font-mono text-xs font-normal text-ink-muted">
                          #{m.id}
                        </span>
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {m.email}
                      </p>
                    </div>
                  </div>
                </Td>
                <Td className="px-6 text-center">
                  <span className="inline-flex h-5 items-center rounded-full bg-[#006651]/10 px-2.5 text-xs font-medium text-[#006651]">
                    {m.role}
                  </span>
                </Td>
                <Td className="px-6 text-center">
                  <div className="inline-flex items-center gap-3 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setDialog({ mode: "view", id: m.id })}
                      className="text-brand hover:underline"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => setDialog({ mode: "edit", id: m.id })}
                      className="text-brand hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
            {paged.pageItems.length === 0 ? <EmptyRow colSpan={3} /> : null}
          </tbody>
        </DataTable>
        <TablePager {...paged} />
      </TableCard>

      <AssignRoleDialog
        key={dialog ? `${dialog.mode}-${member?.id ?? "new"}` : "closed"}
        open={!!dialog}
        mode={dialog?.mode ?? "add"}
        member={member}
        onClose={close}
      />
    </div>
  );
}

const fieldCls =
  "h-[35px] w-full rounded-lg border border-[#c7c9d9] bg-[#eef2fd] px-3 text-xs text-ink outline-none placeholder:text-ink focus:border-brand disabled:opacity-70";

/** Figma "Assign Role & Access" modal (44639:13643). */
function AssignRoleDialog({
  open,
  mode,
  member,
  onClose,
}: {
  open: boolean;
  mode: "add" | "edit" | "view";
  member?: StaffMember;
  onClose: () => void;
}) {
  const { add, update } = useStaff();
  const readOnly = mode === "view";
  const [name, setName] = React.useState(member?.name ?? "");
  const [email, setEmail] = React.useState(member?.email ?? "");
  const [role, setRole] = React.useState(member?.role ?? "");
  const [modules, setModules] = React.useState<AdminModule[]>(
    // New staff start with the everyday modules (Figma p29 preset).
    member?.modules ?? ADMIN_MODULES.slice(0, 7),
  );
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const toggle = (m: AdminModule) => {
    if (readOnly || LOCKED_MODULES.includes(m)) return;
    setModules((cur) =>
      cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m],
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(email))
      next.email = "Enter a valid email address";
    if (!role) next.role = "Select a role";
    if (modules.length === 0) next.modules = "Select at least one module";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (member) {
      update(member.id, { name, email, role, modules });
      toast.success(`Access updated for ${name}`);
    } else {
      add({
        id: `STF-${1100 + Math.floor(Math.random() * 800)}`,
        name,
        email,
        role,
        modules,
      });
      toast.success(`${role} role assigned to ${name}`);
    }
    onClose();
  };

  const title =
    mode === "view"
      ? "Role & Access"
      : mode === "edit"
        ? "Edit Role & Access"
        : "Assign Role & Access";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="gap-0 overflow-hidden p-0 shadow-xl sm:max-w-[597px]">
        <form onSubmit={submit} noValidate>
          <div className="border-b border-[#e5eeff] px-6 py-5">
            <DialogTitle className="text-lg font-semibold text-ink">
              {title}
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs text-ink-muted">
              Assign administrative role and configure access limits for staff
              member.
            </DialogDescription>
          </div>

          <div className="max-h-[65dvh] space-y-5 overflow-y-auto px-6 py-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-[11px] font-semibold text-ink">
                  Full Name
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={readOnly}
                  placeholder="Enter"
                  className={fieldCls}
                />
                {errors.name ? (
                  <span className="text-[11px] text-danger">{errors.name}</span>
                ) : null}
              </label>
              <label className="space-y-1.5">
                <span className="text-[11px] font-semibold text-ink">
                  Email Address
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={readOnly}
                  placeholder="Enter"
                  className={fieldCls}
                />
                {errors.email ? (
                  <span className="text-[11px] text-danger">
                    {errors.email}
                  </span>
                ) : null}
              </label>
            </div>
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-ink">
                Role Name
              </span>
              <Select value={role} onValueChange={setRole} disabled={readOnly}>
                <SelectTrigger
                  className="w-full rounded-lg border-[#c7c9d9] bg-[#eef2fd] text-xs text-ink shadow-none data-[size=default]:h-[35px]"
                  aria-label="Role Name"
                >
                  <SelectValue placeholder="Enter" />
                </SelectTrigger>
                <SelectContent>
                  {STAFF_ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role ? (
                <span className="text-[11px] text-danger">{errors.role}</span>
              ) : null}
            </div>

            <div className="space-y-1.5 border-t border-[#e5eeff] pt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <SlidersHorizontalIcon className="size-4 text-brand" />
                  Select Access Limit (Sidebar Modules)
                </p>
                <p className="font-mono text-xs text-brand">
                  {modules.length} / {ADMIN_MODULES.length} Selected
                </p>
              </div>
              <p className="text-xs text-ink-muted">
                Choose how many and which modules this staff member can access.
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-1.5 pt-1">
                {ADMIN_MODULES.map((m) => {
                  const locked = LOCKED_MODULES.includes(m);
                  const on = modules.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggle(m)}
                      disabled={readOnly || locked}
                      aria-pressed={on}
                      className={cn(
                        "inline-flex h-[23px] items-center gap-1 rounded-md border bg-white px-2 text-[11px] font-semibold transition-colors",
                        on
                          ? "border-[#c9cbd6] text-ink"
                          : "border-[#f3d4d4] text-[#bdb3b3]",
                        !readOnly && !locked && "hover:border-brand",
                        locked && "cursor-not-allowed",
                      )}
                    >
                      {on ? (
                        <span className="size-1.5 rounded-full bg-[#006651]" />
                      ) : null}
                      {on ? null : (
                        <LockIcon className="size-3 text-[#e57373]" />
                      )}
                      {locked ? `${m} (Locked)` : m}
                    </button>
                  );
                })}
              </div>
              {errors.modules ? (
                <p className="text-[11px] text-danger">{errors.modules}</p>
              ) : null}
            </div>
          </div>

          <div className="flex gap-2.5 border-t border-[#e5eeff] bg-[#eef2fd] px-4 py-4">
            <button
              type="button"
              onClick={onClose}
              className="h-[33px] rounded-lg border border-[#e2e8f0] bg-white px-4 text-xs font-semibold text-ink hover:bg-[#f8fafc]"
            >
              {readOnly ? "Close" : "Cancel"}
            </button>
            {readOnly ? null : (
              <button
                type="submit"
                className="inline-flex h-[33px] items-center gap-1.5 rounded-lg bg-[#6c5ce7] px-4 text-xs font-semibold text-[#faf6ff] hover:bg-[#5b4bd6]"
              >
                <CheckIcon className="size-3.5" />
                Save &amp; Assign Access
              </button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
