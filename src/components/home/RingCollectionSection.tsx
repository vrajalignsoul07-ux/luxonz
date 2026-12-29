import Image from "next/image";
import Link from "next/link";
import { ringCollectionContent } from "@/content/home/ringCollection";
import { collectionContainer } from "./collectionLayout";

export default function RingCollectionSection() {
  return (
    <section
      aria-labelledby="ring-collection-heading"
      className="w-full overflow-x-clip bg-cream pb-10 pt-6 sm:pb-14 sm:pt-8 lg:pb-[60px] lg:pt-[46px]"
    >
      <div className={`${collectionContainer} grid grid-cols-1 items-center gap-8 lg:grid-cols-[500fr_611fr] lg:gap-14`}>
        {/* Left Editorial Column (Luxumoon "LOVE, MADE TO LAST" split structure) */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Eyebrow Row with gold diamond sparkles (AfacadFlux 11.5px / 700 / 0.14em) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-[family-name:var(--font-afacad)] text-[11.5px] font-bold uppercase leading-[27px] tracking-[0.14em] text-gold lg:justify-start">
            {ringCollectionContent.eyebrowItems.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <svg
                    className="h-2 w-2 text-gold"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
                  </svg>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>

          {/* Display Italic Headline (Poppins 700 italic + Bodoni Moda italic accent) */}
          <h2 id="ring-collection-heading" className="mt-5 text-burgundy-dark">
            <span className="block font-sans text-[clamp(40px,5.7vw,76px)] font-bold italic uppercase leading-[1.02] tracking-[-0.01em]">
              {ringCollectionContent.headingTop}
            </span>
            <span className="flex items-baseline justify-center gap-2.5 sm:gap-4 lg:justify-start">
              <span className="font-sans text-[clamp(40px,5.7vw,76px)] font-bold italic uppercase leading-[1.02] tracking-[-0.01em]">
                TO
              </span>
              <span className="relative inline-block font-[family-name:var(--font-bodoni)] text-[clamp(42px,5.2vw,76px)] font-normal italic uppercase leading-[1.02] tracking-[0.01em] text-burgundy-dark">
                {ringCollectionContent.headingAccent}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 18"
                  fill="none"
                  className="absolute -bottom-3 left-0 h-4 w-full text-[#C8323A]"
                >
                  <path
                    d="M3 12.5C62 3.5 148 2.5 217 9.5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 15.5C72 8 150 7.2 204 12.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </span>
          </h2>

          <p className="mt-[22px] max-w-[430px] font-[family-name:var(--font-afacad)] text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7] text-[#0A173E]/72">
            {ringCollectionContent.description}
          </p>

          {/* Primary Button + Underlined Link (AfacadFlux 14px / 600 / 0.6px) */}
          <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:gap-[26px]">
            <Link
              href={ringCollectionContent.primaryCta.href}
              className="group inline-flex items-center gap-2.5 rounded-[4px] bg-burgundy-dark px-5 py-3.5 font-[family-name:var(--font-afacad)] text-[14px] font-semibold leading-[25.2px] tracking-[0.6px] text-surface transition-colors duration-200 hover:bg-burgundy sm:gap-3 sm:px-[23px]"
            >
              <span>{ringCollectionContent.primaryCta.label}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <Link
              href={ringCollectionContent.secondaryCta.href}
              className="border-b border-burgundy-dark pb-1 font-[family-name:var(--font-afacad)] text-[14px] font-semibold leading-[25.2px] tracking-[0.6px] text-burgundy-dark transition-colors duration-200 hover:border-burgundy hover:text-burgundy"
            >
              {ringCollectionContent.secondaryCta.label}
            </Link>
          </div>

          {/* Hairline Divider + 3 Trust Stats (Bodoni Moda 22px italic + Poppins 11px/600) */}
          <div className="mt-6 grid w-full grid-cols-3 gap-2 border-t border-dark-20 pt-5 sm:mt-9 sm:flex sm:w-auto sm:gap-[34px]">
            {ringCollectionContent.trustStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-[family-name:var(--font-bodoni)] text-[20px] font-normal italic leading-[1.1] tracking-[0.6px] text-burgundy-dark sm:text-[22px]">
                  {stat.value}
                </p>
                <p className="mt-1 font-sans text-[10px] font-semibold uppercase leading-[19.8px] tracking-[0.1em] text-[#0A173E]/60 sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Staggered Editorial Numbered Ring Cards (2 side-by-side on mobile & desktop) */}
        <div className="grid grid-cols-2 gap-3 sm:items-start sm:gap-[18px] sm:pb-14">
          {ringCollectionContent.categories.map((category, index) => {
            const isStaggered = index === 1;
            return (
              <Link
                key={category.number}
                href={category.href}
                className={`relative flex flex-col overflow-hidden rounded-[6px] bg-surface shadow-[0_26px_60px_-28px_rgba(11,25,62,0.28)] ${
                  isStaggered ? "sm:translate-y-14" : ""
                }`}
              >
                {/* Notched Burgundy Swallowtail Ribbon Badge */}
                <span
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 91% 50%, 100% 100%, 0 100%)",
                  }}
                  className="absolute left-0 top-3.5 z-20 bg-burgundy py-1.5 pl-1.5 pr-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-surface shadow-sm"
                >
                  {category.badge}
                </span>

                {/* Tall Studio Ring Photo with Thin Gold Inset Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-ivory-surface">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                    className="object-cover object-center brightness-[1.04] contrast-[0.98]"
                  />

                  {/* Subtle warm ivory sheen matching Luxumoon cream card aesthetic */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ivory-gradient-start/30 via-transparent to-ivory-gradient-start/12"
                  />

                  {/* Delicate antique-gold inset editorial border */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-[3px] border border-gold/40"
                  />

                  {/* Bottom Floating White Rounded Label Pill */}
                  <div className="absolute inset-x-2 bottom-2 z-20 flex items-center justify-between rounded-[4px] bg-surface/95 px-2.5 py-2 shadow-[0_8px_24px_-12px_rgba(11,25,62,0.2)] backdrop-blur-[2px] sm:inset-x-3 sm:bottom-3 sm:px-4 sm:py-3">
                    <div className="flex min-w-0 items-baseline gap-1.5 sm:gap-2.5">
                      <span className="font-[family-name:var(--font-bodoni)] text-[12px] font-normal italic leading-[20px] text-[#C8323A] sm:text-[14px] sm:leading-[25.2px]">
                        {category.number}
                      </span>
                      <span className="truncate font-[family-name:var(--font-afacad)] text-[11px] font-bold uppercase leading-[18px] tracking-[0.06em] text-burgundy-dark sm:text-[13px] sm:leading-[23.4px] sm:tracking-[0.08em]">
                        {category.label}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xs text-burgundy-dark sm:text-sm"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
