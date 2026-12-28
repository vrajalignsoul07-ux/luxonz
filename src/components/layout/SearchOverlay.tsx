"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, type FormEvent, type RefObject } from "react";
import { ROUTES, productPath } from "@/constants/routes";
import { headerContent } from "@/content";
import { productCatalog } from "@/content/fine-jewelry/collections";
import { CloseIcon, SearchIcon } from "./HeaderIcons";

const POPULAR_SEARCHES = [
  "Oval",
  "Hidden halo",
  "Emerald cut",
  "Yellow gold",
  "Eternity band",
  "Toi et moi",
];

const SHOP_BY_SHAPE = [
  { label: "Round", icon: "/icons/diamond-shapes/round.svg", query: "Round" },
  { label: "Oval", icon: "/icons/diamond-shapes/oval.svg", query: "Oval" },
  { label: "Emerald", icon: "/icons/diamond-shapes/emerald.svg", query: "Emerald" },
  { label: "Pear", icon: "/icons/diamond-shapes/pear.svg", query: "Pear" },
  { label: "Marquise", icon: "/icons/diamond-shapes/marquise.svg", query: "Marquise" },
  { label: "Princess", icon: "/icons/diamond-shapes/princess.svg", query: "Princess" },
  { label: "Radiant", icon: "/icons/diamond-shapes/radiant.svg", query: "Radiant" },
  { label: "Cushion", icon: "/icons/diamond-shapes/elongated-cushion.svg", query: "Elongated Cushion" },
];

const TRENDING_IDS = ["orlena", "bellave", "orissia", "eveloria"];

const allProducts = Array.from(productCatalog.values());
const trendingProducts = TRENDING_IDS.flatMap((id) => {
  const entry = productCatalog.get(id) ?? productCatalog.get("engagement-" + id);
  return entry ? [entry] : [];
});

const SUGGESTION_SUFFIXES = [
  "",
  "band",
  "bezel",
  "solitaire ring",
  "hidden halo",
];

const SHAPE_MATCHES = [
  "round",
  "oval",
  "emerald",
  "pear",
  "marquise",
  "princess",
  "radiant",
  "asscher",
  "heart",
];

function getResultsUrl(rawQuery: string): string {
  const q = rawQuery.trim().toLowerCase();
  if (q.includes("cushion")) {
    return ROUTES.engagementFilter("shape", "Elongated Cushion");
  }
  const shape = SHAPE_MATCHES.find((s) => q.includes(s));
  if (shape) {
    return ROUTES.engagementFilter("shape", shape[0].toUpperCase() + shape.slice(1));
  }
  if (q.includes("hidden halo")) return ROUTES.engagementFilter("ring_style", "Hidden Halo");
  if (q.includes("solitaire")) return ROUTES.engagementFilter("ring_style", "Solitaire");
  if (q.includes("three stone")) return ROUTES.engagementFilter("ring_style", "Three Stone");
  if (q.includes("vintage")) return ROUTES.engagementFilter("ring_style", "Vintage");
  if (q.includes("pave")) return ROUTES.engagementFilter("ring_style", "Pave");
  if (q.includes("eternity")) return ROUTES.weddingFilter("Eternity");
  if (q.includes("anniversary")) return ROUTES.category("anniversary-rings");
  if (q.includes("earring")) return ROUTES.category("diamonds-earrings");
  if (q.includes("band")) return ROUTES.category("wedding-band");
  return ROUTES.category("engagement-rings");
}

const formatPrice = (value: number) =>
  "Rs. " + value.toLocaleString("en-IN", { maximumFractionDigits: 0 });

