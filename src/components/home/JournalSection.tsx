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

        {/* 2-Column Editorial Card Grid */}
        <div className="mx-auto mt-10 grid max-w-[780px] grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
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
              "group flex flex-col overflow-hidden rounded-2xl border border-dark-20/30 bg-surface shadow-[0_8px_24px_-18px_rgba(11,25,62,0.16)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-20px_rgba(11,25,62,0.22)]";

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

        {/* Bottom Navy Pill Button */}
        <div className="mt-10 text-center">
          <Link
            href={ROUTES.blog}
            className="inline-flex items-center justify-center rounded-full bg-dark px-8 py-3.5 font-[family-name:var(--font-afacad)] text-[13px] font-semibold uppercase leading-[23.4px] tracking-[0.12em] text-surface shadow-[0_10px_24px_-10px_rgba(11,25,62,0.4)] transition-colors hover:bg-navy-royal"
          >
            READ THE JOURNAL
          </Link>
        </div>
      </div>
    </section>
  );
}
