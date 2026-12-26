"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ColoredDiamondIcon } from "@/components/layout/HeaderIcons";
import {
  CERT_OPTIONS,
  CLARITY_GRADES,
  COLORLESS_GRADES,
  COLOR_INTENSITIES,
  CUT_GRADES,
  DIAMOND_SHAPES,
  FANCY_COLORS,
  SORT_OPTIONS,
} from "@/content/diamonds";
import type {
  ClarityGrade,
  ColorIntensity,
  ColorlessGrade,
  CutGrade,
  DiamondCert,
  DiamondFilterState,
  DiamondMode,
  DiamondSortKey,
  FancyColorKey,
} from "@/content/diamonds/types";
import type { DiamondShapeId } from "@/content/landing.types";

interface DiamondFiltersProps {
  filters: DiamondFilterState;
  onChange: (next: DiamondFilterState) => void;
  onModeChange: (mode: DiamondMode) => void;
  onReset: () => void;
  activeFilterCount: number;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

const CLARITY_DOTS: Record<ClarityGrade, number> = {
  SI1: 7,
  VS2: 5,
  VS1: 3,
  VVS2: 2,
  VVS1: 1,
  IF: 0,
  FL: 0,
};

const DOT_POSITIONS = [
  "top-[22%] left-[25%]",
  "top-[62%] left-[60%]",
  "top-[38%] left-[72%]",
  "top-[72%] left-[28%]",
  "top-[28%] left-[52%]",
  "top-[56%] left-[40%]",
  "top-[46%] left-[18%]",
];

function FilterNumber({ value, ...props }: React.ComponentProps<"input"> & { value: number }) {
  const [editing, setEditing] = useState(false);
  const display = props.step === "0.05" ? value.toFixed(2) : value.toLocaleString("en-US");

  return (
    <input
      {...props}
      type={editing ? "number" : "text"}
      inputMode="decimal"
      value={editing ? value : display}
      onFocus={() => setEditing(true)}
      onBlur={() => setEditing(false)}
    />
  );
}

function TooltipBadge({ text }: { text: string }) {
  return (
    <span
      title={text}
      aria-label={text}
      className="inline-flex size-3.5 cursor-help items-center justify-center rounded-full bg-[#0b1a33] font-[family-name:var(--font-albert)] text-[10px] font-bold leading-none text-white"
    >
      ?
    </span>
  );
}

function toggleInArray<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export default function DiamondFilters({
  filters,
  onChange,
  onModeChange,
  onReset,
  activeFilterCount,
  viewMode,
  onViewModeChange,
}: DiamondFiltersProps) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  const caratMinBound = 0.5;
  const caratMaxBound = 20;
  const caratLeftPct = ((filters.caratMin - caratMinBound) / (caratMaxBound - caratMinBound)) * 100;
  const caratRightPct = ((filters.caratMax - caratMinBound) / (caratMaxBound - caratMinBound)) * 100;

  // Colorless active range visual divider index
  const firstColorlessIdx = COLORLESS_GRADES.findIndex((g) => filters.colorlessGrades.includes(g));
  const firstClarityIdx = CLARITY_GRADES.findIndex((g) => filters.clarities.includes(g));

  const setCaratMin = (raw: number) => {
    const val = Math.max(caratMinBound, Math.min(raw, filters.caratMax - 0.1));
    onChange({ ...filters, caratMin: Number(val.toFixed(2)) });
  };

  const setCaratMax = (raw: number) => {
    const val = Math.min(caratMaxBound, Math.max(raw, filters.caratMin + 0.1));
    onChange({ ...filters, caratMax: Number(val.toFixed(2)) });
  };

  const shapeLabel = (id: DiamondShapeId) =>
    DIAMOND_SHAPES.find((s) => s.id === id)?.label ?? id;

