import Image from "next/image";
import { ASSETS } from "@/constants/assets";
import { collectionContainer } from "./collectionLayout";

export default function CertificationGarlandStrip() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Pure White Certification Seal Strip (GIA | HRD | IGI) — non-clickable */}
      <div className="pointer-events-none w-full select-none bg-surface">
        <div
          className={`${collectionContainer} grid h-[clamp(80px,12.5vw,140px)] grid-cols-3 items-center`}
        >
          {/* Official GIA Logo */}
          <div className="flex items-center" aria-label="GIA Certified">
            <Image
              src={ASSETS.BRAND.GIA_LOGO}
              alt="GIA — Gemological Institute of America"
              width={1000}
              height={329}
              className="h-auto w-[min(20vw,200px)] object-contain"
            />
          </div>

          <div className="w-[min(16vw,124px)] justify-self-center" aria-label="HRD Antwerp Certified">
            <Image
              src={ASSETS.BRAND.HRD_LOGO}
              alt="HRD Antwerp"
              width={453}
              height={250}
              unoptimized
              className="h-auto w-full"
            />
          </div>

          {/* Official IGI Logo */}
          <div className="flex items-center" aria-label="IGI Certified — International Gemological Institute">
            <Image
              src={ASSETS.BRAND.IGI_LOGO}
              alt="IGI — International Gemological Institute"
              width={350}
              height={144}
              className="ml-auto h-auto w-[min(16vw,152px)] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Warm Cream Band with Edge-to-Edge Photorealistic Holiday Evergreen Garland */}
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-cream"
      >
        <Image
          src={ASSETS.BRAND.GARLAND}
          alt=""
          width={1887}
          height={205}
          sizes="100vw"
          className="-mb-[1.8%] block h-auto w-full object-cover object-center"
        />
      </div>
    </div>
  );
}
