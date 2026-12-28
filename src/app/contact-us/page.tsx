import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Contact | Luxonz",
  description:
    "Discover a legacy of craftsmanship and personalized care at our Edmonton atelier.",
};

const QUICK_HELP_CARDS = [
  {
    title: "FAQs",
    subtitle: "Sizing, stones, care and more",
    href: ROUTES.faq,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.2a2.5 2.5 0 1 1 3.7 2.2c-.8.5-1.2 1-1.2 2" strokeLinecap="round" />
        <circle cx="12" cy="16.8" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Shipping",
    subtitle: "Insured delivery and timelines",
    href: ROUTES.policy("shipping-policy"),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
        <path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z" strokeLinejoin="round" />
        <circle cx="6.5" cy="17.5" r="2" />
        <circle cx="16.5" cy="17.5" r="2" />
      </svg>
    ),
  },
  {
    title: "Returns and exchanges",
    subtitle: "How returns and resizing work",
    href: ROUTES.policy("return-and-refund-policy"),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
        <path d="M9 14 4 9l5-5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Privacy policy",
    subtitle: "How we protect your details",
    href: ROUTES.policy("privacy-policy"),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
        <path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Terms of service",
    subtitle: "Our store terms",
    href: ROUTES.policy("terms-of-service"),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
        <path d="M6 3h9l4 4v14H6V3Z" strokeLinejoin="round" />
        <path d="M9 12h6M9 16h6M9 8h3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ContactUsPage() {
  return (
    <div className="w-full bg-white py-12 text-[#0A173E] sm:py-16">
      <div className="mx-auto max-w-[1460px] px-5">
        {/* 1. Centered Header */}
        <header className="mb-10 text-center">
          <p className="mb-2 font-[family-name:var(--font-afacad)] text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6A35]">
            ◆ CONTACT ◆
          </p>
          <h1 className="font-sans text-[28px] font-bold uppercase leading-[1.15] tracking-[0.01em] text-[#0A173E] sm:text-[36px]">
            WE&apos;RE HERE TO{" "}
            <span className="relative inline-block font-serif italic font-normal normal-case tracking-normal">
              Help
              <svg
                aria-hidden="true"
                viewBox="0 0 120 12"
                fill="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C35 2.5 85 2.5 118 8"
                  stroke="#C8323A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-3.5 max-w-xl font-[family-name:var(--font-afacad)] text-[16px] text-[#4A5168] sm:text-[18px]">
            Discover a legacy of craftsmanship and personalized care at our Edmonton atelier.
          </p>
        </header>

        {/* 2. 4-Column Contact Method Cards */}
        <section className="mb-8 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Live Chat (Navy) */}
          <a
            href="#lxct-form"
            className="flex min-h-[201px] flex-col items-center justify-center gap-1 rounded-[12px] border border-[#0A173E] bg-[#0A173E] px-[14px] pb-[18px] pt-[22px] text-center text-white transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span className="mb-2 grid size-12 place-items-center rounded-full bg-white/10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
                <path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.2-4.2A8 8 0 1 1 21 12Z" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="font-sans text-[16px] font-semibold">Live Chat</h2>
            <p className="font-[family-name:var(--font-afacad)] text-[15px] text-white/80">
              Talk to our team now
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">
              <span className="size-2 rounded-full bg-[#25D366]" aria-hidden="true" />
              START A CHAT
            </span>
          </a>

          {/* Card 2: Call Us */}
          <a
            href="tel:+15195026430"
            className="flex min-h-[201px] flex-col items-center justify-center gap-1 rounded-[12px] border border-[#E7E3D8] bg-white px-[14px] pb-[18px] pt-[22px] text-center text-[#0A173E] transition hover:-translate-y-0.5 hover:border-[#0A173E] hover:shadow-md"
          >
            <span className="mb-2 grid size-12 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
                <path d="M2.5 6.8c0 8.2 6.5 14.7 14.7 14.7h2.2a2.2 2.2 0 0 0 2.1-2.2v-1.3c0-.5-.3-.9-.8-1l-4.2-1.1a1.1 1.1 0 0 0-1.1.4l-.9 1.2a1.1 1.1 0 0 1-1.2.4 11.7 11.7 0 0 1-6.9-6.9 1.1 1.1 0 0 1 .4-1.2l1.2-.9c.4-.3.5-.7.4-1.1L7.1 3.3A1.1 1.1 0 0 0 6 2.5H4.7A2.2 2.2 0 0 0 2.5 4.7v2.1Z" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="font-sans text-[16px] font-semibold">Call Us</h2>
            <p className="font-[family-name:var(--font-afacad)] text-[15px] text-[#4A5168]">
              +1 (519)502-6430
            </p>
            <span className="mt-2 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">
              CALL NOW
            </span>
          </a>

          {/* Card 3: Email Us */}
          <a
            href="mailto:hello@luxumoon.com"
            className="flex min-h-[201px] flex-col items-center justify-center gap-1 rounded-[12px] border border-[#E7E3D8] bg-white px-[14px] pb-[18px] pt-[22px] text-center text-[#0A173E] transition hover:-translate-y-0.5 hover:border-[#0A173E] hover:shadow-md"
          >
            <span className="mb-2 grid size-12 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="1.5" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <h2 className="font-sans text-[16px] font-semibold">Email Us</h2>
            <p className="font-[family-name:var(--font-afacad)] text-[15px] text-[#4A5168]">
              hello@luxumoon.com
            </p>
            <span className="mt-2 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">
              WRITE TO US
            </span>
          </a>

          {/* Card 4: Book a Consultation */}
          <a
            href="https://calendly.com/luxumoonjewels1/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[201px] flex-col items-center justify-center gap-1 rounded-[12px] border border-[#E7E3D8] bg-white px-[14px] pb-[18px] pt-[22px] text-center text-[#0A173E] transition hover:-translate-y-0.5 hover:border-[#0A173E] hover:shadow-md"
          >
            <span className="mb-2 grid size-12 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="1.5" />
                <path d="M8 3v4M16 3v4M3 10h18" />
              </svg>
            </span>
            <h2 className="font-sans text-[16px] font-semibold">Book a Consultation</h2>
            <p className="font-[family-name:var(--font-afacad)] text-[15px] text-[#4A5168]">
              Custom Virtual Appointment
            </p>
            <span className="mt-2 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">
              CHOOSE A TIME
            </span>
          </a>
        </section>

        {/* 3. 2-Column Form + Sidebar */}
        <section
          id="lxct-form"
          className="mb-14 grid scroll-mt-28 grid-cols-1 gap-[14px] lg:grid-cols-[1fr_420px] lg:items-start"
        >
          <ContactForm />

          <aside className="grid gap-[14px]">
            {/* Card A: Navy Personal Consultations */}
            <div className="rounded-[12px] bg-[#0A173E] p-7 text-white">
              <p className="mb-2 font-[family-name:var(--font-afacad)] text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#E6D3A8]">
                CUSTOM VIRTUAL APPOINTMENT
              </p>
              <h3 className="mb-3 font-sans text-[22px] font-bold uppercase tracking-[0.02em]">
                PERSONAL CONSULTATIONS
              </h3>
              <p className="font-[family-name:var(--font-afacad)] text-[16px] leading-relaxed text-white/85">
                Looking for the perfect engagement ring? Our diamond specialists offer private sessions to guide you through cut, clarity, and setting.
              </p>
              <a
                href="https://calendly.com/luxumoonjewels1/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-[50px] w-full items-center justify-center rounded-[5px] bg-[#E6D3A8] px-6 font-sans text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] transition hover:bg-[#d8c18b]"
              >
                BOOK A SESSION
              </a>
            </div>

            {/* Card B: White Bordered Boutique Info */}
            <div className="space-y-6 rounded-[12px] border border-[#E7E3D8] bg-white p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4.5" aria-hidden="true">
                    <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A6A35]">
                    BOUTIQUE ADDRESS
                  </h4>
                  <p className="mt-1 font-[family-name:var(--font-afacad)] text-[15.5px] leading-snug text-[#0A173E]">
                    Rice Howard Place, 10060 Jasper Ave
                    <br />
                    Tower 1, Suite 2020
                    <br />
                    Edmonton, AB T5J 3R8
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rice+Howard+Place%2C+10060+Jasper+Ave+Tower+1%2C+Suite+2020+Edmonton%2C+AB+T5J+3R8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block font-[family-name:var(--font-afacad)] text-[14.5px] font-medium text-[#0A173E] underline underline-offset-2 hover:text-[#8A6A35]"
                  >
                    Get directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#F0EDE5] pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A6A35]">
                    HOURS
                  </h4>
                  <p className="mt-1 font-[family-name:var(--font-afacad)] text-[15.5px] leading-snug text-[#0A173E]">
                    Mon - Fri: 9:00 AM - 6:00 PM
                    <br />
                    Sat - Sun: Closed
                    <br />
                    <span className="text-[#4A5168]">Mountain Time (Edmonton)</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#F0EDE5] pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4.5" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="1.5" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A6A35]">
                    CONTACT
                  </h4>
                  <a
                    href="tel:+15195026430"
                    className="mt-1 block font-[family-name:var(--font-afacad)] text-[15.5px] text-[#0A173E] hover:underline"
                  >
                    +1 (519)502-6430
                  </a>
                  <a
                    href="mailto:hello@luxumoon.com"
                    className="block font-[family-name:var(--font-afacad)] text-[15.5px] text-[#0A173E] hover:underline"
                  >
                    hello@luxumoon.com
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* 4. QUICK HELP (5-Column Row) */}
        <section className="mb-10">
          <div className="mb-6 text-center">
            <p className="mb-1.5 font-[family-name:var(--font-afacad)] text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6A35]">
              QUICK HELP
            </p>
            <h2 className="font-sans text-[24px] font-bold uppercase tracking-[0.02em] text-[#0A173E] sm:text-[28px]">
              FIND AN ANSWER <em className="font-serif font-normal italic lowercase">fast</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
            {QUICK_HELP_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="flex min-h-[145px] flex-col items-start justify-center gap-1 rounded-[12px] border border-[#E7E3D8] bg-white px-[18px] pb-[18px] pt-[20px] font-[family-name:var(--font-afacad)] text-[#0A173E] transition hover:-translate-y-0.5 hover:border-[#0A173E] hover:shadow-md"
              >
                <span className="mb-2 grid size-10 place-items-center rounded-full bg-[#FBF8F1] text-[#0A173E]">
                  {card.icon}
                </span>
                <h3 className="text-[17px] font-semibold leading-snug text-[#0A173E]">
                  {card.title}
                </h3>
                <p className="text-[14.5px] leading-snug text-[#4A5168]">
                  {card.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Google Maps Embed */}
        <div className="overflow-hidden rounded-[12px] border border-[#E7E3D8] bg-[#FBF8F1]">
          <iframe
            title="Map to Luxonz"
            src="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sRice+Howard+Place,+10060+Jasper+AveTower+1,+Suite+2020Edmonton,+AB+T5J+3R8!6i15"
            width="100%"
            height="380"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