  const activeChips: { key: string; label: string; remove: () => void }[] = [];
  filters.shapes.forEach((s) =>
    activeChips.push({
      key: `shape-${s}`,
      label: shapeLabel(s),
      remove: () => onChange({ ...filters, shapes: filters.shapes.filter((x) => x !== s) }),
    })
  );
  if (filters.caratMin > caratMinBound || filters.caratMax < caratMaxBound) {
    activeChips.push({
      key: "carat",
      label: `Carat ${filters.caratMin} – ${filters.caratMax} ct`,
      remove: () => onChange({ ...filters, caratMin: caratMinBound, caratMax: caratMaxBound }),
    });
  }
  filters.fancyColors.forEach((c) => {
    const info = FANCY_COLORS.find((f) => f.id === c);
    activeChips.push({
      key: `fancy-${c}`,
      label: info?.label ?? c,
      remove: () =>
        onChange({ ...filters, fancyColors: filters.fancyColors.filter((x) => x !== c) }),
    });
  });
  filters.cuts.forEach((c) =>
    activeChips.push({
      key: `cut-${c}`,
      label: `Cut: ${c}`,
      remove: () => onChange({ ...filters, cuts: filters.cuts.filter((x) => x !== c) }),
    })
  );
  filters.certs.forEach((cert) =>
    activeChips.push({
      key: `cert-${cert}`,
      label: cert,
      remove: () => onChange({ ...filters, certs: filters.certs.filter((x) => x !== cert) }),
    })
  );

