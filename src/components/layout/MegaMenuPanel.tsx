import Image from "next/image";
import Link from "next/link";
import type { MegaMenuSection } from "@/content/landing.types";
import { ColoredDiamondIcon, DiamondShapeIcon } from "./HeaderIcons";

interface MegaMenuPanelProps {
  section: MegaMenuSection;
  onNavigate: () => void;
}

export default function MegaMenuPanel({ section, onNavigate }: MegaMenuPanelProps) {
  const isSymmetric = section.layout === "symmetric";
  const isCatalog = section.layout === "catalog";

  if (isCatalog) {
    return (
      <div
        role="region"
        aria-label={`${section.label} menu`}
        className="animate-mega-menu max-h-[calc(100dvh-var(--announcement-height)-146px)] overflow-y-auto bg-white font-[family-name:var(--font-albert)]"
      >
        <div className="mx-auto grid max-w-[1176px] grid-cols-[588fr_408fr] gap-[clamp(16px,3vw,44px)] px-6 pb-[7px] pt-[10px] min-[1176px]:pl-[102px] min-[1176px]:pr-[34px]">
          {section.columns.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-5 font-[family-name:var(--font-albert)] text-[13px] font-semibold uppercase leading-[20px] tracking-[2.6px] text-[#956521]">
                {column.heading}
              </h3>
              <ul
                className={
                  column.threeColumns
                    ? "grid grid-cols-3 gap-y-3"
                    : "grid grid-cols-2 gap-y-3"
                }
              >
                {column.links.map((item, idx) => (
                  <li key={`${column.heading}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="group flex items-center gap-3 px-2 py-[14px] font-[family-name:var(--font-albert)] text-[15px] font-medium leading-[18px] tracking-[0.6px] text-[var(--color-dark)] hover:text-[#956521] focus-visible:text-[#956521] min-[1176px]:px-[14px]"
                    >
                      {item.diamondShape && (
                        <DiamondShapeIcon
                          shape={item.diamondShape}
                          className={`h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110 ${
                            column.threeColumns && idx >= 10
                              ? "scale-100 text-[var(--color-dark)]"
                              : "scale-[0.85] text-[#222]"
                          }`}
                        />
                      )}
                      {item.gemColor && (
                        <ColoredDiamondIcon
                          color={item.gemColor}
                          className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110"
                        />
                      )}
                      <span className="max-w-[100px]">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isSymmetric) {
    const leftColumn = section.columns[0];
    const rightColumns = section.columns.slice(1);

    return (
      <div
        role="region"
        aria-label={`${section.label} menu`}
        className="animate-mega-menu relative z-40 w-full border-x border-b border-dark-20 bg-surface font-[family-name:var(--font-albert)] shadow-[0_24px_48px_-20px_rgba(11,25,62,0.18)]"
      >
        {/* Luxumoon 3-Zone Symmetric Centered Photo Card Layout */}
        <div className="grid grid-cols-[minmax(260px,1fr)_minmax(340px,1.25fr)_minmax(270px,1fr)] items-stretch gap-8 px-8 py-9 xl:gap-12 xl:px-12">
          {/* Left Zone: Rings by Shape (2-column grid with faceted diamond sketches) */}
          {leftColumn && (
            <div className="min-w-0">
              {leftColumn.headingHref ? (
                <Link
                  href={leftColumn.headingHref}
                  onClick={onNavigate}
                  className="mb-6 inline-block text-[12px] font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-dark xl:text-[13px]"
                >
                  {leftColumn.heading}
                </Link>
              ) : (
                <h3 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold xl:text-[13px]">
                  {leftColumn.heading}
                </h3>
              )}

              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {leftColumn.links.map((item) => (
                  <li key={`${leftColumn.heading}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="group flex items-center gap-3 py-1.5 text-[15.5px] font-medium leading-[18px] tracking-[0.6px] text-dark transition-colors duration-200 hover:text-gold focus:outline-none focus-visible:text-gold"
                    >
                      {item.diamondShape && (
                        <DiamondShapeIcon
                          shape={item.diamondShape}
                          className="h-[25px] w-[25px] shrink-0 text-dark transition-all duration-200 group-hover:scale-110 group-hover:text-gold group-focus-visible:scale-110 group-focus-visible:text-gold"
                        />
                      )}
                      <span className="whitespace-nowrap">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Center Zone: Large Rounded Editorial Photo Card (matching screenshot) */}
          <Link
            href={section.feature.ctaHref}
            onClick={onNavigate}
            className="group relative flex min-h-[320px] w-full flex-col justify-start overflow-hidden rounded-2xl border border-gold/25 bg-ivory-surface p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 xl:min-h-[350px] xl:p-9"
          >
            <Image
              src={section.feature.image}
              alt={section.feature.imageAlt}
              fill
              sizes="40vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Soft top-left warm burgundy scrim for crisp serif title legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-wine-deep/65 via-burgundy-dark/20 to-transparent"
            />

            {/* Top-left Editorial Uppercase Serif Overlay Title + Micro Tagline */}
            <div className="relative z-10 text-surface">
              <p className="font-serif text-[34px] font-normal uppercase leading-[0.95] tracking-[0.04em] xl:text-[44px]">
                {section.key === "diamonds" ? "CERTIFIED" : "ENGAGEMENT"}
              </p>
              <div className="mt-1 flex items-center gap-4">
                <p className="font-serif text-[34px] font-normal uppercase leading-[0.95] tracking-[0.04em] xl:text-[44px]">
                  {section.key === "diamonds" ? "DIAMONDS" : "RINGS"}
                </p>
                <p className="max-w-[140px] text-[11px] font-normal leading-snug tracking-[0.02em] text-cream-90 xl:text-xs">
                  {section.key === "diamonds"
                    ? "Selected for fire, clarity & brilliance"
                    : "Where a moment becomes forever"}
                </p>
              </div>
            </div>
          </Link>

          {/* Right Zone: Rings By Metal (glossy circles) + Highlights */}
          <div className="flex min-w-0 flex-col justify-start gap-8">
            {rightColumns.map((column) => (
              <div key={column.heading}>
                {column.headingHref ? (
                  <Link
                    href={column.headingHref}
                    onClick={onNavigate}
                    className="mb-5 inline-block text-[12px] font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-dark xl:text-[13px]"
                  >
                    {column.heading}
                  </Link>
                ) : (
                  <h3 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold xl:text-[13px]">
                    {column.heading}
                  </h3>
                )}

                <ul
                  className={
                    column.twoColumns
                      ? "grid grid-cols-2 gap-x-3 gap-y-1.5"
                      : "flex flex-col gap-1.5"
                  }
                >
                  {column.links.map((item) => (
                    <li key={`${column.heading}-${item.label}`}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className="group flex items-center gap-2.5 py-1.5 text-[14.5px] font-medium leading-[1.25] tracking-[0.02em] text-dark transition-colors duration-200 hover:text-gold focus:outline-none focus-visible:text-gold xl:text-[15px]"
                      >
                        {(item.swatchGradient || item.swatchColor) && (
                          <span
                            aria-hidden="true"
                            style={{
                              background: item.swatchGradient ?? item.swatchColor,
                            }}
                            className="h-[22px] w-[22px] shrink-0 rounded-full border border-dark-20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_1px_2px_rgba(11,25,62,0.12)] transition-transform duration-200 group-hover:scale-110 group-hover:border-gold group-focus-visible:scale-110 group-focus-visible:border-gold"
                          />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label={`${section.label} menu`}
      className="animate-mega-menu relative z-40 w-full border-x border-b border-dark-20 bg-surface shadow-[0_24px_48px_-20px_rgba(11,25,62,0.18)]"
    >
      <div className="grid grid-cols-[1fr_38%] items-stretch xl:grid-cols-[1fr_41%]">
        {/* Left Zone: Generous Luxury Columns */}
        <div
          className={`grid content-start gap-y-6 px-8 py-10 xl:px-12 ${
            section.columns.length === 4
              ? "grid-cols-4 gap-x-8 xl:gap-x-10"
              : section.columns.length === 3
                ? "grid-cols-3 gap-x-10 xl:gap-x-14"
                : "max-w-[560px] grid-cols-2 gap-x-12"
          }`}
        >
          {section.columns.map((column) => (
            <div key={column.heading} className="min-w-0">
              {column.headingHref ? (
                <Link
                  href={column.headingHref}
                  onClick={onNavigate}
                  className="mb-6 inline-block text-[12px] font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-dark xl:text-[13px]"
                >
                  {column.heading}
                </Link>
              ) : (
                <h3 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold xl:text-[13px]">
                  {column.heading}
                </h3>
              )}

              <ul className="flex flex-col gap-5">
                {column.links.map((item) => (
                  <li key={`${column.heading}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="group inline-flex flex-col py-1 text-[15.5px] font-medium leading-[18px] tracking-[0.6px] text-dark transition-colors duration-200 hover:text-gold focus:outline-none focus-visible:text-gold"
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                      {item.subtitle && (
                        <span className="mt-1 text-xs font-normal tracking-normal text-dark-60">
                          {item.subtitle}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right Zone: Full-Height Sharp-Edged Editorial Photo Banner */}
        <Link
          href={section.feature.ctaHref}
          onClick={onNavigate}
          className="group relative flex min-h-[340px] w-full flex-col justify-end overflow-hidden bg-ivory-surface p-8 xl:min-h-[360px] xl:p-10"
        >
          <Image
            src={section.feature.image}
            alt={section.feature.imageAlt}
            fill
            sizes="42vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-wine-deep/75 via-burgundy-dark/25 to-transparent"
          />

          <div className="relative z-10 max-w-[420px]">
            <h4 className="font-serif text-[28px] font-bold italic leading-[1.1] tracking-[-0.01em] text-surface xl:text-[36px]">
              {section.feature.title}
            </h4>
            <p className="mt-3 text-[13px] font-normal leading-relaxed text-cream-90 xl:text-[14px]">
              {section.feature.description}
            </p>
            <span className="mt-5 inline-block bg-surface px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-dark transition-colors duration-200 group-hover:bg-cream">
              {section.feature.ctaLabel}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
