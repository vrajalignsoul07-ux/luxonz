"use client";

import { Suspense } from "react";
import { useSelectedLayoutSegment } from "next/navigation";

function StorefrontChromeInner({ children }: { children: React.ReactNode }) {
  const segment = useSelectedLayoutSegment();
  return segment === "checkout" ? null : children;
}

export default function StorefrontChrome({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <StorefrontChromeInner>{children}</StorefrontChromeInner>
    </Suspense>
  );
}
