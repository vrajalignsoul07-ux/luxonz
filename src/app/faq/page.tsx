import type { Metadata } from "next";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { FAQ_CATEGORIES, FAQ_CONTACT_ITEM } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQs | Luxonz",
  description:
    "Answers to common questions about shipping, returns, financing, warranty, ring sizing, diamond education, care, engraving, and custom jewelry.",
};

export default function FaqPage() {
  return (
    <div className="w-full bg-white py-12 text-[#1A1A1A] sm:py-16">
      <div className="mx-auto max-w-[1200px] px-5">
        <h1 className="mb-10 text-center font-serif text-[32px] font-normal leading-none text-[#1A1A1A]">
          FAQs
        </h1>

        <FaqAccordion categories={FAQ_CATEGORIES} contactItem={FAQ_CONTACT_ITEM} />
      </div>
    </div>
  );
}
