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
      <div className="mx-auto mt-16 max-w-[810px]">
        <header className="text-center">
          <p className="text-xs tracking-widest text-[#956521] uppercase">Common questions</p>
          <h2 className="my-3 text-3xl font-bold uppercase md:text-[42px]">Frequently asked <em className="font-[family-name:var(--font-assistant)] font-medium">questions</em></h2>
          <p className="text-sm">Need help? Browse our most asked questions</p>
        </header>
        <div className="my-8 flex flex-wrap justify-center gap-5">
          {Object.keys(topics).map((name) => (
            <button type="button" key={name} aria-pressed={current === name} onClick={() => setCurrent(name)} className="cursor-pointer border-b-2 border-transparent pb-2 text-xs font-semibold uppercase aria-pressed:border-dark">{name}</button>
          ))}
        </div>
        {Object.entries(topics).find(([name]) => name === current)?.[1].map(([question, answer], index) => (
          <details key={current + question} open={index === 0} className="group border-b border-dark/15 py-5">
            <summary className="flex cursor-pointer justify-between gap-3 text-sm after:text-[#956521] after:content-['+'] group-open:after:content-['-']">{question}</summary>
            <p className="mt-4 font-[family-name:var(--font-afacad)] text-base text-[#555566]">{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
