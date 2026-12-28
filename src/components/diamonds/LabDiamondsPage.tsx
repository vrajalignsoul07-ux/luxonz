"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ROUTES } from "@/constants/routes";
import {
  DEFAULT_COLORED_FILTERS,
  DEFAULT_COLORLESS_FILTERS,
  DIAMONDS_CATALOG,
  DIAMOND_SHAPES,
  FANCY_COLORS,
  INITIAL_PAGE_SIZE,
  SORT_OPTIONS,
  filterDiamonds,
  formatInrPrice,
} from "@/content/diamonds";
import type {
  DiamondFilterState,
  DiamondItem,
  DiamondMode,
  DiamondSortKey,
  FancyColorKey,
} from "@/types/diamond.types";
import DiamondCard from "@/components/diamonds/DiamondCard";
import DiamondFilters from "@/components/diamonds/DiamondFilters";

function buildInitialFilters(params: URLSearchParams): DiamondFilterState {
  const colorParam = params.get("color")?.toLowerCase();
  const shapeParam = (params.get("diamond_shapes") ?? params.get("shape"))?.toLowerCase();

  const isColored =
    colorParam !== undefined &&
    colorParam !== "white" &&
    FANCY_COLORS.some((c) => c.id === colorParam);

  const base: DiamondFilterState = isColored
    ? { ...DEFAULT_COLORED_FILTERS, fancyColors: [colorParam as FancyColorKey] }
    : { ...DEFAULT_COLORLESS_FILTERS };

  const shape = DIAMOND_SHAPES.find(({ id, label }) => id === shapeParam || label.toLowerCase() === shapeParam);
  if (shape) base.shapes = [shape.id];

  return base;
}

export default function LabDiamondsPage() {
  const params = useSearchParams();
  return <LabDiamondsContent key={params.toString()} />;
}

