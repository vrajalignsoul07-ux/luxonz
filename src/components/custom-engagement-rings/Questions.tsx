"use client";

import { useState } from "react";

const answers = [
  ["Is the consultation free?", "The introductory 30-minute call has no purchase obligation."],
  ["Can I change the design?", "Review the 3D preview and request changes before production."],
  ["Are the diamonds certified?", "Lab-grown diamonds include an IGI grading report."],
  ["Which metals can I choose?", "Choose 10K, 14K or 18K gold, platinum or silver."],
  ["Do you ship to me?", "Include your destination so the team can confirm delivery times."],
  ["Can I share my own idea?", "Add a sketch, a photo or a link to your design request."],
];

const topics = {
  General: [
    ["How long does a custom ring take to make?", "Allow 15 to 20 business days for crafting after approval, plus delivery time."],
    ["Can I use my own reference image?", answers[5][1]],
    ["Can custom rings be returned or exchanged?", "Confirm the terms for your personalized piece before approving it."],
    ["How much does a custom design cost?", "The quote depends on the stone, metal and setting. Choose a budget range in the form."],
    answers[2],
  ],
  Warranty: [
    ["What does my warranty cover?", "Ask for the coverage and exclusions in writing with your design quote."],
    ["How do I request a repair?", "Prepare your order number and a clear photo of the area that needs attention."],
  ],
  Shipping: [
    answers[4],
    ["When should I order?", "Include your event date and allow time for revisions, production and delivery."],
  ],
  "Return & Exchange": [
    ["Can I change my order?", "Request changes during the preview stage. Once crafting starts, check with the team before requesting alterations."],
    ["What if the size is wrong?", "Resizing depends on the setting and stone placement. Keep your order details handy when asking about options."],
  ],
};

export default function Questions() {
  const [current, setCurrent] = useState("General");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const currentItems = Object.entries(topics).find(([name]) => name === current)?.[1] ?? [];

  return (
    <>
      <div className="mt-9 grid gap-4 sm:grid-cols-3">
        {answers.map(([title, answer]) => (
          <div key={title} className="rounded-lg border border-[#ebe1d2] bg-[#faf8f1] p-5">
            <h3 className="mb-2 text-sm font-bold uppercase">{title}</h3>
            <p className="font-[family-name:var(--font-afacad)] text-sm">{answer}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-[900px]">
        <header className="text-center">
          <p className="font-[family-name:var(--font-afacad)] text-xs tracking-[0.14em] text-[#956521] uppercase">
            &#9670; Common questions &#9670;
          </p>
          <h2 className="my-3 text-3xl font-bold uppercase text-[#0a173e] sm:whitespace-nowrap md:text-[42px]">
            Frequently asked{" "}
            <em className="font-[family-name:var(--font-assistant)] font-normal italic">questions</em>
          </h2>
          <p className="font-[family-name:var(--font-afacad)] text-sm text-[#4a5168]">
            Need help? Browse our most asked questions
          </p>
        </header>

        {/* Tab Bar with smooth 0.2s ease underline & color transition */}
        <div className="my-8 flex flex-wrap justify-center gap-6 sm:gap-8">
          {Object.keys(topics).map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={current === name}
              onClick={() => {
                setCurrent(name);
                setOpenIndex(0);
              }}
              className="cursor-pointer border-b border-[#d8dce6] px-1.5 pb-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#555566] transition-all duration-200 ease-in-out hover:text-[#0a173e] aria-pressed:border-b-2 aria-pressed:border-[#0a173e] aria-pressed:text-[#0a173e]"
            >
              {name}
            </button>
          ))}
        </div>

        {/* Smooth Accordion Items with rotating gold + → × icon */}
        <div className="divide-y divide-[#0a173e]/12 border-y border-[#0a173e]/12">
          {currentItems.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            return (
              <div key={`${current}-${question}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-[18px] text-left text-[15px] font-medium text-[#0a173e] transition-colors duration-200 hover:text-[#8a6a35]"
                >
                  <span>{question}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[22px] font-light leading-none text-[#b08d57] transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-1 pb-5 pr-10 font-[family-name:var(--font-afacad)] text-[15px] leading-[1.75] text-[#555566]">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
