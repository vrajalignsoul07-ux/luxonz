import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MEGA_MENUS } from "@/config/navigation.config";
import { ROUTES } from "@/constants/routes";

import { comparisons, lessons } from "@/content/education";
import GradeComparison from "@/components/blogs/GradeComparison";

const [diamonds, rings] = MEGA_MENUS.education.columns;
const sections = [
  { ...diamonds, links: [...diamonds.links, { label: "Symmetry", href: ROUTES.education + "/symmetry" }] },
  rings,
];
const cards = [
  {
    image: "/images/journal/education-center-diamonds-YJRYOZIQ_127f6a0d-c749-42a0-9c9d-be974d355588.webp",
    text: "Learn how cut, color, clarity and carat weight affect the look of a diamond. Compare shapes and see how the angles of each facet change the way a stone reflects light.",
  },
  {
    image: "/images/journal/education-center-engagement-rings-mobile-QYCJ2MO3.webp",
    text: "Explore engagement ring styles, from classic solitaires to vintage settings. Compare the ways a setting holds a diamond and choose a metal that suits your everyday wear.",
  },
];

interface EducationProps {
  params: Promise<{ category: string; topic?: string[] }>;
}

export function generateStaticParams() {
  return sections.flatMap((section) => {
    const category = section.links[0].href.split("/")[2];
    return [
      { category, topic: [] },
      ...section.links.map(({ href }) => ({ category, topic: href.split("/").slice(3) })),
    ];
  });
}

export default function EducationPage(props: EducationProps) {
  return (
    <Suspense fallback={null}>
      <EducationContent {...props} />
    </Suspense>
  );
}

async function EducationContent({ params }: EducationProps) {
  const { category, topic } = await params;
  const path = "/blogs/" + category;
  if (path !== ROUTES.education && path !== ROUTES.ringEducation) notFound();

  if (topic) {
    const section = sections.find((group) => group.headingHref?.startsWith(path + "/"));
    const article = section?.links.find((link) => link.href === path + "/" + topic.join("/"));
    const parts = lessons[topic[0]];
    if (!section || !article || !parts) notFound();

    return (
      <article className="bg-white font-[family-name:var(--font-afacad)] text-black">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 px-4 py-1 text-xs text-[#555] sm:px-10">
          <Link href={ROUTES.home}>Homepage</Link> &rsaquo;
          <Link href={ROUTES.education}>Education Center</Link> &rsaquo;
          <Link href={section.links[0].href}>{section.heading}</Link> &rsaquo;
          <span aria-current="page">{article.label}</span>
        </nav>
        <header className="relative flex h-[180px] flex-col justify-center px-5 sm:h-[260px] sm:pl-[60px]">
          <Image src={`/images/journal/guide-hero-${sections.indexOf(section)}.webp`} alt="" fill unoptimized className="object-cover" />
          <p className="relative mb-[5px] font-[Arial] text-xs leading-[1.2] sm:text-base">WHAT DO YOU KNOW ABOUT</p>
          <h1 className="relative mb-2.5 font-serif text-3xl leading-[1.1] uppercase sm:text-[48px]">{section.heading}</h1>
        </header>
        <nav aria-label="Education categories" className="flex justify-center border-b border-black/10">
          {sections.map((group, index) => (
            <Link key={group.heading} href={group.links[0].href} aria-current={group === section ? "true" : undefined}
              className="flex items-center gap-2 border-b-2 border-transparent px-3 py-2.5 text-sm font-medium uppercase opacity-60 hover:opacity-100 aria-current:border-black aria-current:opacity-100 sm:px-10 sm:text-xl sm:leading-9">
              <Image src={`/images/journal/guide-tab-${index}.webp`} width={24} height={24} alt="" unoptimized />
              {group.heading}
            </Link>
          ))}
        </nav>
        <nav aria-label={section.heading} className="flex flex-wrap justify-center gap-x-[30px] gap-y-2 px-4 pt-5 text-sm leading-[25px] font-medium uppercase">
          {section.links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={article === link ? "page" : undefined}
              className="text-[#666] hover:text-black aria-[current=page]:font-semibold aria-[current=page]:text-black">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mx-auto max-w-[800px] space-y-14 px-5 pt-12 pb-20">
          {parts.map(({ title, text, comparison, image }, index) => (
            <section key={title}>
              <h2 className="mb-5 border-b-2 border-black pb-2.5 font-serif text-[22px] leading-none font-medium uppercase sm:text-[26px]">
                {index === 0 ? "Everything you need to know about " : ""}{title}
              </h2>
              {image !== null && (
                <Image src={`/images/journal/guide-${image ?? topic[0] + "-" + index}.webp`} alt={title}
                  width={760} height={760} unoptimized className="mb-6 h-auto w-full rounded-lg" />
              )}
              <p className="text-lg leading-7">{text}</p>
              {comparison && <GradeComparison label={title} options={comparisons[comparison]} />}
            </section>
          ))}
        </div>
      </article>
    );
  }

  return (
    <>
      <section className="relative items-center bg-[#f6f6f6] md:flex md:aspect-[16/5] md:min-h-0">
        <Image src="/images/journal/education-center-banner-desktop-5QRP4MYN.webp" alt="" fill unoptimized className="hidden object-cover md:block" />
        <Image src="/images/journal/education-center-banner-mobile-YPWWQK2J.webp" alt="" fill unoptimized className="object-cover md:hidden" />
        <div className="relative mx-auto w-full max-w-[600px] p-5 pt-[calc(60%+20px)] text-[#333] md:py-0 md:translate-x-[5px] md:px-0">
          <span className="block font-[Arial] leading-4 md:leading-[1.2]">Welcome to our</span>
          <h1 className="my-2.5 font-serif text-[28px] leading-[1.3] text-black md:text-[40px]">EDUCATION CENTER</h1>
          <p className="max-w-[500px] font-[family-name:var(--font-afacad)] text-base leading-4 md:leading-[27px]">Shop smarter. Learn about Diamonds, Moissanite, and Engagement rings to get more out of your budget</p>
        </div>
      </section>
      <section className="grid justify-center gap-[30px] bg-[#fafafa] px-5 py-20 md:grid-cols-[repeat(2,minmax(0,360px))]">
        {sections.map((section, index) => (
          <article key={section.heading} className="max-w-[360px] overflow-hidden rounded-xl bg-white shadow-sm">
            <Image src={cards[index].image} width={360} height={200} alt="" className="aspect-[9/5] w-full object-cover" />
            <div className="p-[15px]">
              <h2 className="font-semibold uppercase leading-[1.3] text-[#1a1a1a]">{section.heading}</h2>
              <p className="mt-[5px] text-xs leading-[1.6] text-[#555]">{cards[index].text}</p>
              <div className="my-3 flex flex-wrap gap-x-6 font-[family-name:var(--font-afacad)] text-xs font-medium uppercase leading-7 text-[#757575]">
                {section.links.map((link) => <Link key={link.href} href={link.href} className="hover:underline">{link.label}</Link>)}
              </div>
              <Link href={section.links[0].href} className="underline underline-offset-4">Learn More</Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
