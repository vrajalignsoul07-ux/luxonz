"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export default function StorefrontChrome({ children }: { children: React.ReactNode }) {
  const segment = useSelectedLayoutSegment();
  return segment === "checkout" ? null : children;
}
