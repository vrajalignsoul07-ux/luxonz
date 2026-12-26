"use client";

import Image from "next/image";
import { useState } from "react";

const TRUST_FEATURES = [
  {
    id: "delivery",
    label: "Free Delivery",
  },
  {
    id: "custom",
    label: "Custom Design",
  },
  {
    id: "warranty",
    label: "Warranty",
  },
  {
    id: "certified",
    label: "Certified Diamonds",
  },
  {
    id: "packaging",
    label: "Elegant Packaging",
  },
  {
    id: "returns",
    label: "30 Days Free Return",
  },
] as const;

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <section
      aria-labelledby="inner-circle-heading"
      className="w-full border-y border-[#edcf95] bg-linear-to-b from-[#f6efe2] to-[#efe4cf] pt-10 pb-[52px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 pt-[29px] sm:px-10">
        {/* Heading */}
        <div className="text-center">
          <h2
            id="inner-circle-heading"
            className="font-serif text-[26px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-dark sm:text-[32px] lg:text-[35px]"
          >
            JOIN OUR INNER CIRCLE
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-3.5 block h-px w-10 bg-gold/70"
          />
          <p className="mt-4 font-[family-name:var(--font-afacad)] text-[16px] font-normal leading-[1.6] tracking-normal text-dark-70 sm:text-[17px]">
            Be the first to know about new collections and exclusive offers.
          </p>
        </div>

        {/* Email Pill Form + $100 Off Offer */}
        <div className="mx-auto mt-[28px] flex max-w-[900px] flex-col items-center justify-center gap-6 md:flex-row md:items-start">
          <div className="w-full max-w-[520px] [&_form]:border-[#edcf95] [&_form]:p-[5px] [&_button]:h-[46px] [&_button]:bg-[#0a173e] [&_p]:mt-4">
            <form
              onSubmit={handleSubmit}
              className="flex items-center rounded-full border border-gold/25 bg-surface p-1.5 shadow-[0_8px_24px_-14px_rgba(11,25,62,0.14)] focus-within:border-gold"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Your email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 font-sans text-[15px] font-normal text-dark placeholder:text-dark-60 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-dark px-5 py-2.5 font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-surface transition-colors hover:bg-navy-royal sm:px-6"
              >
                <span>{subscribed ? "JOINED" : "SUBSCRIBE"}</span>
                {!subscribed && (
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
                  </svg>
                )}
              </button>
            </form>
            <p className="mt-2.5 text-center text-[11px] text-dark-60">
              {subscribed
                ? "Welcome to our inner circle! Check your inbox soon."
                : "No spam. Unsubscribe anytime."}
            </p>
          </div>

          <div className="text-center md:pt-2 md:text-left">
            <p className="font-sans text-[15px] font-semibold leading-[1.35] tracking-[0.6px] text-dark">
              Get <span className="text-[#C8323A]">$100 off</span> your first
              purchase
            </p>
            <p className="mt-0.5 font-[family-name:var(--font-afacad)] text-[13px] text-dark-70">
              Plus early access to new sales and products
            </p>
          </div>
        </div>

        {/* White 6-Icon Trust Bar */}
        <div className="mx-auto mt-[51px] rounded-2xl bg-white px-2.5 py-[30px] lg:[&_div>div]:min-h-[85px]">
          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
            {TRUST_FEATURES.map((feature, index) => (
              <div
                key={feature.id}
                className={`flex flex-col items-center justify-center px-3 text-center ${
                  index > 0 ? "lg:border-l lg:border-ivory-border" : ""
                }`}
              >
                <Image src={`/icons/benefit-${feature.id}.png`} alt="" width={44} height={44} unoptimized className="size-11 object-contain" />
                <span className="mt-2.5 font-sans text-[13px] font-medium leading-[1.3] tracking-[0.02em] text-dark sm:text-[14px]">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
