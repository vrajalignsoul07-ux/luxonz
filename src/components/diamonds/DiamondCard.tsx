"use client";

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { formatInrPrice } from "@/content/diamonds";
import type { DiamondItem } from "@/types/diamond.types";

interface DiamondCardProps {
  diamond: DiamondItem;
  viewMode: "grid" | "list";
  onMoreInfo: (diamond: DiamondItem) => void;
  onAddToCart: (diamond: DiamondItem) => void;
  onOpen360: (diamond: DiamondItem) => void;
}

function Icon360({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 12c0 2.5-4 4.5-9 4.5S3 14.5 3 12s4-4.5 9-4.5c2.2 0 4.3.4 5.8 1.1" />
      <path d="m14 14 3.5 2-1.5 3.5" />
    </svg>
  );
}

function SpecStrip({
  diamond,
  compact = false,
}: {
  diamond: DiamondItem;
  compact?: boolean;
}) {
  const specs = [
    { label: "Carat", value: diamond.carat.toFixed(2) },
    { label: "Color", value: diamond.color },
    { label: "Clarity", value: diamond.clarity },
    { label: "Ratio", value: diamond.ratio.toFixed(2) },
  ];

  return (
    <dl
      className={`grid grid-cols-4 text-center ${
        compact ? "divide-x divide-[#e5e7eb] py-1" : "divide-x divide-[#efe5d5]"
      }`}
    >
      {specs.map((spec) => (
        <div key={spec.label} className="px-1">
          <dd className={compact ? "font-[family-name:var(--font-albert)] text-[13px] font-semibold leading-tight text-[#0b1a33] sm:text-[13.5px]" : "font-serif text-[15px] font-medium leading-[18px] text-[#0a173e]"}>
            {spec.value}
          </dd>
          <dt className={compact ? "mt-0.5 font-[family-name:var(--font-albert)] text-[10.5px] font-normal leading-tight text-[#6b7280] sm:text-[11px]" : "mt-0.5 font-albert text-[10px] leading-3 text-[#536080]"}>
            {spec.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

export default function DiamondCard({
  diamond,
  viewMode,
  onMoreInfo,
  onAddToCart,
  onOpen360,
}: DiamondCardProps) {
  if (viewMode === "list") {
    return (
      <article className="group flex flex-col gap-4 rounded-[12px] border border-[#e5e7eb] bg-white p-3.5 transition-all duration-200 hover:border-[#0b1a33] hover:shadow-[0_12px_32px_-12px_rgba(11,26,51,0.16)] sm:flex-row sm:items-center sm:gap-5 sm:p-4">
        {/* Square Thumbnail */}
        <div className="relative h-[108px] w-[108px] shrink-0 overflow-hidden rounded-[10px] bg-[#f3f4f6]">
          <Image
            src={diamond.image}
            alt={`${diamond.carat.toFixed(2)}ct ${diamond.color} ${diamond.clarity} ${diamond.title}`}
            fill
            sizes="108px"
            unoptimized
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-[#b91c2c] px-2 py-0.5 font-[family-name:var(--font-albert)] text-[9.5px] font-bold uppercase tracking-[0.04em] text-white">
            {diamond.discountPercent}% OFF
          </span>
          {diamond.has360 && (
            <button
              type="button"
              onClick={() => onOpen360(diamond)}
              aria-label={`Play 360 video for ${diamond.carat.toFixed(2)}ct ${diamond.title}`}
              className="absolute bottom-2 left-2 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 font-[family-name:var(--font-albert)] text-[10px] font-semibold text-[#0b1a33] shadow-sm transition hover:bg-white"
            >
              <Icon360 className="size-3" />
              <span>360°</span>
            </button>
          )}
        </div>

        {/* Title */}
        <div className="min-w-[140px] flex-1">
          <h3 className="font-[family-name:var(--font-albert)] text-[16px] font-semibold text-[#0b1a33]">
            {diamond.title}
          </h3>
          {diamond.intensity && (
            <p className="mt-0.5 font-[family-name:var(--font-albert)] text-[11.5px] uppercase tracking-[0.08em] text-[#8b6d2e]">
              {diamond.intensity} {diamond.color}
            </p>
          )}
          <p className="mt-1 font-[family-name:var(--font-albert)] text-[12px] text-[#6b7280]">
            {diamond.cert} Certified
          </p>
        </div>

        {/* Price Block */}
        <div className="min-w-[130px] sm:text-right">
          <p className="font-[family-name:var(--font-albert)] text-[12px] text-[#6b7280] line-through">
            {formatInrPrice(diamond.originalPrice)}
          </p>
          <p className="font-[family-name:var(--font-cormorant)] text-[21px] font-bold leading-tight text-[#0b1a33]">
            {formatInrPrice(diamond.salePrice)}
          </p>
        </div>

        {/* 4-column Spec Strip */}
        <div className="w-full sm:w-[260px] sm:border-x sm:border-[#e5e7eb] sm:px-3">
          <SpecStrip diamond={diamond} compact />
        </div>

        {/* Actions */}
        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:w-[228px]">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onMoreInfo(diamond)}
              className="cursor-pointer rounded-full border border-[#0b1a33] bg-white px-3 py-2 font-[family-name:var(--font-albert)] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0b1a33] transition hover:bg-[#faf8f4]"
            >
              More Info
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(diamond)}
              className="cursor-pointer rounded-full bg-[#0b1a33] px-3 py-2 font-[family-name:var(--font-albert)] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#142d70]"
            >
              Add to Cart
            </button>
          </div>
          <Link
            href={`${ROUTES.category("engagement-rings")}?diamond=${diamond.id}`}
            className="text-center font-[family-name:var(--font-albert)] text-[11.5px] font-medium text-[#0b1a33] underline underline-offset-2 transition hover:text-[#8b6d2e]"
          >
            Choose a Setting for This Diamond
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative rounded-[14px] border border-[#efe5d5] bg-white transition-[translate,box-shadow,border-radius,border-color] duration-200 motion-reduce:transition-none md:hover:z-20 md:hover:-translate-y-0.5 md:hover:rounded-b-none md:hover:border-[#0a173e] md:hover:shadow-[0_8px_32px_#0a173e26] md:has-[:focus-visible]:z-20 md:has-[:focus-visible]:rounded-b-none md:has-[:focus-visible]:border-[#0a173e]">
      {/* Top Square Image Area */}
      <div className="relative aspect-square w-full overflow-hidden rounded-t-[13px] bg-[#f3f4f6]">
        <button
          type="button"
          onClick={() => onMoreInfo(diamond)}
          className="relative block size-full cursor-pointer"
          aria-label={`View details for ${diamond.carat.toFixed(2)}ct ${diamond.title}`}
        >
          <Image
            src={diamond.image}
            alt={`${diamond.carat.toFixed(2)}ct ${diamond.color} ${diamond.clarity} ${diamond.title}`}
            fill
            sizes="(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 25vw"
            unoptimized
            className="object-cover object-center"
          />
        </button>

        {/* Top-left Crimson Discount Badge */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#d32f39] px-2.5 py-1 font-serif text-[12px] font-medium uppercase leading-none text-white">
          {diamond.discountPercent}% OFF
        </span>

        {/* Bottom-left 360° Pill Button */}
        {diamond.has360 && (
          <button
            type="button"
            onClick={() => onOpen360(diamond)}
            aria-label="Play 360 video"
            className="absolute bottom-2 left-2 cursor-pointer md:bottom-3 md:left-[15px]"
          >
            <Image src="/icons/360.svg" width={52} height={31} alt="" unoptimized />
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-3.5 sm:pb-3.5 sm:pt-3 md:px-2 md:pt-3 md:pb-2">
        {/* Mobile layout: specs above title & price */}
        <div className="mb-2 border-b border-[#f0f0f0] pb-2 md:hidden">
          <SpecStrip diamond={diamond} compact />
        </div>

        {/* Title & Price Row */}
        <div className="flex flex-col gap-0.5 md:flex-row md:flex-wrap md:items-baseline md:justify-between md:gap-x-2 md:px-2 xl:px-4">
          <button
            type="button"
            onClick={() => onMoreInfo(diamond)}
            className="cursor-pointer text-left font-[family-name:var(--font-albert)] text-[13.5px] font-semibold leading-snug text-[#0b1a33] hover:text-[#8b6d2e] sm:text-[14.5px] md:text-sm md:font-medium"
          >
            {diamond.title}
          </button>
          <div className="flex items-baseline gap-1.5 md:flex-wrap md:justify-end">
            <span className="font-[family-name:var(--font-albert)] text-[11px] font-normal text-[#6b7280] line-through sm:text-[11.5px] md:font-serif md:text-sm md:leading-none md:text-[#8792ac]">
              {formatInrPrice(diamond.originalPrice)}
            </span>
            <span className="font-[family-name:var(--font-cormorant)] text-[17px] font-bold leading-none text-[#0b1a33] sm:text-[18px] md:font-serif md:text-base md:font-medium">
              {formatInrPrice(diamond.salePrice)}
            </span>
          </div>
        </div>

        {/* Desktop spec strip */}
        <div className="mt-3.5 hidden md:block">
          <SpecStrip diamond={diamond} />
        </div>

        {/* Desktop Hover Expansion Actions */}
        <div className="pointer-events-none absolute -inset-x-px top-full hidden rounded-b-[14px] border border-t-0 border-[#0a173e] bg-white px-3.5 pt-1.5 pb-3.5 opacity-0 shadow-[0_16px_24px_-10px_#0a173e33] transition-opacity duration-200 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 motion-reduce:transition-none md:block">
          <div className="grid grid-cols-[1fr_1.1fr] gap-2">
            <button
              type="button"
              onClick={() => onMoreInfo(diamond)}
              className="cursor-pointer rounded-full border border-[#0b1a33] bg-white min-h-10 px-1 font-serif text-[11px] font-medium uppercase tracking-[0.06em] xl:text-xs text-[#0b1a33] transition hover:bg-[#faf8f4]"
            >
              More Info
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(diamond)}
              className="cursor-pointer rounded-full bg-[#0b1a33] min-h-10 px-1 font-serif text-[11px] font-medium uppercase tracking-[0.06em] xl:text-xs text-white transition hover:bg-[#142d70]"
            >
              Add to Cart
            </button>
          </div>
          <Link
            href={`${ROUTES.category("engagement-rings")}?diamond=${diamond.id}`}
            className="mt-3.5 block text-center font-albert text-xs font-semibold text-[#0b1a33] underline underline-offset-2 transition hover:text-[#8b6d2e]"
          >
            Choose a Setting for This Diamond
          </Link>
        </div>
      </div>
    </article>
  );
}
