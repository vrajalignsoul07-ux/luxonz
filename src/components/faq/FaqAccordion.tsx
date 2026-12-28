"use client";

import { useState } from "react";
import type { FaqCategory, FaqItem } from "@/content/faq";

function AccordionRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#EAEAEA] last:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-[Arial,sans-serif] text-[15px] font-semibold text-[#333333] transition hover:text-black"
      >
        <span>{item.question}</span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-[22px] font-light leading-none text-[#333333] transition-transform duration-200 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      {isOpen && (
        <div className="pb-5 pr-6 font-[family-name:var(--font-afacad)] text-[18px] font-normal leading-[27px] text-[#555555] sm:text-[21px]">
          {item.answer.map((block, idx) =>
            block.type === "ul" ? (
              <ul key={idx} className="mb-2.5 list-disc space-y-1 pl-6">
                {block.items.map((li, liIdx) => (
                  <li key={liIdx}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={idx} className="mb-2.5 last:mb-0">
                {block.text.includes("hello@luxumoon.com") ? (
                  <>
                    {block.text.split("hello@luxumoon.com")[0]}
                    <a
                      href="mailto:hello@luxumoon.com"
                      className="text-[#111111] underline underline-offset-2"
                    >
                      hello@luxumoon.com
                    </a>
                    {block.text.split("hello@luxumoon.com")[1]}
                  </>
                ) : (
                  block.text
                )}
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default function FaqAccordion({
  categories,
  contactItem,
}: {
  categories: FaqCategory[];
  contactItem: FaqItem;
}) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const activeCategory = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <div className="space-y-8">
      {/* 3 × 4 Rectangular Category Tabs Grid */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-3"
      >
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory?.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveId(cat.id);
                setOpenQuestion(null);
              }}
              className={`min-h-[80px] cursor-pointer rounded-none px-[15px] py-[20px] text-center font-sans text-[14px] leading-[25.2px] tracking-[0.6px] transition-all duration-300 ${
                isActive
                  ? "border border-[#282828] bg-[#282828] font-medium text-white"
                  : "border border-[#EAEAEA] bg-white font-normal text-[#333333] shadow-[0_4px_10px_rgba(0,0,0,0.03)] hover:border-[#282828]/40"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Active Category Accordion Card */}
      <div className="bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] sm:p-10">
        <h3 className="mb-[30px] border-b-2 border-[#F0F0F0] pb-[15px] font-serif text-[24px] font-normal leading-[31.2px] tracking-[0.6px] text-[#1A1A1A]">
          {activeCategory?.label}
        </h3>
        <div>
          {activeCategory?.items.map((item) => (
            <AccordionRow
              key={item.question}
              item={item}
              isOpen={openQuestion === item.question}
              onToggle={() =>
                setOpenQuestion(openQuestion === item.question ? null : item.question)
              }
            />
          ))}
        </div>
      </div>

      {/* Always-Visible Bottom Contact Us Card */}
      <div className="bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] sm:p-10">
        <h3 className="mb-[30px] border-b-2 border-[#F0F0F0] pb-[15px] font-serif text-[24px] font-normal leading-[31.2px] tracking-[0.6px] text-[#1A1A1A]">
          Contact Us
        </h3>
        <AccordionRow
          item={contactItem}
          isOpen={contactOpen}
          onToggle={() => setContactOpen((prev) => !prev)}
        />
      </div>
    </div>
  );
}
