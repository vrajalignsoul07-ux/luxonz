import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";

export default function YourRingBanner() {
  return (
    <section
      aria-labelledby="your-ring-heading"
      className="relative grid w-full overflow-hidden bg-[#0b142c] min-[750px]:aspect-[8/3]"
    >
      <picture className="relative col-start-1 row-start-1 max-[749px]:self-start max-[749px]:after:absolute max-[749px]:after:inset-x-0 max-[749px]:after:bottom-0 max-[749px]:after:h-[42%] max-[749px]:after:bg-[linear-gradient(transparent,rgba(11,20,44,0.85)_60%,#0b142c)] min-[750px]:absolute min-[750px]:inset-0">
        <source media="(max-width: 749px)" srcSet={ASSETS.BRAND.DESIGN_STUDIO_PHONE} width={1500} height={2003} />
        <Image
          src={ASSETS.BRAND.DESIGN_STUDIO}
          alt="A ring design in wireframe alongside the finished gold diamond ring"
          width={2400}
          height={1025}
          unoptimized
          className="block h-auto w-full object-cover min-[750px]:h-full"
        />
      </picture>

      <div className="relative col-start-1 row-start-1 flex min-w-0 flex-col items-center px-[6%] pt-[92%] pb-[34px] text-center min-[750px]:absolute min-[750px]:left-[56%] min-[750px]:right-[6%] min-[750px]:top-1/2 min-[750px]:-translate-y-1/2 min-[750px]:p-0">
        <span className="rounded-full border border-[#e8c992]/40 bg-[#e8c992]/7 px-2.5 py-1 text-[9px] leading-[1.4] tracking-[0.2em] text-[#e8c992] uppercase min-[750px]:px-3 min-[750px]:py-[5px] min-[750px]:text-[10px]">
          Design Studio
        </span>
        <h2 id="your-ring-heading" className="mt-2.5 font-serif text-[26px] leading-[1.15] font-normal text-[#f7f1e6] min-[750px]:mt-3.5 min-[750px]:text-[clamp(26px,2.5vw,42px)]">
          Your Ring. Your Way
        </h2>
        <p className="mt-2 max-w-[22em] text-[13px] leading-[1.6] text-[#fbf3e6]/75 min-[750px]:mt-2.5 min-[750px]:max-w-[26em] min-[750px]:text-[clamp(13px,0.95vw,15px)]">
          Customize every detail, from the diamond to the setting, for a piece
          that&apos;s uniquely yours.
        </p>
        <Link
          href={ROUTES.customEngagementRings}
          className="group mt-[18px] inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f3ddb0,#d9b172_55%,#c89b5a)] px-[18px] py-[9px] text-[10.5px] leading-[1.2] font-semibold tracking-[0.14em] text-[#0b1638] uppercase shadow-[0_6px_18px_#c99d5a38] transition duration-250 hover:brightness-105 motion-safe:hover:-translate-y-px min-[750px]:mt-[22px] min-[750px]:px-[22px] min-[750px]:py-2.5 min-[750px]:text-[11px]"
        >
          Start Designing
          <svg aria-hidden="true" className="size-[13px] transition-transform motion-safe:group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[10px] leading-[1.4] tracking-[0.04em] text-[#fbf3e6]/55 min-[750px]:mt-3.5 min-[750px]:gap-2 min-[750px]:text-[11px]">
          <span>3D preview</span>
          <span aria-hidden="true" className="size-[3px] rounded-full bg-[#e8c992]" />
          <span>Unlimited revisions</span>
          <span aria-hidden="true" className="size-[3px] rounded-full bg-[#e8c992]" />
          <span>IGI certified</span>
        </div>
      </div>
    </section>
  );
}
