import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

export default function ResponsibilityBanner() {
  return (
    <section aria-labelledby="gift-banner-heading">
      <Link
        href={ROUTES.category("engagement-rings")}
        className="group relative flex min-h-[180px] items-center overflow-hidden bg-[#070c22] font-afacad text-[#fbf3e6] focus-visible:ring-2 focus-visible:ring-inset max-[749px]:after:absolute max-[749px]:after:inset-0 max-[749px]:after:bg-[linear-gradient(90deg,transparent_50%,rgba(7,12,34,.55)_62%)]"
      >
        <Image
          src="/images/banners/studs-navy.jpeg"
          alt=""
          fill
          unoptimized
          className="object-cover object-[12.4%_center] transition-transform duration-700 motion-safe:group-hover:scale-[1.035] min-[750px]:object-center"
        />
        <div className="relative z-10 flex w-full flex-col items-end gap-1.5 py-4 pr-[4%] pl-[56%] text-right min-[750px]:items-center min-[750px]:px-[23%] min-[750px]:text-center">
          <p className="text-[10px] leading-[1.8] font-semibold tracking-[0.16em] text-[#e8c992] uppercase min-[750px]:text-[11px]">
            Our gift to you
          </p>
          <h2 id="gift-banner-heading" className="font-bodoni text-[20px] leading-[1.05] min-[750px]:text-[clamp(26px,2.8vw,44px)]">
            Free <em className="text-[#e8c992]">1 TCW</em> diamond studs
          </h2>
          <div className="flex flex-wrap items-center justify-end gap-2 text-xs leading-[1.35] min-[750px]:justify-center min-[750px]:gap-4 min-[750px]:text-[15px]">
            <span>On purchases over CAD $3,000</span>
            <span className="inline-flex items-center gap-1.5 border-b border-current pb-0.5 text-xs leading-[1.8] font-bold tracking-[0.16em] text-[#e8c992] uppercase group-hover:text-white">
              Claim yours <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1">&rarr;</span>
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
