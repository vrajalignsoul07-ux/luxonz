import { slug } from "@/lib/collections";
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

  const wedding = section.key === "wedding-rings";
  const education = section.key === "education";
  const twoColumns = wedding || education;
  if (section.key === "fine-jewelry" || twoColumns) {
    return (
      <div role="region" aria-label={section.label + " menu"} className="animate-mega-menu flex justify-between bg-white font-[family-name:var(--font-albert)] shadow-[0_20px_40px_rgba(0,0,0,0.07)]">
        <div className={twoColumns ? "grid w-[55%] max-w-[520px] grid-cols-2 py-[22px] pl-6 xl:pl-10" : "grid w-[57.8%] max-w-[760px] grid-cols-3 py-[22px] pl-6 xl:pl-10"}>
          {section.columns.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-[26px] text-[13px] leading-5 font-semibold tracking-[2.6px] text-[#956521] uppercase">
                {column.headingHref ? (
                  <Link href={column.headingHref} onClick={onNavigate}>{column.heading}</Link>
                ) : column.heading}
              </h3>
              <ul className={wedding ? "space-y-4" : "space-y-3"}>
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} className="flex items-center gap-[19px] px-3 py-1.5 text-[15.5px] leading-[18px] font-medium tracking-[0.6px] text-[#0a173e] no-underline transition-[color,translate] duration-200 ease-[ease] hover:translate-x-[3px] hover:text-[#8a6a35] focus-visible:text-[#8a6a35] motion-reduce:transition-none">
                      {wedding && <Image src={"/icons/ring-styles/" + slug(item.label) + ".svg"} width={30} height={30} alt="" className="size-[30px] object-contain" />}
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {education ? (
          <Image src={section.feature.image} alt={section.feature.imageAlt} width={525} height={350} className="h-[350px] w-[45%] max-w-[525px] object-cover" unoptimized />
        ) : (
          <Link href={section.feature.ctaHref} onClick={onNavigate} className={wedding ? "h-[350px] w-[45%] max-w-[525px]" : "w-[42.2%] max-w-[641px]"}>
            <Image src={section.feature.image} alt={section.feature.imageAlt} width={1053} height={575} className="h-full w-full object-cover" unoptimized />
          </Link>
        )}
      </div>
    );
  }

  if (isCatalog) {
    return (
      <div
        role="region"
        aria-label={`${section.label} menu`}
        className="animate-mega-menu max-h-[calc(100dvh-var(--announcement-height)-146px)] overflow-y-auto bg-white font-[family-name:var(--font-albert)]"
      >
        <div className="mx-auto grid max-w-[1176px] grid-cols-[560fr_380fr] gap-[clamp(24px,4vw,72px)] px-6 pt-2 pb-5 min-[1176px]:pl-[102px] min-[1176px]:pr-[62px]">
          {section.columns.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-5 text-[13px] font-semibold uppercase leading-[23.4px] tracking-[2.6px] text-[#8a6a35]">
                <Link href={column.headingHref ?? section.feature.ctaHref} onClick={onNavigate} className="block">{column.heading}</Link>
              </h3>
              <ul
                className={
                  column.threeColumns
                    ? "grid grid-cols-3 gap-x-7 gap-y-[26px]"
                    : "grid grid-cols-2 gap-x-7 gap-y-[26px]"
                }
              >
                {column.links.map((item) => (
                  <li key={`${column.heading}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      prefetch={false}
                      className="flex items-center gap-3 px-3 pt-3 text-[15.5px] font-medium leading-[18px] tracking-[0.6px] text-[#0a173e] transition-[color,translate] duration-200 ease-[ease] hover:translate-x-[3px] hover:text-[#8a6a35] focus-visible:text-[#8a6a35] motion-reduce:transition-none"
                    >
                      <span className="grid size-[30px] shrink-0 place-items-center">
                        {item.diamondShape && <DiamondShapeIcon shape={item.diamondShape} className="size-7" />}
                        {item.gemColor && <ColoredDiamondIcon color={item.gemColor} className="size-7" />}
                      </span>
                      <span>{item.label}</span>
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
    return (
      <div role="region" aria-label={section.label + " menu"}
        className="animate-mega-menu grid grid-cols-[minmax(260px,290px)_minmax(320px,480px)_minmax(260px,290px)] justify-center gap-x-4 bg-white px-4 pt-[18px] pb-6 font-[family-name:var(--font-albert)] shadow-[0_24px_48px_-20px_rgba(11,25,62,0.18)] xl:gap-x-7">
        {section.columns.map((column, index) => (
          <div key={column.heading} className={index ? "col-start-3 row-start-1 pt-2" : "col-start-1 row-start-1 pt-2"}>
            <h3 className="mb-[18px] text-[13px] font-semibold tracking-[0.18em] text-[#996b27] uppercase">
              {column.headingHref ? <Link href={column.headingHref} onClick={onNavigate}>{column.heading}</Link> : column.heading}
            </h3>
            <ul className="grid grid-cols-2 gap-x-2 xl:gap-x-5">
              {column.links.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} onClick={onNavigate} prefetch={false}
                    className="flex min-h-[63px] items-center gap-2 text-[14px] leading-5 font-medium tracking-[0.6px] text-[#0a173e] transition duration-200 hover:translate-x-[3px] hover:text-[#996b27] focus-visible:text-[#996b27] xl:gap-[21px] xl:pl-3 xl:text-[15.5px]">
                    <Image src={`/icons/${item.diamondShape ? "diamond-shapes" : "ring-styles"}/${slug(item.label)}.svg`} width={28} height={28} alt="" className="size-7 shrink-0 object-contain" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link href={section.feature.ctaHref} onClick={onNavigate} className="col-start-2 row-start-1 h-[330px] overflow-hidden rounded-[18px] shadow-[0_12px_36px_rgba(11,25,62,0.12)]">
          <Image src={section.feature.image} alt={section.feature.imageAlt} width={840} height={560} className="size-full object-cover" unoptimized />
        </Link>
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
