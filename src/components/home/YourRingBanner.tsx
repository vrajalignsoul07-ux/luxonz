import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";

export default function YourRingBanner() {
  return (
    <section
      aria-labelledby="your-ring-heading"
      className="relative flex min-h-[340px] w-full items-center overflow-hidden bg-burgundy-dark sm:min-h-[400px] lg:aspect-[8/3] lg:min-h-0"
    >
      {/* Full-bleed crimson wireframe + gold ring background image */}
      <Image
        src={ASSETS.BRAND.YOUR_RING_RED}
        alt="3D CAD wireframe transforming into a finished yellow gold three-stone diamond ring"
        fill
        unoptimized
        className="object-cover object-[22%_center] lg:object-center"
      />

      {/* Keep the mobile caption legible over the photo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/80 via-wine-deep/40 to-transparent lg:hidden"
      />

      {/* Right-Side Centered Overlay Copy matching Luxumoon screenshot */}
      <div className="relative z-10 flex w-full justify-center px-6 py-12 text-center sm:px-10 lg:ml-[56%] lg:w-[38%] lg:p-0">
        <div className="flex w-full flex-col items-center">
          <span className="inline-flex items-center rounded-full border border-[#E8C992]/40 bg-[#E8C992]/7 px-3 py-[5px] font-sans text-[10px] font-normal uppercase leading-[1.4] tracking-[0.2em] text-[#E8C992]">
            CHRISTMAS DESIGN STUDIO
          </span>

          <h2
            id="your-ring-heading"
            className="mt-3.5 font-serif text-[clamp(26px,2.5vw,42px)] font-normal leading-[1.15] tracking-normal text-[#F7F1E6]"
          >
            Your Ring. Your Way
          </h2>

          <p className="mt-3 max-w-[390px] font-sans text-[clamp(13px,0.95vw,15px)] font-normal leading-[1.6] tracking-normal text-[#FBF3E6]/75">
            Customize every detail, from the diamond to the setting, for a piece
            that&apos;s uniquely yours.
          </p>

          <Link
            href={ROUTES.category("engagement-rings")}
            className="group mt-[22px] inline-flex items-center gap-2 rounded-full px-[22px] py-2.5 font-sans text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.14em] text-burgundy-dark transition-[filter] duration-200 hover:brightness-105"
            style={{
              background:
                "linear-gradient(135deg, #F3DDB0 0%, #D9B172 52%, #C89B5A 100%)",
            }}
          >
            <span>START DESIGNING</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-sans text-[11px] font-normal leading-[1.4] tracking-[0.04em] text-[#FBF3E6]/55">
            <span>3D preview</span>
            <span aria-hidden="true">•</span>
            <span>Unlimited revisions</span>
            <span aria-hidden="true">•</span>
            <span>IGI certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
