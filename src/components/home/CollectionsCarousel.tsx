"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig, useInView } from "framer-motion";
import { useRef } from "react";
import { collectionsCarouselContent } from "@/content/home/collections";

const EASE = [0.22, 1, 0.36, 1] as const;

const MARQUEE_ITEMS = [
  { text: "FLAT 55% OFF", bold: false },
  { text: "BOXING DAY SALE IS LIVE", bold: true },
  { text: "FLAT 55% OFF", bold: false },
  { text: "BOXING DAY SALE IS LIVE", bold: true },
  { text: "FLAT 55% OFF", bold: false },
  { text: "BOXING DAY SALE IS LIVE", bold: true },
];

export default function CollectionsCarousel() {
  const { title, items } = collectionsCarouselContent;
  const sectionRef = useRef<HTMLElement>(null);
  const hasEnteredView = useInView(sectionRef, { once: true, amount: "some" });

  // Exact 4 cards matching Luxumoon screenshot: Engagement Rings, Eternity Band, Fine Jewelry, Wedding Band
  const featuredCollections = items.slice(0, 4);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-labelledby="collections-heading"
        className="relative isolate w-full overflow-x-clip bg-surface pt-9 lg:pt-20"
      >
        {/* Centered Uppercase Serif Heading */}
        <div className="mx-auto max-w-[1440px] px-4 text-center sm:px-8 lg:px-12">
          <motion.h2
            id="collections-heading"
            initial={{ opacity: 0, y: 14 }}
            animate={hasEnteredView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="font-serif text-[27px] font-normal uppercase leading-[1.1] tracking-[0.6px] text-ink-deep sm:text-[32px] lg:text-[35px]"
          >
            {title}
          </motion.h2>
        </div>

        {/* Swipe between collections on small screens. */}
        <div className="mx-auto mt-9 max-w-[1600px] pb-7 sm:mt-10 lg:mt-14 lg:px-8 xl:px-[50px]">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-3">
            {featuredCollections.map((item, index) => (
              <motion.div
                key={item.id}
                className="w-[75vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={hasEnteredView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: EASE,
                }}
              >
                <Link
                  href={item.href}
                  className="group block focus:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-4"
                >
                  {/* Tall Sharp-Edged Royal Navy Photo Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-dark">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1600px) 366px, (min-width: 1024px) 25vw, (min-width: 640px) 42vw, 75vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Clean Left-Aligned Label Below Card (AfacadFlux 15px/400 + 14px/400) */}
                  <div className="mt-3 text-left sm:mt-4">
                    <h3 className="font-[family-name:var(--font-afacad)] text-[14px] font-normal uppercase leading-[27px] tracking-[0.6px] text-ink-deep transition-colors group-hover:text-burgundy sm:text-[15px]">
                      {item.title}
                    </h3>
                    <span className="mt-0.5 inline-block font-[family-name:var(--font-afacad)] text-[14px] font-normal leading-[27px] text-dark-70 underline-offset-4 transition-colors group-hover:text-dark group-hover:underline">
                      {item.ctaLabel}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sale marquee */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden py-1.5"
          style={{
            background:
              "linear-gradient(90deg, #080f27, #23366a 50%, #080f27)",
          }}
        >
          <div className="border-y border-dashed border-gold-light/45 py-2">
            <div className="animate-marquee-scroll flex w-max items-center whitespace-nowrap">
              {[0, 1].map((loopIdx) => (
                <div key={loopIdx} className="flex shrink-0 items-center">
                  {MARQUEE_ITEMS.map((entry, idx) => (
                    <span
                      key={`${loopIdx}-${idx}`}
                      className="inline-flex items-center gap-3.5 px-3.5 text-[11px] uppercase tracking-[0.14em] sm:gap-5 sm:px-5 sm:text-[12px] sm:tracking-[0.16em]"
                    >
                      <span
                        className={
                          entry.bold
                            ? "font-semibold text-surface"
                            : "font-medium text-gold-light"
                        }
                      >
                        {entry.text}
                      </span>
                      <svg
                        className="h-3.5 w-3.5 shrink-0 text-gold-foil"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                      >
                        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07M12 5l-2-2m2 2 2-2m-2 16-2 2m2-2 2 2" />
                      </svg>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
