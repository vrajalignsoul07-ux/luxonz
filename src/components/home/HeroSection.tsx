"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import HeroSnowfall from "@/components/ui/HeroSnowfall";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { heroContent } from "@/content/home/hero";

const SLIDE_COUNT = 2;
const AUTO_SLIDE_MS = 6000;

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT);
    }, AUTO_SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused]);

  const isFirst = activeSlide === 0;
  const isSecond = activeSlide === 1;

  return (
    <section
      aria-label="Featured Collection"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const dx = event.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(dx) > 40) {
          setActiveSlide((prev) => (prev + (dx < 0 ? 1 : -1) + SLIDE_COUNT) % SLIDE_COUNT);
          setIsPaused(false);
        }
      }}
      className="relative aspect-[3/4] w-full overflow-hidden bg-[#2a060c] font-sans text-[16px] leading-[1.8] tracking-[0.6px] min-[750px]:aspect-[21/9] min-[750px]:max-h-[760px] min-[750px]:min-h-[480px]"
    >
      <div
        aria-hidden={!isFirst}
        className={`absolute inset-0 motion-reduce:transition-none ${
          isFirst
            ? "visible z-[1] opacity-100 transition-opacity duration-[900ms] ease-out"
            : "invisible opacity-0 [transition:opacity_0.9s_ease,visibility_0s_0.9s]"
        }`}
      >
        {heroContent.image && (
          <picture className="absolute inset-0">
            <source media="(max-width: 749px)" srcSet={ASSETS.HERO.IMAGE_MOBILE} />
            <Image
              src={heroContent.image}
              alt={heroContent.imageAlt ?? heroContent.title}
              fill
              unoptimized
              loading="eager"
              fetchPriority="high"
              className={`object-cover object-top min-[750px]:object-center ${
                isFirst ? "animate-hero-zoom motion-reduce:animate-none" : ""
              }`}
            />
          </picture>
        )}
        <div className="absolute inset-x-0 top-[6%] flex w-auto flex-col items-center px-[7%] text-center text-[#fbf3e6] min-[750px]:inset-x-auto min-[750px]:bottom-auto min-[750px]:left-[5%] min-[750px]:top-1/2 min-[750px]:block min-[750px]:w-[min(46%,680px)] min-[750px]:-translate-y-1/2 min-[750px]:px-0">
          <p
            className={`mb-1.5 hidden font-[family-name:var(--font-afacad)] text-[11px] font-semibold uppercase leading-[16px] tracking-[0.32em] text-[#d9b56b] min-[750px]:mb-[14px] min-[750px]:inline-flex min-[750px]:text-[13px] min-[990px]:leading-[27px] ${
              isFirst ? "animate-hero-rise" : ""
            }`}
          >
            {heroContent.eyebrow}
          </p>
          <h1
            style={{ "--delay": "0.12s" } as React.CSSProperties}
            className={`font-[family-name:var(--font-bodoni)] text-[clamp(27px,7.6vw,34px)] font-medium leading-[1.04] tracking-[-0.01em] text-inherit lining-nums [text-shadow:0_2px_24px_rgb(0_0_0/25%)] min-[750px]:whitespace-nowrap min-[750px]:text-[clamp(32px,3.8vw,64px)] ${
              isFirst ? "animate-hero-rise" : ""
            }`}
          >
            The <em className="text-[#d9b56b]">Christmas</em> Sale
          </h1>
          <p
            style={{ "--delay": "0.24s" } as React.CSSProperties}
            className={`mt-2 flex items-center justify-center gap-2.5 lining-nums min-[750px]:mt-4 min-[750px]:gap-4 ${
              isFirst ? "animate-hero-rise" : ""
            }`}
          >
            <strong className="font-sans text-[clamp(52px,15vw,64px)] font-bold leading-[0.9] tracking-[-0.02em] text-[#f0d28f] [text-shadow:0_6px_24px_rgb(0_0_0/35%)] min-[750px]:text-[clamp(76px,6.6vw,116px)]">
              55%
            </strong>
            <em className="max-w-[7.5em] border-l border-current pl-2.5 text-left font-sans text-[11px] font-semibold uppercase leading-[1.3] tracking-[0.14em] min-[750px]:pl-[14px] min-[750px]:text-[clamp(13px,1vw,16px)] min-[750px]:tracking-[0.16em]">
              off sitewide
            </em>
          </p>
          <p
            style={{ "--delay": "0.36s" } as React.CSSProperties}
            className={`mx-auto mt-[14px] hidden max-w-[34ch] font-[family-name:var(--font-afacad)] text-[15px] font-normal leading-[1.55] tracking-normal min-[750px]:block ${
              isFirst ? "animate-hero-rise" : ""
            }`}
          >
            {heroContent.description}
          </p>
          <Link
            href={heroContent.primaryCta.href}
            tabIndex={isFirst ? 0 : -1}
            style={{
              "--delay": "0.48s",
              background:
                "linear-gradient(135deg, #e8cf94, #c9a24b 55%, #e8cf94) 0 0 / 200% 100%",
            } as React.CSSProperties}
            className={`mt-[14px] inline-block border border-[#d9b56b] px-7 py-[14px] font-[family-name:var(--font-afacad)] text-[13px] font-bold uppercase leading-[1.8] tracking-[0.16em] text-[#3a0810] shadow-[0_10px_30px_rgb(0_0_0/28%)] [transition:background-position_0.5s_ease,transform_0.3s_ease] hover:-translate-y-0.5 hover:![background-position:100%_0] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white min-[750px]:mt-[26px] min-[750px]:px-[38px] min-[750px]:py-[17px] min-[750px]:text-[14px] ${
              isFirst ? "animate-hero-rise" : ""
            }`}
          >
            {heroContent.primaryCta.label}
          </Link>
        </div>
      </div>

      <div
        aria-hidden={!isSecond}
        className={`absolute inset-0 motion-reduce:transition-none ${
          isSecond
            ? "visible z-[1] opacity-100 transition-opacity duration-[900ms] ease-out"
            : "invisible opacity-0 [transition:opacity_0.9s_ease,visibility_0s_0.9s]"
        }`}
      >
        <picture className="absolute inset-0">
          <source media="(max-width: 749px)" srcSet={ASSETS.HERO.STUDS_MOBILE} />
          <Image
            src={ASSETS.HERO.STUDS_GIFT}
            alt="Diamond studs in an ivory gift box with navy velvet lining"
            fill
            unoptimized
            className={`object-cover object-top min-[750px]:object-center ${
              isSecond ? "animate-hero-zoom motion-reduce:animate-none" : ""
            }`}
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 h-[58%] bg-[linear-gradient(rgb(251_243_230/55%),rgb(251_243_230/20%)_60%,rgb(251_243_230/0%))] min-[750px]:h-full min-[750px]:bg-[linear-gradient(270deg,rgb(251_243_230/75%),rgb(251_243_230/35%)_38%,rgb(251_243_230/0%)_58%)]"
        />
        <div className="absolute inset-x-0 top-[6%] flex w-auto flex-col items-center px-[7%] text-center text-[#4e0b14] min-[750px]:inset-x-auto min-[750px]:bottom-auto min-[750px]:left-auto min-[750px]:right-[max(7%,calc(50%_-_750px))] min-[750px]:top-1/2 min-[750px]:block min-[750px]:w-[min(38%,520px)] min-[750px]:-translate-y-1/2 min-[750px]:px-0">
          <p
            className={`mb-1.5 inline-flex font-[family-name:var(--font-afacad)] text-[11px] font-semibold uppercase leading-[16px] tracking-[0.32em] text-[#8c1c24] min-[750px]:mb-[14px] min-[750px]:text-[13px] min-[990px]:leading-[27px] ${
              isSecond ? "animate-hero-rise" : ""
            }`}
          >
            Our gift to you
          </p>
          <h2
            style={{ "--delay": "0.12s" } as React.CSSProperties}
            className={`font-[family-name:var(--font-bodoni)] text-[clamp(27px,7.6vw,34px)] font-medium leading-[1.04] tracking-[-0.01em] text-inherit lining-nums min-[750px]:text-[clamp(36px,4.3vw,70px)] ${
              isSecond ? "animate-hero-rise" : ""
            }`}
          >
            Free <em className="text-[#8c1c24]">1 TCW</em> diamond studs
          </h2>
          <p
            style={{ "--delay": "0.24s" } as React.CSSProperties}
            className={`mx-auto mt-[14px] hidden max-w-[34ch] font-[family-name:var(--font-afacad)] text-[15px] font-normal leading-[1.55] tracking-normal min-[750px]:block ${
              isSecond ? "animate-hero-rise" : ""
            }`}
          >
            With every qualifying purchase, plus complimentary keepsake packaging.
          </p>
          <Link
            href={ROUTES.category("stud-earrings")}
            tabIndex={isSecond ? 0 : -1}
            style={{ "--delay": "0.36s" } as React.CSSProperties}
            className={`mt-[14px] inline-block border border-[#8c1c24] bg-[#8c1c24] px-7 py-[14px] font-[family-name:var(--font-afacad)] text-[13px] font-bold uppercase leading-[1.8] tracking-[0.16em] text-white shadow-[0_10px_30px_rgb(0_0_0/28%)] [transition:background-position_0.5s_ease,transform_0.3s_ease] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white min-[750px]:mt-[26px] min-[750px]:px-[38px] min-[750px]:py-[17px] min-[750px]:text-[14px] ${
              isSecond ? "animate-hero-rise" : ""
            }`}
          >
            Claim your studs
          </Link>
        </div>
      </div>

      <HeroSnowfall />
      <div
        className="absolute bottom-[14px] left-1/2 z-[4] flex -translate-x-1/2 gap-[10px] min-[750px]:bottom-[22px]"
        role="group"
        aria-label="Hero slides"
      >
        {[0, 1].map((idx) => (
          <button
            key={idx}
            type="button"
            aria-current={activeSlide === idx}
            aria-label={`Show slide ${idx + 1}`}
            onClick={() => {
              setActiveSlide(idx);
              setIsPaused(false);
            }}
            className={`mx-[5px] h-3 w-3 cursor-pointer rounded-full shadow-[0_0_0_1px_rgb(140_28_36/35%)] transition-[background,transform] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b56b] min-[750px]:shadow-[0_0_0_1px_rgb(0_0_0/12%),0_2px_6px_rgb(0_0_0/18%)] ${
              activeSlide === idx
                ? "scale-[1.15] bg-[#d9b56b]"
                : "bg-white/55"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
