"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CardRotation } from "./ProductSpin";
import { productCatalog } from "@/content/fine-jewelry/collections";
import { BEST_SELLER_ITEMS } from "@/content/home/bestSellers";
import { ROUTES } from "@/constants/routes";
import { useWishlist } from "@/lib/wishlist";

type MetalKey = "yellow" | "white" | "rose";

const METAL_SWATCHES: ReadonlyArray<{
  key: MetalKey;
  label: string;
  gradient: string;
}> = [
  {
    key: "yellow",
    label: "Yellow Gold",
    gradient: "linear-gradient(135deg, #F3DDB0 0%, #D9B172 48%, #B68A42 100%)",
  },
  {
    key: "white",
    label: "White Gold",
    gradient: "linear-gradient(135deg, #FFFFFF 0%, #E1E4E8 52%, #BEC4CC 100%)",
  },
  {
    key: "rose",
    label: "Rose Gold",
    gradient: "linear-gradient(135deg, #F6D8CE 0%, #DF9D8D 52%, #C67C6B 100%)",
  },
];

export default function BestSellerSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const wishlist = useWishlist();
  const [spin, setSpin] = useState<string | null>(null);
  const [activeMetal, setActiveMetal] = useState<Record<string, MetalKey>>({});
  const [activePhotoIndex, setActivePhotoIndex] = useState<Record<string, number>>({});
  const [showPrev, setShowPrev] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => setShowPrev(el.scrollLeft > 4);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function scrollPrev() {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 300);
    el.scrollBy({ left: -step, behavior: "smooth" });
  }

  function scrollNext() {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    const step = Math.max(el.clientWidth * 0.72, 300);
    setShowPrev(true);
    el.scrollBy({ left: step, behavior: "smooth" });
  }

  return (
    <section
      aria-labelledby="best-seller-heading"
      className="relative w-full overflow-x-clip bg-surface py-14 lg:py-20"
    >
      {/* Top Heading Row */}
      <div className="mx-auto flex max-w-[1440px] items-baseline justify-between px-5 sm:px-8 lg:px-14">
        <h2
          id="best-seller-heading"
          className="font-serif text-[26px] font-normal uppercase leading-none tracking-normal text-ink-deep sm:text-[30px] lg:text-[32px]"
        >
          BEST SELLER
        </h2>
        <Link
          href={ROUTES.category("engagement-rings")}
          className="border-b border-dark/60 pb-0.5 font-[family-name:var(--font-afacad)] text-[14px] font-normal leading-[25.2px] tracking-[0.6px] text-dark transition-colors hover:border-burgundy hover:text-burgundy"
        >
          See Full Collection
        </Link>
      </div>

      {/* Horizontal Carousel Track with 4 Full Cards + Peeking 5th Card */}
      <div className="relative mt-6 w-full sm:mt-8">
        {showPrev && (
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous best sellers"
            className="absolute left-3 top-[42%] z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-dark-20/25 bg-surface/95 text-ink-deep shadow-[0_4px_14px_rgba(11,25,62,0.14)] transition-transform hover:scale-105 lg:left-6"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}
        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scroll-pl-5 pb-4 pl-5 pr-5 pt-2 [scrollbar-width:none] sm:gap-5 sm:scroll-pl-8 sm:pl-8 sm:pr-8 lg:scroll-pl-14 lg:pl-14 lg:pr-14 min-[1440px]:scroll-pl-[calc((100%-1440px)/2+56px)] min-[1440px]:pl-[calc((100%-1440px)/2+56px)] [&::-webkit-scrollbar]:hidden"
        >
          {BEST_SELLER_ITEMS.map((item) => {
            const isLiked = wishlist.has(item.id);
            const selectedMetal = activeMetal[item.id] ?? "yellow";
            const finish = METAL_SWATCHES.findIndex(swatch => swatch.key === selectedMetal);
            const sequence = productCatalog.get(item.id.replace(/^the-/, ""))?.item.finishes[finish]?.sequence;
            const gallery = item.metalImages[selectedMetal] ?? item.images;
            const photoIdx = activePhotoIndex[item.id] ?? 0;
            const currentImage = gallery[photoIdx] ?? gallery[0];

            const stepPhoto = (delta: number) => {
              setActivePhotoIndex((prev) => ({
                ...prev,
                [item.id]: ((prev[item.id] ?? 0) + delta + gallery.length) % gallery.length,
              }));
            };

            const [shortName, ...rest] = item.title.split(" — ");
            const subtitle = rest.join(" — ") || undefined;

            return (
              <article
                key={item.id}
                className="group flex w-[76vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] border border-[#EAE6DE] bg-surface shadow-[0_2px_12px_-6px_rgba(11,25,62,0.08)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_32px_-12px_rgba(11,25,62,0.18)] active:scale-[0.99] sm:w-[44vw] md:w-[43vw] lg:w-[22.2vw] lg:max-w-[330px]"
              >
                {/* Product Photo Stage */}
                <div className="relative aspect-square w-full overflow-hidden bg-ivory-surface">
                  <Link href={item.href} className="relative block h-full w-full">
                    <Image
                      src={currentImage}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 32vw, 23vw"
                      className="object-cover object-center"
                    />
                  </Link>

                  {/* Top-Right Wishlist Heart (clean bare icon matching Luxumoon) */}
                  <button
                    type="button"
                    onClick={() =>
                      wishlist.toggle({
                        id: item.id,
                        name: shortName,
                        subtitle,
                        price: item.priceInr,
                        original: item.originalInr,
                        image: currentImage,
                        href: item.href,
                      })
                    }
                    aria-label={
                      isLiked
                        ? `Remove ${item.title} from wishlist`
                        : `Add ${item.title} to wishlist`
                    }
                    aria-pressed={isLiked}
                    className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-deep transition-transform hover:scale-110"
                  >
                    <svg
                      className="h-[18px] w-[18px]"
                      viewBox="0 0 24 24"
                      fill={isLiked ? "#8C1C24" : "none"}
                      stroke={isLiked ? "#8C1C24" : "currentColor"}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                      />
                    </svg>
                  </button>

                  {sequence && (
                    <CardRotation name={shortName} sequence={sequence} active={spin === item.id}
                      onToggle={active => setSpin(active ? item.id : null)} />
                  )}

                  {/* Per-Card Left/Right Photo Arrows */}
                  {spin !== item.id && gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          stepPhoto(-1);
                        }}
                        aria-label={`Previous photo of ${item.title}`}
                        className="absolute left-2 top-1/2 z-10 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-dark-20/20 bg-surface/90 text-ink-deep shadow-sm transition hover:scale-105 hover:bg-surface lg:opacity-0 lg:group-hover:opacity-100"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          stepPhoto(1);
                        }}
                        aria-label={`Next photo of ${item.title}`}
                        className="absolute right-2 top-1/2 z-10 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-dark-20/20 bg-surface/90 text-ink-deep shadow-sm transition hover:scale-105 hover:bg-surface lg:opacity-0 lg:group-hover:opacity-100"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
                        </svg>
                      </button>
                    </>
                  )}

                  {/* Bottom-Center Interactive Image Angle Dots */}
                  {spin !== item.id && gallery.length > 1 && (
                    <div className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5">
                      {gallery.map((_, idx) => {
                        const isDotActive = idx === photoIdx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setActivePhotoIndex((prev) => ({
                                ...prev,
                                [item.id]: idx,
                              }))
                            }
                            aria-label={`View angle ${idx + 1} of ${item.title}`}
                            aria-pressed={isDotActive}
                            className={`cursor-pointer rounded-full transition-all ${
                              isDotActive
                                ? "h-1.5 w-1.5 bg-ink-deep"
                                : "h-1.5 w-1.5 bg-ink-deep/25 hover:bg-ink-deep/60"
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Bottom Card Info: Full-width Title on Top, Price Left + Swatches Right Below */}
                <div className="flex flex-col gap-1.5 px-3.5 pb-3.5 pt-3">
                  <Link
                    href={item.href}
                    className="block w-full truncate font-[family-name:var(--font-albert)] text-[13.5px] font-medium leading-[1.25] tracking-[0.02em] text-ink-deep transition-colors hover:text-burgundy"
                  >
                    {item.title}
                  </Link>

                  <div className="flex items-center justify-between gap-2">
                    <p className="font-[family-name:var(--font-cormorant)] text-[14px] font-bold leading-[20px] tracking-[0.4px] text-dark-70 lining-nums">
                      {item.price}
                    </p>

                    {/* Interactive Metal Finish Swatches */}
                    <div className="flex shrink-0 items-center gap-1.5">
                      {METAL_SWATCHES.map((swatch) => {
                        const isActive = selectedMetal === swatch.key;
                        return (
                          <button
                            key={swatch.key}
                            type="button"
                            onClick={() => {
                              if (spin === item.id) setSpin(null);
                              setActiveMetal((prev) => ({
                                ...prev,
                                [item.id]: swatch.key,
                              }));
                              setActivePhotoIndex((prev) => ({
                                ...prev,
                                [item.id]: 0,
                              }));
                            }}
                            aria-label={`${swatch.label} finish`}
                            aria-pressed={isActive}
                            className={`h-[19px] w-[19px] cursor-pointer rounded-full transition-transform hover:scale-110 ${
                              isActive
                                ? "border-[1.5px] border-ink-deep"
                                : "border border-dark-20/20"
                            }`}
                            style={{ background: swatch.gradient }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next best sellers"
          className="absolute right-3 top-[42%] z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-dark-20/25 bg-surface/95 text-ink-deep shadow-[0_4px_14px_rgba(11,25,62,0.14)] transition-transform hover:scale-105 lg:right-6"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
