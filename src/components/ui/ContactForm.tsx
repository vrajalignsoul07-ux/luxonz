"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ROUTES } from "@/constants/routes";

const TOPICS = [
  "Engagement rings",
  "Custom design",
  "Wedding bands and jewelry",
  "My order or shipping",
  "Returns, resizing or warranty",
  "Something else",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    "min-h-[46px] w-full rounded-[6px] border border-[#D8DCE6] bg-white px-[14px] py-[11px] font-sans text-[15px] leading-[1.4] text-[#0A173E] outline-none transition focus:border-[#0A173E] sm:text-[16px]";
  const labelClass =
    "mb-1.5 block font-[family-name:var(--font-afacad)] text-[14px] font-medium text-[#0A173E]";

  return (
    <div className="rounded-[12px] border border-[#E7E3D8] bg-white p-6 sm:p-8 lg:p-10">
      <p className="mb-2 font-[family-name:var(--font-afacad)] text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6A35]">
        WRITE TO US
      </p>
      <h2 className="mb-1.5 font-sans text-[23px] font-bold uppercase tracking-[0.02em] text-[#0A173E] sm:text-[25.5px]">
        SEND A MESSAGE
      </h2>
      <p className="mb-6 font-[family-name:var(--font-afacad)] text-[16px] leading-[1.5] text-[#4A5168]">
        Our concierge team is available to answer your questions regarding our collections or custom designs.
      </p>

      {submitted ? (
        <div className="rounded-[10px] border border-[#E7E3D8] bg-[#FBF8F1] p-8 text-center">
          <p className="font-[family-name:var(--font-afacad)] text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6A35]">
            MESSAGE SENT
          </p>
          <h3 className="mt-2 font-serif text-[26px] text-[#0A173E]">
            Thank you for reaching out
          </h3>
          <p className="mx-auto mt-2 max-w-md font-[family-name:var(--font-afacad)] text-[16px] text-[#4A5168]">
            Our concierge team will reply shortly. For immediate assistance, call{" "}
            <a href="tel:+15195026430" className="font-semibold text-[#0A173E] underline">
              +1 (519)502-6430
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-5 cursor-pointer rounded-[5px] bg-[#0A173E] px-6 py-2.5 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#142D70]"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Full name + Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lxct-name" className={labelClass}>
                Full name <span className="text-[#C8323A]">*</span>
              </label>
              <input id="lxct-name" name="name" type="text" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="lxct-email" className={labelClass}>
                Email <span className="text-[#C8323A]">*</span>
              </label>
              <input id="lxct-email" name="email" type="email" required className={inputClass} />
            </div>
          </div>

          {/* Row 2: Phone + How can we help? */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lxct-phone" className={labelClass}>
                Phone
              </label>
              <input id="lxct-phone" name="phone" type="tel" className={inputClass} />
            </div>
            <div>
              <label htmlFor="lxct-topic" className={labelClass}>
                How can we help?
              </label>
              <select id="lxct-topic" name="topic" defaultValue={TOPICS[0]} className={inputClass}>
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Order number */}
          <div>
            <label htmlFor="lxct-order" className={labelClass}>
              Order number (if you have one)
            </label>
            <input
              id="lxct-order"
              name="order"
              type="text"
              placeholder="#1001"
              className={inputClass}
            />
          </div>

          {/* Row 4: Message */}
          <div>
            <label htmlFor="lxct-message" className={labelClass}>
              Message <span className="text-[#C8323A]">*</span>
            </label>
            <textarea
              id="lxct-message"
              name="message"
              required
              rows={5}
              className={`${inputClass} resize-y`}
            />
          </div>

          <button
            type="submit"
            className="mt-2 h-[50px] w-full cursor-pointer rounded-[5px] bg-[#0A173E] px-6 font-sans text-[15.5px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#142D70]"
          >
            SEND MESSAGE
          </button>

          <p className="pt-1 font-[family-name:var(--font-afacad)] text-[14px] leading-relaxed text-[#4A5168]">
            We only use your details to reply to you. See our{" "}
            <Link
              href={ROUTES.policy("privacy-policy")}
              className="text-[#0A173E] underline underline-offset-2 hover:text-[#8A6A35]"
            >
              privacy policy
            </Link>
            . Looking for a quick answer?{" "}
            <Link
              href={ROUTES.faq}
              className="text-[#0A173E] underline underline-offset-2 hover:text-[#8A6A35]"
            >
              Visit our FAQ
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
