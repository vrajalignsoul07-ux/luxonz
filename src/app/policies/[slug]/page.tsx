import { Fragment, Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICIES, POLICY_BY_SLUG } from "@/content/policies";

interface PolicyPageProps {
  params: Promise<{ slug: string }>;
}

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderRichText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = LINK_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<Fragment key={lastIndex}>{text.slice(lastIndex, match.index)}</Fragment>);
    }
    const [, label, href] = match;
    if (href.startsWith("mailto:") || href.startsWith("http")) {
      parts.push(
        <a
          key={match.index}
          href={href}
          className="text-[#060606] underline underline-offset-[3px] hover:opacity-75"
        >
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link
          key={match.index}
          href={href}
          className="text-[#060606] underline underline-offset-[3px] hover:opacity-75"
        >
          {label}
        </Link>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(<Fragment key={lastIndex}>{text.slice(lastIndex)}</Fragment>);
  }
  LINK_RE.lastIndex = 0;
  return parts;
}

export function generateStaticParams() {
  return POLICIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICY_BY_SLUG.get(slug);
  if (!policy) return { title: "Policy | Luxonz" };
  return {
    title: `${policy.title} | Luxonz`,
    description: policy.intro[0],
  };
}

async function PolicyContent({ params }: PolicyPageProps) {
  const { slug } = await params;
  const policy = POLICY_BY_SLUG.get(slug);
  if (!policy) notFound();

  const isPageVariant = policy.variant === "page";
  const mid = Math.ceil(policy.toc.length / 2);
  const tocLeft = policy.toc.slice(0, mid);
  const tocRight = policy.toc.slice(mid);

  return (
    <div className="w-full bg-white py-12 text-[#656565] sm:py-16">
      <div
        className={`mx-auto px-5 font-[Montserrat,Helvetica,Arial,sans-serif] text-[16px] font-normal leading-[1.6] ${
          isPageVariant ? "max-w-[766px]" : "max-w-[726px]"
        }`}
      >
        {isPageVariant ? (
          <h1 className="mb-10 font-serif text-[36px] font-normal capitalize leading-[1.3] tracking-[0.6px] text-[#121212] sm:text-[52px]">
            {policy.title}
          </h1>
        ) : (
          <h2 className="mb-2 font-serif text-[28px] font-normal uppercase leading-[1.4] tracking-[0.03em] text-black">
            {policy.title}
          </h2>
        )}

        <p className="mb-4 text-[16px] font-normal leading-[1.6] text-[#656565]">
          {policy.dateLine}
        </p>

        {/* Bordered 2-Column Table of Contents */}
        <nav
          aria-label="Table of contents"
          className="mb-7 border border-[#d8d8d8] px-6 py-5 sm:px-8"
        >
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {[tocLeft, tocRight].map((col, colIdx) => (
              <ul key={colIdx} className="list-disc pl-5 text-[#060606]">
                {col.map((item) => (
                  <li key={item.id} className="leading-[1.9]">
                    <a
                      href={`#${item.id}`}
                      className="text-[16px] text-[#060606] underline underline-offset-[3px] hover:opacity-75"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </nav>

        {/* Intro Paragraphs */}
        {policy.intro.map((text, idx) => (
          <p key={idx} className="mb-4 text-[16px] font-normal leading-[1.6] text-[#656565]">
            {renderRichText(text)}
          </p>
        ))}

        {/* Policy Sections */}
        {policy.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-32">
            <h3 className="mb-2 mt-7 font-serif text-[22px] font-normal uppercase leading-[1.4] tracking-[0.6px] text-black">
              {section.heading}
            </h3>
            {section.blocks.map((block, bIdx) => {
              if (block.type === "subheading") {
                return (
                  <p
                    key={bIdx}
                    className="mb-2 mt-4 text-[16px] font-semibold leading-[1.6] text-[#333333]"
                  >
                    {renderRichText(block.text)}
                  </p>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul
                    key={bIdx}
                    className="mb-4 list-disc space-y-1.5 pl-6 text-[16px] font-normal leading-[1.6] text-[#656565]"
                  >
                    {block.items.map((item, iIdx) => (
                      <li key={iIdx}>{renderRichText(item)}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={bIdx} className="mb-4 text-[16px] font-normal leading-[1.6] text-[#656565]">
                  {renderRichText(block.text)}
                </p>
              );
            })}
          </section>
        ))}

        <p className="mt-10 border-t border-[#e5e5e5] pt-5 text-[15px] text-[#656565]">
          {policy.footerNote}
        </p>
      </div>
    </div>
  );
}

export default function PolicyRoute(props: PolicyPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <PolicyContent {...props} />
    </Suspense>
  );
}
