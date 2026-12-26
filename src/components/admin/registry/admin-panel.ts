"use client";

/**
 * Which admin panel the signed-in admin chose on the sign-in "Select Role"
 * dropdown (Figma: "Bully Pedex" → registry panel, "Marketplace" → marketplace
 * panel). Mock only: kept in localStorage next to the mock session. Replace with
 * the role returned by the auth API during integration.
 */
export type AdminPanel = "registry" | "marketplace";

const PANEL_KEY = "bp_admin_panel";

export const PANEL_HOME: Record<AdminPanel, string> = {
  registry: "/admin",
  marketplace: "/admin/marketplace",
};

export function readAdminPanel(): AdminPanel | null {
  try {
    const v = window.localStorage.getItem(PANEL_KEY);
    return v === "registry" || v === "marketplace" ? v : null;
  } catch {
    return null;
  }
}

export function writeAdminPanel(panel: AdminPanel | null) {
  if (panel) window.localStorage.setItem(PANEL_KEY, panel);
  else window.localStorage.removeItem(PANEL_KEY);
}

/** Routes both panels use (header bell / avatar, legal pages). */
const SHARED_PREFIXES = [
  "/admin/profile",
  "/admin/notifications",
  "/admin/legal",
];

/**
 * Panel a path belongs to: `null` for routes shared by both panels (those
 * render with the signed-in admin's own panel).
 */
export function panelForPath(path: string): AdminPanel | null {
  if (path === "/admin/marketplace" || path.startsWith("/admin/marketplace/"))
    return "marketplace";
  if (SHARED_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`)))
    return null;
  return "registry";
}
