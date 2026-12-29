"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CLIENT_REVIEWS } from "@/content/home/clientReviews";

const AUTOPLAY_MS = 4000;
const STEP_CARDS = 1;

function FiveStars({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <div className="flex items-center gap-0.5 text-[#BF8B26]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          className={className}
          viewBox="1 1 18 18"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 0 0-.364 1.118l1.287 3.957c.3.922-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 0 0-1.175 0l-3.367 2.446c-.784.57-1.838-.196-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewQuote({ quote }: { quote: string }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const node = text.current;
    if (!node) return;
    const observer = new ResizeObserver(() => {
      setOverflows(node.scrollHeight > 3 * parseFloat(getComputedStyle(node).lineHeight));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mb-5 mt-4 min-h-[96px] flex-1 text-[15px] leading-[24px] text-[#343948]">
      <p ref={text} className={expanded ? "" : "line-clamp-3"}>{quote}</p>
      {overflows && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mt-1 block cursor-pointer text-[14px] font-bold leading-[20px] text-[#0a173e] underline underline-offset-[3px]"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

export default function ClientReviewsSection() {
  const total = CLIENT_REVIEWS.length;
  const track = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(6);
  const previous = useRef(0);

  useEffect(() => {
    const sync = () => setCardsPerView(Math.max(1, Math.min(6, Math.floor((window.innerWidth - 104) / 270))));
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const step = Math.min(cardsPerView, STEP_CARDS);
  const slideNext = useCallback(() => setOffset(value => value + step), [step]);
  const slidePrev = () => setOffset(value => value - step);

  // Render spare cards on both ends. Animate from the old position to avoid a loop reset.
  useLayoutEffect(() => {
    const delta = offset - previous.current;
    previous.current = offset;
    const node = track.current;
    if (!delta || !node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const width = node.firstElementChild!.getBoundingClientRect().width;
    const current = new DOMMatrix(getComputedStyle(node).transform).m41;
    node.getAnimations().forEach(animation => animation.cancel());
    node.animate(
      [
        { transform: `translate3d(${current + delta * width}px, 0, 0)` },
        { transform: "translate3d(0, 0, 0)" },
      ],
      { duration: 1500, easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" }
    );
  }, [offset]);

  // Autoplay sliding 2 cards smoothly every 4 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      if (!track.current?.closest("section")?.matches(":focus-within") &&
          !track.current?.querySelector('[aria-expanded="true"]')) slideNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slideNext]);

  const cardWidthPct = 100 / cardsPerView;

  return (
    <section
      aria-labelledby="client-reviews-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-x-clip bg-cream py-14"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2.5 font-sans text-[12px] font-semibold uppercase leading-[21.6px] tracking-[0.24em] text-dark">
          <svg className="h-2 w-2 text-dark" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
          </svg>
          <span>REAL CLIENTS, REAL STORIES</span>
          <svg className="h-2 w-2 text-dark" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
          </svg>
        </div>

        <h2
          id="client-reviews-heading"
          className="mt-3 text-[clamp(26px,2.6vw,38px)] leading-[1.15] tracking-[0.005em] text-dark"
        >
          <span className="font-sans font-bold uppercase">
            LOVED BY
          </span>{" "}
          <span className="font-[family-name:var(--font-bodoni)] font-normal italic">
            Our Clients
          </span>
        </h2>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-dark-70 sm:text-[13px]">
          <span className="font-semibold text-dark">5.0</span>
          <FiveStars className="h-3.5 w-3.5" />
          <span>272 verified reviews on Etsy</span>
        </div>
      </div>

      {/* Continuous Full-Width Sliding Track (exact Luxumoon 2-card smooth slide) */}
      <div className="relative mt-8 w-full">
        <button
          type="button"
          onClick={slidePrev}
          aria-label="Previous client reviews"
          className="absolute bottom-12 right-[51px] sm:bottom-auto sm:left-[6px] sm:right-auto sm:top-[calc(50%-15px)] z-[1] grid size-[34px] sm:-translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#0a173e] text-white shadow-[0_8px_20px_rgb(10_23_62/22%)] transition-transform duration-200 hover:scale-[1.06] active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:h-11 sm:w-11"
        >
          <svg className="size-[18px] sm:size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div
          className="touch-pan-y touch-pinch-zoom overflow-hidden pb-[26px] pt-[6px] sm:mx-[52px]"
          onTouchStart={event => { swipeStart.current = event.touches[0].clientX; }}
          onTouchEnd={event => {
            if (swipeStart.current === null) return;
            const dx = event.changedTouches[0].clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(dx) > 45) (dx < 0 ? slideNext : slidePrev)();
          }}
        >
          <div ref={track} className="flex will-change-transform [backface-visibility:hidden]" style={{ marginLeft: `-${STEP_CARDS * cardWidthPct}%`, width: "100%" }}>
            {Array.from({ length: cardsPerView + STEP_CARDS * 2 }, (_, idx) => {
              const position = offset + idx - STEP_CARDS;
              const review = CLIENT_REVIEWS[((position % total) + total) % total];
              return (
                <div
                  key={position}
                  inert={idx < STEP_CARDS || idx >= cardsPerView + STEP_CARDS}
                  style={{ width: `${cardWidthPct}%` }}
                  className="shrink-0 px-[5px] sm:px-2.5"
                >
                  <article className="flex h-full flex-col rounded-[14px] border border-[#e7e3d8] bg-white px-6 pb-[18px] pt-6 text-[#0a173e] shadow-[0_10px_18px_-8px_rgb(10_23_62/12%)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_24px_-9px_rgb(10_23_62/22%)] focus-within:-translate-y-1 focus-within:shadow-[0_14px_24px_-9px_rgb(10_23_62/22%)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0 sm:px-[26px] sm:pt-[26px]">
                    <FiveStars className="h-[18px] w-[18px]" />

                    <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-ivory-surface">
                      <Image
                        src={review.image}
                        alt={review.imageAlt}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 32vw, 16vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <ReviewQuote
                      key={idx < STEP_CARDS || idx >= cardsPerView + STEP_CARDS ? "hidden" : "visible"}
                      quote={review.quote}
                    />

                    <div className="-mx-2 flex items-center gap-3 border-t border-[#e7e3d8] pt-[14px] pr-20 sm:pr-0">
                      {review.avatarInitial ? (
                        <span
                          aria-hidden="true"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-surface ${review.avatarBg ?? "bg-dark"}`}
                        >
                          {review.avatarInitial}
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F2] text-[#C7C9C6]"
                        >
                          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
                          </svg>
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="truncate text-[14px] font-semibold text-navy-deep">
                            {review.author}
                          </span>
                          <span
                            aria-label="Verified buyer"
                            className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-gold text-[8px] font-bold text-surface"
                          >
                            ✓
                          </span>
                        </div>
                        <p className="text-[12px] text-navy-60">{review.date}</p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={slideNext}
          aria-label="Next client reviews"
          className="absolute bottom-12 right-[9px] sm:bottom-auto sm:right-[6px] sm:top-[calc(50%-15px)] z-[1] grid size-[34px] sm:-translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#0a173e] text-white shadow-[0_8px_20px_rgb(10_23_62/22%)] transition-transform duration-200 hover:scale-[1.06] active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:h-11 sm:w-11"
        >
          <svg className="size-[18px] sm:size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
