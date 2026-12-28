"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Client-side navigation does not update document.referrer.
let pending: { destination: string; source: string } | undefined;

export function rememberProductSource(destination: string) {
  pending = { destination, source: window.location.href };
}

function getSource(source: string) {
  if (!source) return null;
  const url = new URL(source, window.location.origin);
  if (url.origin !== window.location.origin) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const section = parts[0];
  if (section === "search") return { href: url.href, label: "Search results" };
  if (!["collections", "pages", "blogs"].includes(section) || parts.length < 2) return null;
  const slug = parts[parts.length - 1];
  const label = slug === "all" ? "All Jewelry" : slug.split("-").map(word =>
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(" ");
  return { href: url.href, label };
}

export default function ProductBreadcrumb({ name, href }: { name: string; href: string }) {
  const [source, setSource] = useState<ReturnType<typeof getSource>>(null);

  useEffect(() => {
    const origin = pending?.destination === window.location.pathname
      ? pending.source
      : window.history.state?.productSource ?? document.referrer;
    pending = undefined;
    window.history.replaceState({ ...window.history.state, productSource: origin }, "");
    const frame = requestAnimationFrame(() => setSource(getSource(origin)));
    return () => cancelAnimationFrame(frame);
  }, [href]);

  return (
    <nav aria-label="Breadcrumb" className="mb-[14px] hidden flex-wrap items-center gap-2 px-[15px] pt-[7px] font-[family-name:var(--font-afacad)] text-[14px] leading-[1.4] text-[#555b68] min-[750px]:flex lg:px-0 [&_a:hover]:text-[#0b0f1c] [&_a:hover]:underline">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      {source && <>
        <Link href={source.href}>{source.label}</Link>
        <span aria-hidden="true">/</span>
      </>}
      <Link href={href} aria-current="page" className="font-medium text-[#0b0f1c]">{name}</Link>
    </nav>
  );
}
