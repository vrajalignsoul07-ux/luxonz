import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JOURNAL_ARTICLES } from "@/content/journal";

export const metadata: Metadata = {
  title: "Luxonz Journal | Guides & Stories",
  description:
    "Honest advice on choosing, styling and caring for lab-grown diamond jewelry.",
};

export default function JournalIndexPage() {
  return (
    <main className="min-h-[65vh] w-full bg-white px-5 pb-20 pt-12 text-[#0A173E] sm:px-8 lg:px-14 lg:pt-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-10 text-center lg:mb-14">
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#8A6A35]">
            GUIDES AND STORIES
          </p>
          <h1 className="mt-2 font-serif text-[36px] font-normal italic leading-[1.15] text-[#0A173E] sm:text-[48px]">
            Luxonz Journal
          </h1>
          <p className="mx-auto mt-3 max-w-md font-[family-name:var(--font-afacad)] text-[15.5px] leading-relaxed text-[#4A5168]">
            Honest advice on choosing, styling and caring for lab-grown diamond jewelry.
          </p>
        </div>

        {/* 1-Column Stacked Image-Overlay Cards matching Luxumoon Journal */}
        <div className="space-y-8">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group relative block h-[320px] w-full overflow-hidden rounded-[16px] bg-[#0A173E] sm:h-[400px] lg:h-[460px]"
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 1160px) 100vw, 1160px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10"
              />

              <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 items-end gap-4 p-6 text-white sm:grid-cols-[170px_1fr_auto] sm:gap-6 sm:p-8 lg:p-10">
                <div>
                  <p className="font-[family-name:var(--font-afacad)] text-[12px] font-semibold uppercase tracking-[0.14em] text-white/85">
                    {article.date}
                  </p>
                  <span className="mt-1 inline-block font-[family-name:var(--font-afacad)] text-[14px] font-semibold text-[#E6D3A8] underline underline-offset-4">
                    Read More
                  </span>
                </div>

                <div className="min-w-0">
                  <h2 className="line-clamp-1 font-serif text-[20px] font-normal uppercase leading-snug tracking-[0.02em] text-white sm:text-[24px] lg:text-[26px]">
                    {article.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 font-[family-name:var(--font-afacad)] text-[14.5px] leading-relaxed text-white/85">
                    {article.excerpt}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden text-2xl text-white transition-transform duration-200 group-hover:translate-x-1.5 sm:inline-block"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
