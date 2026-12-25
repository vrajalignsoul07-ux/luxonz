import Image from "next/image";
import { ASSETS } from "@/constants/assets";

export default function ResponsibilityBanner() {
  return (
    <section aria-labelledby="gift-banner-heading" className="w-full">
      <a
        href="https://www.luxumoon.com/collections/engagement-rings"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block w-full overflow-hidden bg-burgundy-dark text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
      >
        {/* Full-bleed uploaded crimson studs velvet banner with smooth hover zoom */}
        <Image
          src={ASSETS.BRAND.STUDS_STRIP}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Subtle center vignette for crisp text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 120% at 50% 50%, rgba(140,28,36,0.42) 0%, rgba(140,28,36,0.12) 65%, transparent 100%)",
          }}
        />

        {/* Centered Gift Offer Content */}
        <div className="relative z-10 mx-auto flex min-h-[112px] max-w-3xl flex-col items-center justify-center px-4 pb-8 pt-3 sm:min-h-[132px] sm:px-6 sm:pb-10 sm:pt-4 lg:min-h-[144px]">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light sm:text-[11px] sm:tracking-[0.26em]">
            OUR CHRISTMAS GIFT TO YOU
          </p>

          <h2
            id="gift-banner-heading"
            className="mt-1 font-bodoni text-[24px] font-normal leading-tight text-surface sm:mt-1.5 sm:text-[36px] lg:text-[42px]"
          >
            Free <span className="italic text-gold-light">1 TCW</span> diamond studs
          </h2>

          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11.5px] text-cream-90 sm:mt-2 sm:text-[13px]">
            <span>On purchases over CAD $3,000</span>
            <span className="inline-flex items-center gap-1.5 border-b border-gold-light/80 pb-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors duration-300 group-hover:border-surface group-hover:text-surface">
              <span>CLAIM YOURS</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </a>
    </section>
  );
}
