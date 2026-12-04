"use client";

import { useEffect, useState } from "react";

/** Renders its children only in the browser. Used for decorative markup (animated scenes)
 *  so the static HTML that crawlers and AI agents download stays small. */
export default function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
}
