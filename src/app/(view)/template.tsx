import type React from "react";

/** Re-mounted on navigation between site areas, so each page fades in (`.page-enter` in globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter w-full">{children}</div>;
}
