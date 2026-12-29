"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const JOURNAL_ARTICLES = [
  {
    id: "engagement-guide",
    badge: "DIAMOND GUIDE",
    meta: "APR 23, 2026 • 6 MIN READ",
    title: "How to Choose the Perfect Engagement Ring: The Complete Guide 2026",
    excerpt:
      "Choosing an engagement ring is one of the most important decisions you will make. This complete guide covers everything...",
    image: "/images/journal/engagement-guide.webp",
    imageAlt: "Hand wearing oval diamond solitaire engagement ring and eternity band",
    href: ROUTES.blog,
    external: false,
  },
  {
    id: "lab-vs-natural",
    badge: "DIAMOND EDUCATION",
    meta: "APR 20, 2026 • 6 MIN READ",
    title: "Lab Grown Diamonds vs Natural Diamonds: The Complete Guide 2026",
    excerpt:
      "Discover the real difference between lab grown and natural diamonds. Compare price, quality, ethics and certification to...",
    image: "/images/journal/lab-vs-natural.webp",
    imageAlt: "18k yellow gold oval lab-grown diamond solitaire ring",
    href: "https://www.luxumoon.com/blogs/luxumoon-journal/lab-grown-vs-natural-diamonds-complete-guide-2026",
    external: true,
  },
] as const;

export default function JournalSection() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const total = JOURNAL_ARTICLES.length;

  function goToPage(next: number) {
    const slider = track.current;
    if (!slider) return;
    const card = slider.children[next - 1];
    slider.scrollTo({ left: card.getBoundingClientRect().left - slider.children[0].getBoundingClientRect().left });
  }

  return (
    <section
      aria-labelledby="journal-heading"
      className="w-full bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <p className="font-sans text-[12px] font-semibold uppercase leading-[21.6px] tracking-[0.22em] text-gold">
            GUIDES AND STORIES
          </p>
          <h2
            id="journal-heading"
            className="mt-2.5 font-serif text-[22px] font-normal uppercase leading-[1.3] tracking-[0.02em] text-dark sm:text-[24px]"
          >
            LUXONZ JOURNAL
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-3.5 block h-px w-10 bg-gold/60"
          />
          <p className="mx-auto mt-4 max-w-md font-[family-name:var(--font-afacad)] text-[15px] font-normal leading-[1.6] tracking-normal text-dark-70">
            Honest advice on choosing, styling and caring for lab-grown diamond
            jewelry.
          </p>
        </div>

        {/* Mobile Horizontal Peek Carousel → Tablet/Desktop 2-Column Grid */}
        <div
          ref={track}
          onScroll={({ currentTarget }) => {
            const { scrollLeft, scrollWidth, clientWidth } = currentTarget;
            const range = scrollWidth - clientWidth;
            if (range > 0) {
              const progress = Math.max(0, Math.min(1, scrollLeft / range));
              setPage(1 + Math.round(progress * (total - 1)));
            }
          }}
          className="-mx-5 mt-10 flex scroll-px-5 motion-safe:scroll-smooth snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-[780px] sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {JOURNAL_ARTICLES.map((article) => {
            const cardBody = (
              <>
                <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-ivory-surface">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 380px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-surface/95 px-3 py-1 font-[family-name:var(--font-afacad)] text-[11px] font-semibold uppercase leading-[19.8px] tracking-[0.1em] text-dark shadow-xs">
                    {article.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-[family-name:var(--font-afacad)] text-[11.5px] font-semibold uppercase leading-[20.7px] tracking-[0.14em] text-gold">
                    {article.meta}
                  </p>
                  <h3 className="mt-2 font-serif text-[20px] font-normal leading-[1.3] tracking-[0.6px] text-dark transition-colors group-hover:text-burgundy sm:text-[22px]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 flex-1 font-[family-name:var(--font-afacad)] text-[14.5px] font-normal leading-[1.6] tracking-normal text-dark-70">
                    {article.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-[family-name:var(--font-afacad)] text-[13px] font-semibold uppercase leading-[23.4px] tracking-[0.1em] text-dark transition-colors group-hover:text-burgundy">
                    <span>READ THE GUIDE</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </>
            );

            const className =
              "group flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-dark-20/30 bg-surface shadow-[0_8px_24px_-18px_rgba(11,25,62,0.16)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-20px_rgba(11,25,62,0.22)] sm:w-auto sm:max-w-none sm:shrink";

            return article.external ? (
              <a
                key={article.id}
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {cardBody}
              </a>
            ) : (
              <Link key={article.id} href={article.href} className={className}>
                {cardBody}
              </Link>
            );
          })}
        </div>

        <div className="mt-1 flex items-center justify-center text-[#333] sm:hidden">
          <button
            type="button"
            aria-label="Previous journal article"
            disabled={page === 1}
            onClick={() => goToPage(page - 1)}
            className="grid size-11 place-items-center disabled:opacity-30"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M8 2 4 6l4 4" />
            </svg>
          </button>
          <span aria-live="polite" className="w-10 text-center font-[family-name:var(--font-afacad)] text-xs tabular-nums">
            {page}/{total}
          </span>
          <button
            type="button"
            aria-label="Next journal article"
            disabled={page === total}
            onClick={() => goToPage(page + 1)}
            className="grid size-11 place-items-center disabled:opacity-30"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m4 2 4 4-4 4" />
            </svg>
          </button>
        </div>

        {/* Bottom Navy Pill Button */}
        <div className="mt-8 text-center sm:mt-10">
          <Link
            href={ROUTES.blog}
            className="inline-flex w-full items-center justify-center rounded-full bg-dark px-8 py-3.5 font-[family-name:var(--font-afacad)] text-[13px] font-semibold uppercase leading-[23.4px] tracking-[0.12em] text-surface shadow-[0_10px_24px_-10px_rgba(11,25,62,0.4)] transition-colors hover:bg-navy-royal sm:w-auto"
          >
            READ THE JOURNAL
          </Link>
        </div>
      </div>
    </section>
  );
}
