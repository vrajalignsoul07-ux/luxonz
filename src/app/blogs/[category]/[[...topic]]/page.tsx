import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MEGA_MENUS } from "@/config/navigation.config";
import { ROUTES, productPath } from "@/constants/routes";

import { comparisons, cutGrades, lessons } from "@/content/education";
import GradeComparison, { CaratChart } from "@/components/blogs/GradeComparison";

const sections = MEGA_MENUS.education.columns;
const cards = [
  {
    image: "/images/journal/lux-menu-diamonds.png",
    text: "Learn how cut, color, clarity and carat weight affect the look of a diamond. Compare shapes and see how the angles of each facet change the way a stone reflects light.",
  },
  {
    image: "/images/journal/lux-menu-engagement-aurentha.png",
    text: "Compare styles, settings and metals to find an engagement ring that feels comfortable, suits your taste and fits your budget.",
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

  if (topic?.length) {
    const section = sections.find((group) => group.headingHref?.startsWith(path + "/"));
    const article = section?.links.find((link) => link.href === path + "/" + topic.join("/"));
    const parts = lessons[topic[0]];
    const fourCs = topic[0] === "4cs";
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
          {parts.map(({ title, text, comparison, image, sections: chapters }, index) => (
            <section key={title} className={fourCs ? "font-sans" : undefined}>
              <h2 className="mb-3 font-serif text-[18px] leading-[1.25] font-bold uppercase sm:text-[20px]">
                {comparison === "clarity"
                  ? "What does clarity measure?"
                  : comparison === "carat"
                    ? "How heavy is one carat?"
                    : <>{index === 0 ? "Everything you need to know about " : ""}{title}</>}
              </h2>
              {image !== null && comparison !== "clarity" && comparison !== "carat" && comparison !== "color" && (
                <Image src={`/images/journal/guide-${image ?? topic[0] + "-" + index}.webp`} alt={title}
                  width={760} height={760} unoptimized className="mb-6 h-auto w-full rounded-lg" />
              )}
              <p className={fourCs ? "mb-[15px] text-xs leading-[27px] text-[#222]" : "mb-[15px] text-[13px] leading-[27px]"}>
                {comparison === "clarity"
                  ? "Almost every diamond carries small marks from the way it formed. Marks inside the stone are called inclusions, and marks on the surface are called blemishes. The clarity grade describes how many there are and how easy they are to see."
                  : comparison === "carat"
                    ? "One carat equals 0.2 grams. Jewellers use the same unit for diamonds and other gemstones."
                    : text}
              </p>
              {comparison && (["clarity", "carat", "color"].includes(comparison) || (comparison === "cut" && fourCs)) && <GradeComparison kind={comparison} label={title} options={comparisons[comparison]} />}
              {comparison === "clarity" && (
                <p className="mt-7 text-xs leading-[27px] text-[#222]">
                  A lower grade means the marks are larger, darker or easier to spot. Where they sit matters too: a small mark near the edge can hide under a claw, while the same mark in the center is easier to notice and can have more effect on the price.
                </p>
              )}
              {chapters.map(({ heading, body }) => (
                <div key={heading}>
                  <h3 className="mt-[30px] mb-2.5 font-serif text-lg leading-[1.3] font-semibold uppercase">
                    {comparison === "carat" && heading === "Weight and visible size" ? "Why one carat of ruby looks smaller" : heading}
                  </h3>
                  <p className={fourCs ? "mb-[15px] text-xs leading-[27px] text-[#222]" : "mb-[15px] text-sm leading-[27px]"}>
                    {comparison === "carat" && heading === "Weight and visible size"
                      ? "A carat measures weight, not face-up size. Ruby is denser than diamond, so a one-carat ruby is physically smaller than a one-carat diamond. The same weight can look different across gemstones and cuts."
                      : body}
                  </p>
                </div>
              ))}
              {comparison === "carat" && <CaratChart />}
              {image !== null && comparison === "color" && (
                <Image src={`/images/journal/guide-${image ?? topic[0] + "-" + index}.webp`} alt={title}
                  width={760} height={760} unoptimized className="mb-6 h-auto w-full rounded-lg" />
              )}
              {comparison === "cut" && fourCs && <CutDetails />}
              {((comparison === "cut" && !fourCs) || comparison === "symmetry") && <GradeComparison kind={comparison} label={title} options={comparisons[comparison]} />}
            </section>
          ))}
        </div>
      </article>
    );
  }

  return (
    <>
      <section className="relative flex aspect-square items-end bg-[#141b2d] p-5 text-white min-[750px]:aspect-[16/5] min-[750px]:items-center min-[750px]:pl-[60px]">
        <picture className="absolute inset-0">
          <source media="(max-width: 749px)" srcSet="/images/journal/lux-education-banner-mobile.jpg" />
          <Image src="/images/journal/lux-education-banner.jpg" alt="" fill unoptimized loading="eager" className="object-cover" />
        </picture>
        <div className="relative max-w-[480px] min-[750px]:w-2/5">
          <span className="block leading-[1.2]">Welcome to our</span>
          <h1 className="my-2.5 text-[28px] leading-[1.15] font-bold tracking-[1px] min-[750px]:text-[clamp(28px,3vw,40px)]">EDUCATION CENTER</h1>
          <p className="font-[family-name:var(--font-afacad)] text-base leading-[1.6]">Explore diamonds, ring styles, settings and metals with practical guides to choosing your ring.</p>
        </div>
      </section>
      <section aria-label="Education guides" className="bg-[#fafafa] px-5 pt-20 pb-[60px]">
        <div className="mx-auto grid max-w-[750px] gap-5 min-[700px]:grid-cols-2 min-[769px]:gap-[30px]">
          {sections.map((section, index) => (
            <article key={section.heading} className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_#0000000a] transition-[translate,box-shadow] duration-400 ease-[cubic-bezier(.165,.84,.44,1)] hover:shadow-[0_20px_40px_#00000014] motion-safe:hover:-translate-y-2">
              <div className="relative h-[180px] overflow-hidden bg-[#f0f0f0] min-[769px]:h-[200px]">
                <Image src={cards[index].image} fill unoptimized alt="" className="object-cover transition-transform duration-600 ease-in-out motion-safe:group-hover:scale-[1.08]" />
              </div>
              <div className="flex flex-1 flex-col p-2.5 min-[769px]:p-[15px]">
                <h2 className="mb-[5px] text-base leading-[1.3] font-semibold tracking-[0.5px] text-[#1a1a1a] uppercase">{section.heading}</h2>
                <p className="mb-[5px] flex-1 text-xs leading-[1.6] text-[#555]">{cards[index].text}</p>
                <div className="mb-2.5 flex flex-wrap border-t border-[#f0f0f0] pt-2 font-[family-name:var(--font-afacad)] text-xs leading-7 font-medium tracking-[0.5px] text-[#757575] uppercase">
                  {section.links.filter(link => !link.href.endsWith("/symmetry")).map(link => (
                    <span key={link.href} className="whitespace-nowrap not-last:after:mx-2 not-last:after:text-[#e0e0e0] not-last:after:content-['|']">
                      <Link href={link.href} className="relative z-10 transition-colors hover:text-black hover:underline">{link.label}</Link>
                    </span>
                  ))}
                </div>
                <Link href={section.links[0].href} aria-label={"Learn more about " + section.heading}
                  className="flex items-center gap-2 text-[13px] leading-[1.8] font-bold text-black after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset">
                  Learn More
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-2">
                    <path d="M4 12h16m-7-7 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function CutDetails() {
  return (
    <>
      <figure className="my-[25px] overflow-hidden rounded-lg border border-[#eee]">
        <Image src="/images/products/fine-jewelry/galissea/yellow.jpg" alt="Oval solitaire diamond on a yellow gold band"
          width={700} height={700} className="h-auto w-full" unoptimized />
        <figcaption className="px-2 py-1.5 text-center text-sm leading-[27px] tracking-wide text-[#0a173e]">
          <Link href={productPath("galissea")} className="underline underline-offset-4">The Galissea</Link>, oval cut diamond cathedral solitaire engagement ring
        </figcaption>
      </figure>
      <h3 className="mt-[30px] mb-2.5 font-serif text-lg leading-[1.3] font-semibold uppercase">What each cut grade looks like</h3>
      <div className="my-5 overflow-hidden rounded-lg border border-[#e0e0e0]">
        <table className="w-full text-left [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif] text-[13px] leading-[1.6] tracking-[0.5px] text-[#222] [&_td]:px-2.5 [&_td]:py-3 [&_th]:px-2.5 [&_th]:py-3">
          <thead className="bg-[#f5f5f5] text-xs leading-[1.6] uppercase">
            <tr><th scope="col" className="w-1/4">Grade</th><th scope="col">Description</th></tr>
          </thead>
          <tbody>
            {cutGrades.map(([grade, description]) => (
              <tr key={grade} className="border-t border-[#e0e0e0] align-top">
                <th scope="row">{grade}</th>
                <td>{description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="mt-10 rounded-lg border-l-4 border-black bg-[#f2f2f2] p-6">
        <h3 className="mb-2.5 font-serif text-lg leading-[1.3] font-semibold uppercase">Our advice</h3>
        <p className="text-[12px] leading-[27px] text-[#222]">
          Compare cut before increasing carat weight. Tilt the diamonds side by side in daylight and softer indoor light to see which one stays bright across its face.
        </p>
      </aside>
    </>
  );
}