function LabDiamondsContent() {
  const params = useSearchParams();
  const [filters, setFilters] = useState<DiamondFilterState>(() => buildInitialFilters(params));
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);
  const [activeDiamond, setActiveDiamond] = useState<DiamondItem | null>(null);
  const [spinDiamond, setSpinDiamond] = useState<DiamondItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const infoDialogRef = useRef<HTMLDialogElement>(null);
  const spinDialogRef = useRef<HTMLDialogElement>(null);

  const results = useMemo(() => filterDiamonds(DIAMONDS_CATALOG, filters), [filters]);
  const visibleItems = results.slice(0, visibleCount);
  const progressPct = results.length > 0 ? Math.min(100, (visibleItems.length / results.length) * 100) : 0;

  const activeFilterCount =
    filters.shapes.length +
    filters.cuts.length +
    filters.certs.length +
    filters.symmetries.length +
    filters.polishes.length +
    (filters.mode === "colored" ? filters.fancyColors.length : 0) +
    (filters.caratMin > 0.5 || filters.caratMax < 20 ? 1 : 0);

  const handleModeChange = (mode: DiamondMode) => {
    setVisibleCount(INITIAL_PAGE_SIZE);
    setFilters(
      mode === "colorless"
        ? { ...DEFAULT_COLORLESS_FILTERS }
        : { ...DEFAULT_COLORED_FILTERS }
    );
  };

  const handleReset = () => {
    setVisibleCount(INITIAL_PAGE_SIZE);
    setFilters({
      ...(filters.mode === "colorless" ? DEFAULT_COLORLESS_FILTERS : DEFAULT_COLORED_FILTERS),
      shapes: [],
      colorlessGrades: filters.mode === "colorless" ? ["F", "E", "D"] : [],
      fancyColors: [],
      caratMin: 0.5,
      caratMax: 20,
    });
  };

  const handleMoreInfo = (diamond: DiamondItem) => {
    setActiveDiamond(diamond);
    infoDialogRef.current?.showModal();
  };

  const handleOpen360 = (diamond: DiamondItem) => {
    setSpinDiamond(diamond);
    spinDialogRef.current?.showModal();
  };

  const handleAddToCart = (diamond: DiamondItem) => {
    setToast(`Added ${diamond.carat.toFixed(2)}ct ${diamond.title} to your cart`);
    setTimeout(() => {
      setToast((prev) =>
        prev === `Added ${diamond.carat.toFixed(2)}ct ${diamond.title} to your cart` ? null : prev
      );
    }, 3000);
  };

  return (
    <section className="w-full bg-white pb-20 pt-5 text-[#0a173e] sm:pt-10">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-5">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 font-[family-name:var(--font-albert)] text-[13px] text-[#6b7280] sm:mb-8 sm:leading-[21px]"
        >
          <Link href={ROUTES.home} className="transition hover:text-[#0b1a33]">
            Homepage
          </Link>
          <span aria-hidden="true">›</span>
          <span className="font-medium text-[#0b1a33]">Lab Diamonds</span>
        </nav>

        {/* Hero Header */}
        <header className="mb-[22px] px-1 text-center sm:mb-4 sm:px-0">
          <p className="font-sans text-[11.5px] font-semibold uppercase leading-4 tracking-[0.2em] text-[#8a6a35] sm:leading-[27px]">
            LAB-GROWN DIAMONDS{" "}
            <span aria-hidden="true" className="mx-[10px] inline-block font-[family-name:var(--font-albert)] text-[0.7em]">&#9670;</span>{" "}
            IGI &amp; GIA CERTIFIED
            <span className="hidden font-[family-name:var(--font-albert)] sm:inline">
              {" "}<span aria-hidden="true" className="mx-[10px] inline-block text-[0.7em]">&#9670;</span>{" "}
              CONFLICT-FREE
            </span>
          </p>

          <h1 className="mt-2.5 font-sans text-[26px] font-bold leading-[1.15] tracking-[0.005em] sm:mt-2 sm:text-[38px]">
            SHOP LAB GROWN{" "}
            <span className="relative mx-auto block w-fit font-['Bodoni_Moda'] font-medium tracking-normal italic sm:inline-block">
              diamonds
              <svg
                aria-hidden="true"
                viewBox="0 0 200 14"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                className="absolute -bottom-[0.12em] -left-[2%] h-[0.22em] w-[104%] text-[#c8323a]"
                preserveAspectRatio="none"
              >
                <path d="M3 9.5C40 4 92 2.5 134 4.2c22 .9 42 2.6 63 5.3" strokeWidth="3.2" />
                <path d="M14 12.2c46-3.4 104-4 168-.6" strokeWidth="1.6" opacity=".7" />
              </svg>
            </span>
          </h1>

          <p className="mt-3 font-[family-name:var(--font-albert)] text-[13px] leading-[19.5px] sm:mt-2.5">
            Choose a certified, conflict-free diamond and add it to your cart
          </p>
        </header>

        <div className="sm:px-[15px]">
          {/* Filters */}
          <DiamondFilters
            filters={filters}
            onChange={(next) => {
              setVisibleCount(INITIAL_PAGE_SIZE);
              setFilters(next);
            }}
            onModeChange={handleModeChange}
            onReset={handleReset}
            activeFilterCount={activeFilterCount}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Results Toolbar (Desktop + Count on Mobile) */}
          <div className="mb-4 flex items-center justify-between border-t border-[#ebe1d2] py-4">
            <p className="font-[family-name:var(--font-albert)] text-[13px] font-medium text-[#6b7080] sm:text-[14px] [&_strong]:font-medium [&_strong]:text-inherit">
              Showing{" "}
              <strong className="font-semibold text-[#0b1a33]">
                {results.length === 0 ? 0 : `1-${visibleItems.length}`}
              </strong>{" "}
              of <strong className="font-semibold text-[#0b1a33]">{results.length}</strong>
            </p>

            <div className="hidden items-center gap-3 md:flex">
              {/* List / Grid Toggle */}
              <div className="inline-flex divide-x divide-[#e5e7eb]">
                <button
                  type="button"
                  aria-pressed={viewMode === "list"}
                  onClick={() => setViewMode("list")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 px-2 font-[family-name:var(--font-albert)] text-[13px] leading-4 transition ${
                    viewMode === "list"
                      ? "font-semibold text-[#0a173e]"
                      : "text-[#6b7280] hover:text-[#0b1a33]"
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                  </svg>
                  <span>List</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 px-2 font-[family-name:var(--font-albert)] text-[13px] leading-4 transition ${
                    viewMode === "grid"
                      ? "font-semibold text-[#0a173e]"
                      : "text-[#6b7280] hover:text-[#0b1a33]"
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="4" y="4" width="6" height="6" rx="1" />
                    <rect x="14" y="4" width="6" height="6" rx="1" />
                    <rect x="4" y="14" width="6" height="6" rx="1" />
                    <rect x="14" y="14" width="6" height="6" rx="1" />
                  </svg>
                  <span>Grid</span>
                </button>
              </div>

              {/* Sort Dropdown */}
              <select
                aria-label="Sort diamonds"
                value={filters.sort}
                onChange={(e) =>
                  setFilters({ ...filters, sort: e.target.value as DiamondSortKey })
                }
                className="h-[35px] w-[168px] cursor-pointer rounded-full border border-[#ebe1d2] bg-white px-3 font-[family-name:var(--font-albert)] text-[14px] outline-none transition hover:border-[#0b1a33]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Grid / List */}
          {visibleItems.length === 0 ? (
            <div className="rounded-[12px] border border-[#e5e7eb] bg-[#faf8f4] px-6 py-16 text-center">
              <h2 className="font-serif text-[24px] text-[#0b1a33]">No matching diamonds found</h2>
              <p className="mt-2 font-[family-name:var(--font-afacad)] text-[15px] text-[#6b7280]">
                Try widening your carat, color, clarity, or budget filters to explore more certified stones.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 cursor-pointer rounded-full border border-[#0b1a33] bg-white px-7 py-2.5 font-[family-name:var(--font-albert)] text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0b1a33] transition hover:bg-[#0b1a33] hover:text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {visibleItems.map((diamond) => (
                <DiamondCard
                  key={diamond.id}
                  diamond={diamond}
                  viewMode="grid"
                  onMoreInfo={handleMoreInfo}
                  onAddToCart={handleAddToCart}
                  onOpen360={handleOpen360}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {visibleItems.map((diamond) => (
                <DiamondCard
                  key={diamond.id}
                  diamond={diamond}
                  viewMode="list"
                  onMoreInfo={handleMoreInfo}
                  onAddToCart={handleAddToCart}
                  onOpen360={handleOpen360}
                />
              ))}
            </div>
          )}

          {/* Pagination / Load More */}
          {results.length > 0 && (
            <div className="mx-auto mt-12 flex max-w-[340px] flex-col items-center gap-3 text-center">
              <p className="font-[family-name:var(--font-albert)] text-[13px] text-[#6b7280]">
                Showing <strong className="font-semibold text-[#0b1a33]">{visibleItems.length}</strong> of{" "}
                <strong className="font-semibold text-[#0b1a33]">{results.length}</strong> diamonds
              </p>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#e5e7eb]">
                <div
                  className="h-full rounded-full bg-[#0b1a33] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {visibleItems.length < results.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + INITIAL_PAGE_SIZE)}
                  className="mt-2 cursor-pointer rounded-full border border-[#0b1a33] bg-white px-9 py-2.5 font-[family-name:var(--font-albert)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0b1a33] transition hover:bg-[#0b1a33] hover:text-white"
                >
                  Load More
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* More Info Detail Dialog */}
      <dialog
        ref={infoDialogRef}
        aria-label="Diamond details"
        onClick={(e) => {
          if (e.target === e.currentTarget) infoDialogRef.current?.close();
        }}
        className="m-auto max-h-[90dvh] w-[min(92vw,720px)] overflow-y-auto rounded-[16px] bg-white p-0 text-[#0b1a33] shadow-2xl backdrop:bg-[#0b1a33]/50"
      >
        {activeDiamond && (
          <div className="relative grid grid-cols-1 md:grid-cols-2">
            <button
              type="button"
              aria-label="Close diamond details"
              onClick={() => infoDialogRef.current?.close()}
              className="absolute right-3 top-3 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[20px] leading-none text-[#0b1a33] shadow-sm"
            >
              ×
            </button>
            <div className="relative aspect-square w-full bg-[#f3f4f6]">
              <Image
                src={activeDiamond.image}
                alt={activeDiamond.title}
                fill
                sizes="360px"
                unoptimized
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#b91c2c] px-2.5 py-1 font-[family-name:var(--font-albert)] text-[10.5px] font-bold uppercase text-white">
                {activeDiamond.discountPercent}% OFF
              </span>
            </div>
            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="font-[family-name:var(--font-albert)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b6d2e]">
                  {activeDiamond.cert} Certified Lab-Grown Diamond
                </p>
                <h2 className="mt-1 font-serif text-[26px] text-[#0b1a33]">
                  {activeDiamond.carat.toFixed(2)}ct {activeDiamond.title}
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-cormorant)] text-[26px] font-bold text-[#0b1a33]">
                    {formatInrPrice(activeDiamond.salePrice)}
                  </span>
                  <span className="font-[family-name:var(--font-albert)] text-[13px] text-[#6b7280] line-through">
                    {formatInrPrice(activeDiamond.originalPrice)}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#e5e7eb] pt-4 font-[family-name:var(--font-albert)] text-[12.5px]">
                  {[
                    ["Color", activeDiamond.intensity ? `${activeDiamond.intensity} ${activeDiamond.color}` : activeDiamond.color],
                    ["Clarity", activeDiamond.clarity],
                    ["Cut", activeDiamond.cut],
                    ["Symmetry", activeDiamond.symmetry],
                    ["Polish", activeDiamond.polish],
                    ["L/W Ratio", activeDiamond.ratio.toFixed(2)],
                    ["Table", activeDiamond.tablePercent ? `${activeDiamond.tablePercent}%` : "—"],
                    ["Depth", activeDiamond.depthPercent ? `${activeDiamond.depthPercent}%` : "—"],
                    ["Measurements", activeDiamond.measurements ?? "—"],
                    ["Fluorescence", activeDiamond.fluorescence ?? "None"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col border-b border-[#f0f0f0] pb-1.5">
                      <dt className="text-[10.5px] uppercase tracking-[0.06em] text-[#6b7280]">{k}</dt>
                      <dd className="font-semibold text-[#0b1a33]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(activeDiamond);
                    infoDialogRef.current?.close();
                  }}
                  className="w-full cursor-pointer rounded-full bg-[#0b1a33] py-3 font-[family-name:var(--font-albert)] text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#142d70]"
                >
                  Add to Cart
                </button>
                <Link
                  href={`${ROUTES.category("engagement-rings")}?diamond=${activeDiamond.id}`}
                  onClick={() => infoDialogRef.current?.close()}
                  className="text-center font-[family-name:var(--font-albert)] text-[12px] font-medium text-[#0b1a33] underline underline-offset-2"
                >
                  Choose a Setting for This Diamond
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {/* 360° Preview Dialog */}
      <dialog
        ref={spinDialogRef}
        aria-label="360 degree diamond preview"
        onClick={(e) => {
          if (e.target === e.currentTarget) spinDialogRef.current?.close();
        }}
        className="m-auto w-[min(90vw,460px)] rounded-[16px] bg-white p-5 text-center text-[#0b1a33] shadow-2xl backdrop:bg-[#0b1a33]/50"
      >
        {spinDiamond && (
          <div className="relative">
            <button
              type="button"
              aria-label="Close 360 preview"
              onClick={() => spinDialogRef.current?.close()}
              className="absolute right-0 top-0 inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[22px] leading-none text-[#0b1a33]"
            >
              ×
            </button>
            <p className="mb-3 font-[family-name:var(--font-albert)] text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8b6d2e]">
              360° Inspection View
            </p>
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[12px] bg-[#f3f4f6]">
              <Image
                src={spinDiamond.image}
                alt={spinDiamond.title}
                fill
                sizes="420px"
                unoptimized
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-[family-name:var(--font-albert)] text-[14px] font-semibold">
              {spinDiamond.carat.toFixed(2)}ct {spinDiamond.title} &middot; {formatInrPrice(spinDiamond.salePrice)}
            </p>
            <p className="mt-1 font-[family-name:var(--font-albert)] text-[12px] text-[#6b7280]">
              {spinDiamond.color} Color &middot; {spinDiamond.clarity} Clarity &middot; {spinDiamond.cert} Certified
            </p>
          </div>
        )}
      </dialog>

      {/* Subtle Add-to-Cart Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-full bg-[#0b1a33] px-5 py-3 font-[family-name:var(--font-albert)] text-[12.5px] font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </section>
  );
}