  const filterControls = (
    <div className="space-y-6 font-[family-name:var(--font-albert)]">
      {/* Shape Selector Row */}
      <div>
        <div className="flex gap-[5px] overflow-x-auto [scrollbar-width:thin] lg:justify-center lg:overflow-visible">
          {DIAMOND_SHAPES.map((shape) => {
            const isAllDefault = filters.shapes.length === 0;
            const isSelected = isAllDefault || filters.shapes.includes(shape.id);
            return (
              <button
                key={shape.id}
                type="button"
                aria-pressed={filters.shapes.includes(shape.id)}
                onClick={() =>
                  onChange({
                    ...filters,
                    shapes:
                      filters.shapes.length === 1 && filters.shapes[0] === shape.id
                        ? []
                        : [shape.id],
                  })
                }
                className={`flex h-[74px] w-[69px] flex-none cursor-pointer flex-col items-center justify-center gap-[3px] rounded-[10px] px-0.5 pt-[6px] pb-[5px] transition-all duration-150 ${
                  isSelected
                    ? "border border-[#0a173e] bg-[#fbf8f1] text-[#111827] shadow-[inset_0_0_0_1px_#0a173e,0_4px_12px_rgba(10,23,62,0.08)]"
                    : "border border-[#e5e7eb] text-[#6b7280] hover:border-[#0b1a33]/50 hover:text-[#0b1a33]"
                }`}
              >
                <span className="flex h-[38px] min-h-0 w-10 items-center justify-center">
                  <Image src={`/icons/diamond-shapes/picker-${shape.id}.svg`} alt="" width={36} height={36} />
                </span>
                <span className="text-[12px] font-medium leading-[1.05]">
                  {shape.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex justify-center leading-[15px]">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1 font-[family-name:var(--font-albert)] text-[12.5px] font-normal text-[#6b7080] transition hover:text-[#0b1a33]"
          >
            <span>Reset</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-3"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mode-specific Color + Intensity Row */}
      {filters.mode === "colorless" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10 md:-mt-1.5">
          {/* Colorless Color Scale */}
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-3.5 gap-y-2">
            <div className="row-span-2 flex items-center gap-1 pr-0.5">
              <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                Color
              </span>
              <TooltipBadge text="Diamond Color" />
            </div>
            {/* 7-cell visual tint strip */}
            <div className="relative grid h-5 grid-cols-7 overflow-hidden rounded-full border border-[#e9eaf2] bg-gradient-to-r from-[#fffde7] to-white">
              {COLORLESS_GRADES.map((grade, idx) => (
                <div
                  key={grade}
                  className={
                    idx === firstColorlessIdx && idx > 0
                      ? "border-l-2 border-[#0b1a33]"
                      : idx > 0
                        ? "border-l border-[#e5e7eb]/70"
                        : ""
                  }
                />
              ))}
            </div>
            {/* Segmented pills */}
            <div className="grid h-7 grid-cols-7 rounded-full bg-[#f5f5f5]" role="group" aria-label="Color grade">
              {COLORLESS_GRADES.map((grade, idx) => {
                const active = filters.colorlessGrades.includes(grade);
                return (
                  <button
                    key={grade}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChange({
                        ...filters,
                        colorlessGrades: toggleInArray<ColorlessGrade>(
                          filters.colorlessGrades,
                          grade
                        ),
                      })
                    }
                    className={`cursor-pointer text-[13px] transition ${active ? "border-y border-[#0a173e] bg-white" : "rounded-full hover:bg-white"} ${active && !filters.colorlessGrades.includes(COLORLESS_GRADES[idx - 1]) ? "rounded-l-full border-l" : ""} ${active && !filters.colorlessGrades.includes(COLORLESS_GRADES[idx + 1]) ? "rounded-r-full border-r" : ""
                    }`}
                  >
                    {grade}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clarity Scale */}
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-3.5 gap-y-2">
            <div className="row-span-2 flex items-center gap-1 pr-0.5">
              <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                Clarity
              </span>
              <TooltipBadge text="Diamond Clarity" />
            </div>
            {/* 7-cell inclusion preview strip */}
            <div className="relative grid h-5 grid-cols-7 overflow-hidden rounded-full border border-[#e9eaf2] bg-[#f6f6f8]">
              {CLARITY_GRADES.map((grade, idx) => (
                <div
                  key={grade}
                  className={`relative ${
                    idx === firstClarityIdx && idx > 0
                      ? "border-l-2 border-[#0b1a33]"
                      : idx > 0
                        ? "border-l border-[#e5e7eb]/70"
                        : ""
                  }`}
                >
                  {Array.from({ length: CLARITY_DOTS[grade] }).map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      aria-hidden="true"
                      className={`absolute size-[2px] rounded-full bg-[#4b5563]/65 ${DOT_POSITIONS[dotIdx]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="grid h-7 grid-cols-7 rounded-full bg-[#f5f5f5]" role="group" aria-label="Clarity grade">
              {CLARITY_GRADES.map((grade, idx) => {
                const active = filters.clarities.includes(grade);
                return (
                  <button
                    key={grade}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChange({
                        ...filters,
                        clarities: toggleInArray<ClarityGrade>(filters.clarities, grade),
                      })
                    }
                    className={`cursor-pointer text-[13px] transition ${active ? "border-y border-[#0a173e] bg-white" : "rounded-full hover:bg-white"} ${active && !filters.clarities.includes(CLARITY_GRADES[idx - 1]) ? "rounded-l-full border-l" : ""} ${active && !filters.clarities.includes(CLARITY_GRADES[idx + 1]) ? "rounded-r-full border-r" : ""
                    }`}
                  >
                    {grade}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          {/* 10 Colored Diamond Swatches */}
          <div>
            <div className="mb-2 flex items-center gap-1">
              <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                Color
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10" role="group" aria-label="Fancy color">
              {FANCY_COLORS.map((color) => {
                const active = filters.fancyColors.includes(color.id);
                return (
                  <button
                    key={color.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChange({
                        ...filters,
                        fancyColors: toggleInArray<FancyColorKey>(filters.fancyColors, color.id),
                      })
                    }
                    className={`flex cursor-pointer flex-col items-center gap-1 rounded-[10px] border bg-white px-1 py-2 transition ${
                      active
                        ? "border-[1.5px] border-[#0b1a33] text-[#0b1a33]"
                        : "border-[#e5e7eb] text-[#6b7280] hover:border-[#0b1a33]/50"
                    }`}
                  >
                    <ColoredDiamondIcon color={color.hex} className="size-7 shrink-0" />
                    <span className="font-[family-name:var(--font-albert)] text-[10.5px] font-medium">
                      {color.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Intensity Selector */}
          <div>
            <div className="mb-2 flex items-center gap-1">
              <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                Intensity
              </span>
              <TooltipBadge text="Color Intensity" />
            </div>
            <div className="mb-1.5 grid h-6 grid-cols-4 overflow-hidden rounded-[6px] border border-[#e5e7eb]">
              {COLOR_INTENSITIES.map((item) => (
                <div key={item.id} style={{ backgroundColor: item.swatch }} />
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1" role="group" aria-label="Color intensity">
              {COLOR_INTENSITIES.map((item) => {
                const active = filters.intensities.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChange({
                        ...filters,
                        intensities: toggleInArray<ColorIntensity>(filters.intensities, item.id),
                      })
                    }
                    className={`cursor-pointer rounded-full py-1.5 text-[11px] transition ${active ? "border border-[#0a173e]" : "border border-[#e5e7eb]"}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Primary Row: Carat | Cut | Budget */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.65fr_1fr_1.35fr] xl:items-center xl:gap-8">
        {/* Carat Dual-Thumb Range Slider */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="sm:mr-1 font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
            Carat
          </label>
          <div className="flex flex-1 items-center gap-3.5">
            <div className="flex h-[42px] w-[86px] shrink-0 flex-col leading-[14px] sm:w-[104px] rounded-[10px] border border-[#e5e7eb] bg-white px-2.5 py-1.5">
              <div className="flex items-center gap-0.5">
                <FilterNumber
                  step="0.05"
                  min={caratMinBound}
                  max={filters.caratMax - 0.1}
                  value={filters.caratMin}
                  onChange={(e) => setCaratMin(Number(e.target.value) || caratMinBound)}
                  aria-label="Minimum Carat"
                  className="min-w-0 flex-1 text-[15px] font-medium text-[#0b0f1c] outline-none"
                />
                <span className="font-[family-name:var(--font-albert)] text-[11px] text-[#6b7280]">
                  ct
                </span>
              </div>
              <span className="font-[family-name:var(--font-albert)] text-[10px] text-[#6b7280]">
                Min
              </span>
            </div>

            <div className="relative flex h-8 flex-1 items-center">
              <div className="h-[4px] w-full rounded-full bg-[#e5e7eb]" />
              <div
                className="absolute h-[4px] rounded-full bg-[#0b1a33]"
                style={{
                  left: `${caratLeftPct}%`,
                  right: `${100 - caratRightPct}%`,
                }}
              />
              <input
                type="range"
                min={caratMinBound}
                max={caratMaxBound}
                step="0.05"
                value={filters.caratMin}
                aria-label="Minimum Carat slider"
                onChange={(e) => setCaratMin(Number(e.target.value))}
                className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[22px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0b1a33] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm"
              />
              <input
                type="range"
                min={caratMinBound}
                max={caratMaxBound}
                step="0.05"
                value={filters.caratMax}
                aria-label="Maximum Carat slider"
                onChange={(e) => setCaratMax(Number(e.target.value))}
                className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[22px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0b1a33] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm"
              />
            </div>

            <div className="flex h-[42px] w-[86px] shrink-0 flex-col leading-[14px] sm:w-[104px] rounded-[10px] border border-[#e5e7eb] bg-white px-2.5 py-1.5">
              <div className="flex items-center gap-0.5">
                <FilterNumber
                  step="0.05"
                  min={filters.caratMin + 0.1}
                  max={caratMaxBound}
                  value={filters.caratMax}
                  onChange={(e) => setCaratMax(Number(e.target.value) || caratMaxBound)}
                  aria-label="Maximum Carat"
                  className="min-w-0 flex-1 text-[15px] font-medium text-[#0b0f1c] outline-none"
                />
                <span className="font-[family-name:var(--font-albert)] text-[11px] text-[#6b7280]">
                  ct
                </span>
              </div>
              <span className="font-[family-name:var(--font-albert)] text-[10px] text-[#6b7280]">
                Max
              </span>
            </div>
          </div>
        </div>

        {/* Cut Segmented Pills */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
              Cut
            </span>
            <TooltipBadge text="Diamond Cut Grade" />
          </div>
          <div className="grid h-9 flex-1 grid-cols-3 rounded-full border border-[#9ca3af]" role="group" aria-label="Cut grade">
            {CUT_GRADES.map((cut) => {
              const active = filters.cuts.includes(cut);
              return (
                <button
                  key={cut}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onChange({
                      ...filters,
                      cuts: toggleInArray<CutGrade>(filters.cuts, cut),
                    })
                  }
                  className={`cursor-pointer rounded-full text-[10px] transition ${
                    active
                      ? "border-[1.5px] border-[#0b1a33] bg-white text-[#0b1a33]"
                      : "text-[#aaa] hover:text-[#0a173e]"
                  }`}
                >
                  {cut}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget Inputs */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="sm:mr-1 font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
            Budget
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div className="flex h-[42px] min-w-0 max-w-[125px] flex-1 flex-col leading-[14px] rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-1.5">
              <div className="flex items-center gap-1">
                <span className="font-[family-name:var(--font-albert)] text-[13px] text-[#6b7280]">
                  ₹
                </span>
                <FilterNumber
                  min={0}
                  step={5000}
                  value={filters.budgetMin}
                  onChange={(e) =>
                    onChange({ ...filters, budgetMin: Math.max(0, Number(e.target.value) || 0) })
                  }
                  aria-label="Minimum Budget"
                  className="min-w-0 flex-1 text-[15px] font-medium text-[#0b0f1c] outline-none"
                />
              </div>
              <span className="font-[family-name:var(--font-albert)] text-[10px] text-[#6b7280]">
                Minimum
              </span>
            </div>
            <span className="text-[#9ca3af]" aria-hidden="true">
              —
            </span>
            <div className="flex h-[42px] min-w-0 max-w-[125px] flex-1 flex-col leading-[14px] rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-1.5">
              <div className="flex items-center gap-1">
                <span className="font-[family-name:var(--font-albert)] text-[13px] text-[#6b7280]">
                  ₹
                </span>
                <FilterNumber
                  min={0}
                  step={10000}
                  value={filters.budgetMax}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      budgetMax: Math.max(filters.budgetMin, Number(e.target.value) || 1000000),
                    })
                  }
                  aria-label="Maximum Budget"
                  className="min-w-0 flex-1 text-[15px] font-medium text-[#0b0f1c] outline-none"
                />
              </div>
              <span className="font-[family-name:var(--font-albert)] text-[10px] text-[#6b7280]">
                Maximum
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Advanced quality specs */}
      <div>
        <div className="flex items-center gap-4 before:flex-1 before:border-t before:border-[#e5e7eb] after:flex-1 after:border-t after:border-[#e5e7eb]">
          <button
            type="button"
            aria-expanded={advancedOpen}
            onClick={() => setAdvancedOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 font-[family-name:var(--font-albert)] text-[13.5px] font-medium leading-4 text-[#4b5563] transition hover:text-[#8b6d2e]"
          >
            <span>Advanced quality specs</span>
            <span aria-hidden="true" className="text-[16px] leading-none">
              {advancedOpen ? "×" : "+"}
            </span>
          </button>
        </div>

        {advancedOpen && (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1fr_0.9fr_0.7fr] lg:items-end">
            {/* Symmetry */}
            <div>
              <div className="mb-2 flex items-center gap-1">
                <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                  Symmetry
                </span>
                <TooltipBadge text="Diamond Symmetry" />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {CUT_GRADES.map((grade) => {
                  const active = filters.symmetries.includes(grade);
                  return (
                    <button
                      key={grade}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        onChange({
                          ...filters,
                          symmetries: toggleInArray<CutGrade>(filters.symmetries, grade),
                        })
                      }
                      className={`cursor-pointer rounded-full px-2 py-2 font-[family-name:var(--font-albert)] text-[10.5px] font-semibold transition ${
                        active
                          ? "border-[1.5px] border-[#0b1a33] bg-white text-[#0b1a33]"
                          : "border border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#0b1a33]/50"
                      }`}
                    >
                      {grade}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Polish */}
            <div>
              <div className="mb-2 flex items-center gap-1">
                <span className="font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                  Polish
                </span>
                <TooltipBadge text="Diamond Polish" />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {CUT_GRADES.map((grade) => {
                  const active = filters.polishes.includes(grade);
                  return (
                    <button
                      key={grade}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        onChange({
                          ...filters,
                          polishes: toggleInArray<CutGrade>(filters.polishes, grade),
                        })
                      }
                      className={`cursor-pointer rounded-full px-2 py-2 font-[family-name:var(--font-albert)] text-[10.5px] font-semibold transition ${
                        active
                          ? "border-[1.5px] border-[#0b1a33] bg-white text-[#0b1a33]"
                          : "border border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#0b1a33]/50"
                      }`}
                    >
                      {grade}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* L/W Ratio */}
            <div>
              <label className="mb-2 block font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                Ratio
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.05"
                  min={0.5}
                  max={3}
                  placeholder="1.00"
                  value={filters.ratioMin}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      ratioMin: Math.max(0.5, Number(e.target.value) || 1),
                    })
                  }
                  aria-label="Minimum Ratio"
                  className="w-full rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-2 font-[family-name:var(--font-albert)] text-[12.5px] font-semibold text-[#0b1a33] outline-none focus:border-[#0b1a33]"
                />
                <span className="text-[#9ca3af]">—</span>
                <input
                  type="number"
                  step="0.05"
                  min={0.5}
                  max={3}
                  placeholder="2.75"
                  value={filters.ratioMax}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      ratioMax: Math.min(3, Number(e.target.value) || 2.75),
                    })
                  }
                  aria-label="Maximum Ratio"
                  className="w-full rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-2 font-[family-name:var(--font-albert)] text-[12.5px] font-semibold text-[#0b1a33] outline-none focus:border-[#0b1a33]"
                />
              </div>
            </div>

            {/* Certificate */}
            <div>
              <span className="mb-2 block font-[family-name:var(--font-albert)] text-[15px] font-medium text-[#0b0f1c]">
                Certificate
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {CERT_OPTIONS.map((cert) => {
                  const active = filters.certs.includes(cert);
                  return (
                    <button
                      key={cert}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        onChange({
                          ...filters,
                          certs: toggleInArray<DiamondCert>(filters.certs, cert),
                        })
                      }
                      className={`cursor-pointer rounded-full px-3 py-2 font-[family-name:var(--font-albert)] text-[11.5px] font-semibold transition ${
                        active
                          ? "border-[1.5px] border-[#0b1a33] bg-white text-[#0b1a33]"
                          : "border border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#0b1a33]/50"
                      }`}
                    >
                      {cert}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="mb-5">
      {/* Main Mode Tabs: Colorless Diamonds vs Colored Diamonds */}
      <div className="mb-6 flex justify-center">
        <div
          role="tablist"
          aria-label="Diamond type"
          className="inline-flex h-[46px] w-[268px] max-w-full gap-0.5 sm:h-12 sm:w-auto rounded-full border border-[#ebe1d2] bg-[#fbf8f1] p-1 sm:p-[3px]"
        >
          <button
            role="tab"
            type="button"
            aria-selected={filters.mode === "colorless"}
            onClick={() => onModeChange("colorless")}
            className={`inline-flex cursor-pointer items-center flex-1 justify-center gap-1.5 rounded-full font-[family-name:var(--font-albert)] text-[14px] transition sm:flex-none sm:gap-2 sm:px-[18px] ${
              filters.mode === "colorless"
                ? "border border-[#0a173e] bg-white font-semibold sm:border-[#ebe1d2] text-[#0a173e] shadow-[0_2px_6px_rgba(10,23,62,0.06)]"
                : "border border-transparent font-medium text-[#6b7080] hover:text-[#0a173e]"
            }`}
          >
            <Image src="/icons/diamond-shapes/picker-colorless.svg" width={14} height={14} alt="" />
            <span className="hidden sm:inline">Colorless Diamonds</span>
            <span className="sm:hidden">Colorless</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={filters.mode === "colored"}
            onClick={() => onModeChange("colored")}
            className={`inline-flex cursor-pointer items-center flex-1 justify-center gap-1.5 rounded-full font-[family-name:var(--font-albert)] text-[14px] transition sm:flex-none sm:gap-2 sm:px-[18px] ${
              filters.mode === "colored"
                ? "border border-[#0a173e] bg-white font-semibold sm:border-[#ebe1d2] text-[#0a173e] shadow-[0_2px_6px_rgba(10,23,62,0.06)]"
                : "border border-transparent font-medium text-[#6b7080] hover:text-[#0a173e]"
            }`}
          >
            <Image src="/icons/diamond-shapes/picker-fancy.svg" width={14} height={14} alt="" />
            <span className="hidden sm:inline">Colored Diamonds</span>
            <span className="sm:hidden">Colored</span>
          </button>
        </div>
      </div>

      {/* Desktop Inline Filters */}
      <div className="hidden md:block">{filterControls}</div>

      {/* Mobile Compact Toolbar */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        <button
          type="button"
          onClick={() => drawerRef.current?.showModal()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0b1a33] bg-white px-4 py-2 font-[family-name:var(--font-albert)] text-[12.5px] font-semibold text-[#0b1a33]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M4 3v18M12 3v18M20 3v18M1 14h6M9 8h6M17 16h6" />
          </svg>
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#0b1a33] text-[10.5px] text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2">
          <select
            aria-label="Sort diamonds"
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value as DiamondSortKey })}
            className="max-w-[155px] cursor-pointer rounded-full border border-[#e5e7eb] bg-white px-3 py-2 font-[family-name:var(--font-albert)] text-[12px] font-medium text-[#0b1a33] outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onViewModeChange(viewMode === "grid" ? "list" : "grid")}
            aria-label={`Switch to ${viewMode === "grid" ? "list" : "grid"} view`}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#0b1a33]"
          >
            {viewMode === "grid" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="4" y="4" width="6" height="6" rx="1" />
                <rect x="14" y="4" width="6" height="6" rx="1" />
                <rect x="4" y="14" width="6" height="6" rx="1" />
                <rect x="14" y="14" width="6" height="6" rx="1" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 md:hidden">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.remove}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ebe7df] bg-[#faf8f4] px-3 py-1 font-[family-name:var(--font-albert)] text-[11.5px] font-medium text-[#0b1a33]"
            >
              <span>{chip.label}</span>
              <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
      )}

      {/* Mobile Sticky Bottom Floating Filters Pill */}
      <button
        type="button"
        onClick={() => drawerRef.current?.showModal()}
        className="fixed bottom-5 left-1/2 z-40 inline-flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-[#0b1a33] px-5 py-2.5 font-[family-name:var(--font-albert)] text-[12.5px] font-semibold text-white shadow-[0_10px_28px_rgba(11,26,51,0.35)] md:hidden"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 3v18M12 3v18M20 3v18M1 14h6M9 8h6M17 16h6" />
        </svg>
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-[10.5px] font-bold text-[#0b1a33]">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Mobile Bottom-Sheet Drawer */}
      <dialog
        ref={drawerRef}
        aria-label="Diamond Filters"
        onClick={(e) => {
          if (e.target === e.currentTarget) drawerRef.current?.close();
        }}
        className="animate-filter-drawer fixed inset-x-0 bottom-0 top-auto m-0 h-[82dvh] w-full max-w-none flex-col rounded-t-[20px] bg-white text-[#0b1a33] open:flex backdrop:bg-[#0b1a33]/45"
      >
        <header className="flex items-center justify-between border-b border-[#ebe7df] px-5 py-4">
          <h2 className="font-serif text-[22px] font-normal text-[#0b1a33]">Filters</h2>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => drawerRef.current?.close()}
            className="cursor-pointer text-[26px] leading-none text-[#0b1a33]"
          >
            ×
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">{filterControls}</div>
        <footer className="border-t border-[#ebe7df] px-5 py-4">
          <button
            type="button"
            onClick={() => drawerRef.current?.close()}
            className="w-full cursor-pointer rounded-full bg-[#0b1a33] py-3 font-[family-name:var(--font-albert)] text-[13px] font-semibold uppercase tracking-[0.1em] text-white"
          >
            Show Results
          </button>
        </footer>
      </dialog>
    </div>
  );
}
