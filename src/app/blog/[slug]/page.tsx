import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOURNAL_ARTICLES, JOURNAL_BY_SLUG } from "@/content/journal";
import { ROUTES } from "@/constants/routes";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_BY_SLUG.get(slug);
  if (!article) return { title: "Luxonz Journal" };
  return {
    title: `${article.title} | Luxonz Journal`,
    description: article.excerpt,
  };
}

async function ArticleContent({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = JOURNAL_BY_SLUG.get(slug);
  if (!article) notFound();

  return (
    <article className="w-full bg-white px-5 pb-20 pt-10 text-[#0A173E] sm:px-8 lg:px-14 lg:pt-14">
      <div className="mx-auto max-w-[820px]">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 font-[family-name:var(--font-afacad)] text-[14px] font-medium text-[#4A5168] transition-colors hover:text-[#0A173E]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to blog</span>
        </Link>

        <header className="mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#FBF8F1] px-3 py-1 font-[family-name:var(--font-afacad)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A6A35]">
              {article.badge}
            </span>
            <span className="font-[family-name:var(--font-afacad)] text-[12px] font-medium uppercase tracking-[0.12em] text-[#6E7485]">
              {article.date} • {article.readTime}
            </span>
          </div>

          <h1 className="font-serif text-[32px] font-normal leading-[1.2] text-[#0A173E] sm:text-[42px]">
            {article.title}
          </h1>
        </header>

        {/* Hero Image */}
        <div className="relative mb-10 aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#F5F4F0]">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 820px) 100vw, 820px"
            className="object-cover object-center"
          />
        </div>

        {/* Intro */}
        <div className="space-y-4 font-[family-name:var(--font-afacad)] text-[17px] leading-[1.7] text-[#374151]">
          {article.intro.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Sections */}
        <div className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 font-serif text-[25px] font-normal leading-[1.3] text-[#0A173E] sm:text-[28px]">
                {section.heading}
              </h2>
              <div className="space-y-3.5 font-[family-name:var(--font-afacad)] text-[16.5px] leading-[1.7] text-[#374151]">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2.5 pl-6 font-[family-name:var(--font-afacad)] text-[16px] leading-[1.65] text-[#374151]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>
                      {bullet.label && (
                        <strong className="font-semibold text-[#0A173E]">
                          {bullet.label}:{" "}
                        </strong>
                      )}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Shop CTA */}
        <div className="mt-12 rounded-[12px] border border-[#E7E3D8] bg-[#FBF8F1] p-7 text-center sm:p-9">
          <h2 className="font-serif text-[26px] font-normal text-[#0A173E]">
            Ready to find your ring?
          </h2>
          <p className="mx-auto mt-2 max-w-md font-[family-name:var(--font-afacad)] text-[15.5px] text-[#4A5168]">
            Explore IGI-certified lab-grown diamond rings with free insured shipping, 30-day returns, and a lifetime warranty.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.category("engagement-rings")}
              className="rounded-full bg-[#0A173E] px-7 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#13224F]"
            >
              Shop Engagement Rings
            </Link>
            <Link
              href={ROUTES.contact}
              className="rounded-full border border-[#0A173E] bg-white px-7 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] transition hover:bg-[#F3EFE6]"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>

        {/* FAQs */}
        <section className="mt-14">
          <h2 className="mb-5 font-serif text-[28px] font-normal text-[#0A173E]">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#E7E3D8] border-y border-[#E7E3D8]">
            {article.faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-[15.5px] font-semibold text-[#0A173E]">
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-xl font-light text-[#8A6A35] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 font-[family-name:var(--font-afacad)] text-[15.5px] leading-relaxed text-[#4A5168]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-12 border-t border-[#E7E3D8] pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] underline underline-offset-4 hover:text-[#8A6A35]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to blog</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function JournalArticlePage(props: ArticlePageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <ArticleContent {...props} />
    </Suspense>
  );
}