interface SearchOverlayProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export default function SearchOverlay({
  query,
  onQueryChange,
  onClose,
  inputRef,
}: SearchOverlayProps) {
  const router = useRouter();
  const trimmed = query.trim();
  const lower = trimmed.toLowerCase();

  const matches = useMemo(() => {
    if (!lower) return [];
    const seen = new Set<string>();
    const results = [];
    for (const entry of allProducts) {
      const { item, collection } = entry;
      if (seen.has(item.name)) continue;
      const haystack = [
        item.name,
        collection.title,
        ...(item.attributes.shape ?? []),
        ...(item.attributes.style ?? []),
        ...(item.attributes.metal ?? []),
      ]
        .join(" ")
        .toLowerCase();
      if (haystack.includes(lower)) {
        seen.add(item.name);
        results.push(entry);
        if (results.length >= 5) break;
      }
    }
    return results;
  }, [lower]);

  const suggestions = useMemo(() => {
    if (!trimmed) return [];
    return SUGGESTION_SUFFIXES.map((suffix) => ({
      prefix: lower,
      suffix,
      full: suffix ? `${lower} ${suffix}` : lower,
      href: getResultsUrl(suffix ? `${lower} ${suffix}` : lower),
    }));
  }, [trimmed, lower]);

  const allResultsHref = getResultsUrl(trimmed);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!trimmed) return;
    onClose();
    router.push(allResultsHref);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={headerContent.search}
      className="fixed inset-x-0 bottom-0 top-[var(--announcement-height)] z-[60] flex flex-col items-center bg-black/55"
      onClick={onClose}
    >
      {/* Solid White Search Header Band (hides nav cleanly underneath) */}
      <div
        className="animate-mega-menu flex w-full items-center bg-white px-4 pb-6 pt-6 sm:min-h-[146px] sm:px-6 sm:pb-7 sm:pt-7"
        onClick={(event) => event.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-[820px] items-center gap-3">
          <div className="flex h-[52px] flex-1 items-center gap-3 rounded-full border border-[#e7e3d8] bg-white px-5 transition-colors focus-within:border-[#0a173e]">
            <SearchIcon className="h-5 w-5 shrink-0 text-[#0a173e]" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={headerContent.searchPlaceholder}
              className="w-full bg-transparent font-sans text-[15px] font-normal text-[#0a173e] placeholder:text-[#6b7280] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={headerContent.close}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-[#0a173e] transition hover:bg-[#f3f3f3]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </form>
      </div>

      {/* Aligned Search Results Container */}
      <div
        className="relative z-10 mx-auto -mt-[37px] w-full max-w-[820px] px-4 sm:px-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="w-full overflow-hidden rounded-[14px] border border-[#e7e3d8] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:w-[calc(100%-48px)]">
          {trimmed ? (
            /* Live 2-Column Predictive Search Dropdown */
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <div>
                  <h3 className="mb-2 border-b border-[#efefef] pb-2 font-albert text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6a35]">
                    Suggestions
                  </h3>
                  <ul className="space-y-0.5">
                    {suggestions.map((s) => (
                      <li key={s.full}>
                        <Link
                          href={s.href}
                          onClick={onClose}
                          className="block rounded-[6px] px-2.5 py-2 font-sans text-[13.5px] leading-snug text-[#0a173e] transition hover:bg-[#fbf8f1] hover:underline hover:underline-offset-2"
                        >
                          <span>{s.prefix}</span>
                          {s.suffix && <strong className="font-semibold"> {s.suffix}</strong>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 border-b border-[#efefef] pb-2 font-albert text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6a35]">
                    Products
                  </h3>
                  {matches.length === 0 ? (
                    <p className="py-6 text-center font-afacad text-[14.5px] text-[#6b7280]">
                      No matching products found.
                    </p>
                  ) : (
                    <ul className="space-y-2.5">
                      {matches.map(({ item, collection }) => {
                        const shape = item.attributes.shape?.[0];
                        const style = item.attributes.style?.[0];
                        const fullTitle = [
                          item.name,
                          [shape && `${shape} Cut`, style, collection.title === "Engagement Rings" ? "Engagement Ring" : collection.title]
                            .filter(Boolean)
                            .join(" "),
                        ].join(" – ");
                        return (
                          <li key={item.id}>
                            <Link
                              href={productPath(item.id)}
                              onClick={onClose}
                              className="group flex items-center gap-3 rounded-[8px] p-1 transition hover:bg-[#fbf8f1]"
                            >
                              <div className="relative size-[48px] shrink-0 overflow-hidden rounded-[8px] bg-[#f6f3ec]">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <span className="line-clamp-2 font-sans text-[13.5px] font-semibold leading-snug text-[#0a173e] group-hover:text-[#8a6a35]">
                                {fullTitle}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <Link
                href={allResultsHref}
                onClick={onClose}
                className="mt-5 flex h-[44px] w-full items-center justify-center rounded-full bg-[#0a173e] px-6 font-sans text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#142d70]"
              >
                View All Results for &ldquo;{trimmed.toUpperCase()}&rdquo;
              </Link>
            </div>
          ) : (
            /* Default Panel with Scrollable Content & Bottom Consultation Bar */
            <div className="max-h-[calc(100dvh-var(--announcement-height)-145px)] overflow-y-scroll [scrollbar-color:#d9c89f_#f9f6ee] [scrollbar-width:thin]">
              <div className="px-5 py-6 sm:px-6 sm:py-6">
                {/* Popular Searches */}
                <div className="mb-6">
                  <h3 className="mb-3 font-albert text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6a35]">
                    Popular Searches
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => onQueryChange(term)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e7e3d8] bg-[#fbf8f1] px-4 py-2 font-sans text-[13px] font-medium text-[#0a173e] transition hover:border-[#0a173e]"
                      >
                        <SearchIcon className="h-3.5 w-3.5 shrink-0 text-[#4a5168]" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shop by Shape */}
                <div className="mb-6">
                  <h3 className="mb-3 font-albert text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6a35]">
                    Shop by Shape
                  </h3>
                  <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
                    {SHOP_BY_SHAPE.map((shape) => (
                      <Link
                        key={shape.label}
                        href={ROUTES.engagementFilter("shape", shape.query)}
                        onClick={onClose}
                        className="flex min-h-[82px] flex-col items-center justify-center gap-2 rounded-[10px] border border-[#e7e3d8] bg-white px-1.5 py-3 text-center transition hover:border-[#0a173e] hover:bg-[#fbf8f1]"
                      >
                        <Image
                          src={shape.icon}
                          alt=""
                          width={34}
                          height={34}
                          className="size-[34px] object-contain"
                        />
                        <span className="font-albert text-[11.5px] font-medium leading-none text-[#0a173e]">
                          {shape.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Trending Right Now */}
                <div>
                  <h3 className="mb-3 font-albert text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6a35]">
                    Trending Right Now
                  </h3>
                  <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
                    {trendingProducts.map(({ item }) => {
                      const shape = item.attributes.shape?.[0];
                      const style = item.attributes.style?.[0];
                      const sub = [shape && `${shape} Cut Diamond`, style]
                        .filter(Boolean)
                        .join(" ");
                      return (
                        <Link
                          key={item.id}
                          href={productPath(item.id)}
                          onClick={onClose}
                          className="group flex flex-col"
                        >
                          <div className="relative mb-2.5 aspect-square w-full overflow-hidden rounded-[10px] bg-[#f6f3ec]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="180px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <p className="font-sans text-[13.5px] font-semibold leading-snug text-[#0a173e] group-hover:text-[#8a6a35]">
                            {item.name}
                          </p>
                          {sub && (
                            <p className="mt-1 line-clamp-2 font-afacad text-[12px] leading-[1.35] text-[#6b7280]">
                              {sub}
                            </p>
                          )}
                          <p className="mt-1.5 flex flex-wrap items-baseline gap-1.5 font-sans text-[12.5px]">
                            <span className="font-semibold text-[#0a173e]">
                              {formatPrice(item.price)}
                            </span>
                            {item.original && item.original > item.price && (
                              <del className="text-[11px] font-normal text-[#8d93a0]">
                                {formatPrice(item.original)}
                              </del>
                            )}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Consultation Section */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-[#efe6d2] bg-[#fbf8f1] px-5 py-4 sm:flex-row sm:px-6">
                <p className="font-afacad text-[15px] text-[#0a173e]">
                  Can&apos;t find it? Our designers can make it for you.
                </p>
                <Link
                  href={ROUTES.customEngagementRings}
                  onClick={onClose}
                  className="shrink-0 rounded-full bg-[#0a173e] px-6 py-3 font-sans text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#142d70]"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
