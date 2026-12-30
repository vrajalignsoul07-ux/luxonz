import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { JOURNAL_ARTICLES } from "@/content/journal";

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

        {/* Mobile Horizontal Peek Carousel → Tablet/Desktop 2-Column Grid */}
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-[780px] sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-dark-20/30 bg-surface shadow-[0_8px_24px_-18px_rgba(11,25,62,0.16)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-20px_rgba(11,25,62,0.22)] sm:w-auto sm:max-w-none sm:shrink"
            >
              <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-ivory-surface">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 640px) 84vw, 380px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-surface/95 px-3 py-1 font-[family-name:var(--font-afacad)] text-[11px] font-semibold uppercase leading-[19.8px] tracking-[0.1em] text-dark shadow-xs">
                  {article.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-[family-name:var(--font-afacad)] text-[11.5px] font-semibold uppercase leading-[20.7px] tracking-[0.14em] text-gold">
                  {article.shortDate} • {article.readTime}
                </p>
                <h3 className="mt-2 font-serif text-[20px] font-normal leading-[1.3] tracking-[0.6px] text-dark transition-colors group-hover:text-burgundy sm:text-[22px]">
                  {article.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 font-[family-name:var(--font-afacad)] text-[14.5px] font-normal leading-[1.6] tracking-normal text-dark-70">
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
            </Link>
          ))}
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
