"use client";

import { useState } from "react";

const TRUST_FEATURES = [
  {
    id: "delivery",
    label: "Free Delivery",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 17h4V5H2v12h3m10 0h2l4-4v-3h-6v7ZM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
        <path d="M6 9h4M6 12h3" />
      </svg>
    ),
  },
  {
    id: "custom",
    label: "Custom Design",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="15" r="6" />
        <path d="M9.5 9 12 4l2.5 5M8.5 9h7l-3.5 3.5L8.5 9Z" />
        <path d="M12 2v1M7 5l.7.7M17 5l-.7.7" />
      </svg>
    ),
  },
  {
    id: "warranty",
    label: "Warranty",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5 14.5 4l3-.2 1.3 2.7 2.7 1.3-.2 3 1.5 2.5-1.5 2.5.2 3-2.7 1.3-1.3 2.7-3-.2L12 21.5 9.5 20l-3 .2-1.3-2.7-2.7-1.3.2-3L1.2 10.7l1.5-2.5-.2-3 2.7-1.3L6.5 1.2l3 .2L12 2.5Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "certified",
    label: "Certified Diamonds",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="7" r="2.5" />
        <path d="M8.5 15.5a3.5 3.5 0 0 1 7 0" />
        <circle cx="6.5" cy="9.5" r="2" />
        <path d="M4 16a2.8 2.8 0 0 1 3.5-2.7" />
        <circle cx="17.5" cy="9.5" r="2" />
        <path d="M20 16a2.8 2.8 0 0 0-3.5-2.7" />
        <path d="m12 17.5.7 1.4 1.5.2-1.1 1 .3 1.5L12 20.8l-1.4.8.3-1.5-1.1-1 1.5-.2.7-1.4Z" />
      </svg>
    ),
  },
  {
    id: "packaging",
    label: "Elegant Packaging",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12M7.5 4.21l9 5.15" />
      </svg>
    ),
  },
  {
    id: "returns",
    label: "30 Days Free Return",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
] as const;

export default function NewsletterSection({ collection = false }: { collection?: boolean }) {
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
      className={collection ? "w-full border-y border-[#edcf95] bg-linear-to-b from-[#f6efe2] to-[#efe4cf] pt-10 pb-[52px]" : "w-full border-t border-gold-foil/60 bg-ivory-soft py-16 lg:py-20"}
    >
      <div className={collection ? "mx-auto max-w-[1200px] px-5 pt-[29px] sm:px-10" : "mx-auto max-w-[1160px] px-5 sm:px-8"}>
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
        <div className={collection ? "mx-auto mt-[28px] flex max-w-[900px] flex-col items-center justify-center gap-6 md:flex-row md:items-start" : "mx-auto mt-8 flex max-w-[820px] flex-col items-center justify-center gap-5 md:flex-row md:items-start md:gap-7"}>
          <div className={collection ? "w-full max-w-[520px] [&_form]:border-[#edcf95] [&_form]:p-[5px] [&_button]:h-[46px] [&_button]:bg-[#0a173e] [&_p]:mt-4" : "w-full max-w-[460px]"}>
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
        <div className={collection ? "mx-auto mt-[51px] rounded-2xl bg-white px-2.5 py-[30px] lg:[&_div>div]:min-h-[85px]" : "mx-auto mt-10 max-w-[960px] rounded-2xl border border-dark-20/15 bg-surface px-4 py-6 shadow-[0_10px_30px_-20px_rgba(11,25,62,0.14)] sm:px-6 sm:py-7"}>
          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
            {TRUST_FEATURES.map((feature, index) => (
              <div
                key={feature.id}
                className={`flex flex-col items-center justify-center px-3 text-center ${
                  index > 0 ? "lg:border-l lg:border-ivory-border" : ""
                }`}
              >
                <span className={collection ? "text-black [&_svg]:size-11" : "text-ink-deep"}>{feature.icon}</span>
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
