import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const JEWELRY_LINKS = [
  { label: "Engagement Rings", href: ROUTES.category("engagement-rings") },
  { label: "Wedding Bands", href: ROUTES.category("wedding-bands") },
  { label: "Earrings", href: ROUTES.category("diamonds-earrings") },
  { label: "Necklaces", href: ROUTES.category("necklaces") },
] as const;

const ABOUT_LINKS = [
  { label: "About Us", href: ROUTES.ourStory },
  { label: "Contact Us", href: ROUTES.contact },
  { label: "Education", href: ROUTES.education },
  { label: "FAQs", href: ROUTES.faq },
] as const;

const SUPPORT_LINKS = [
  { label: "Terms of Service", href: ROUTES.policy("terms-of-service") },
  { label: "Privacy Policy", href: ROUTES.policy("privacy-policy") },
  { label: "Shipping Policy", href: ROUTES.policy("shipping-policy") },
  { label: "Return & Refund Policy", href: ROUTES.policy("return-and-refund-policy") },
  { label: "Lifetime Warranty Policy", href: ROUTES.policy("lifetime-warranty-policy") },
  { label: "Ring Size Policy", href: ROUTES.policy("ring-size-policy") },
] as const;

const PAYMENT_BADGES = [
  { label: "AMEX", bg: "bg-[#2E77BC]", text: "text-white" },
  { label: "Apple Pay", bg: "bg-white", text: "text-[#111111]" },
  { label: "Discover", bg: "bg-white", text: "text-[#E76F00]" },
  { label: "G Pay", bg: "bg-white", text: "text-[#3C4043]" },
  { label: "Mastercard", bg: "bg-[#1A1F2E]", text: "text-[#F79E1B]" },
  { label: "PayPal", bg: "bg-white", text: "text-[#003087]" },
  { label: "shop", bg: "bg-[#5A31F4]", text: "text-white" },
  { label: "VISA", bg: "bg-[#1A1F71]", text: "text-white" },
] as const;

export default function Footer() {
  return (
    <footer
      className="relative w-full overflow-hidden bg-[#0B193E] font-[family-name:var(--font-afacad)] text-surface"
      style={{
        backgroundImage:
          "linear-gradient(195deg, rgb(11, 25, 62) 9%, rgb(20, 45, 112) 53%, rgb(16, 39, 97) 71%, rgb(17, 39, 97) 96%)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Main 4-Column Footer Links (generous full-width balance matching Luxumoon) */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-6 pb-10 pt-12 sm:px-10 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.55fr_0.85fr_0.85fr_1fr] lg:gap-14 lg:px-16 lg:pb-12 lg:pt-14">
        {/* Column 1: Brand Description + Address + Social (AfacadFlux 20px / 400 / 27px) */}
        <div className="max-w-[400px] space-y-4 text-[16px] font-normal leading-[27px] text-ivory-warm/90 sm:text-[18px] lg:text-[20px]">
          <p>
            We craft fine jewelry that marks life&apos;s most meaningful moments
            combining modern design, ethical sourcing, and exceptional
            craftsmanship.
          </p>
          <p>24x7 support available through phone, chat, and email.</p>
          <address className="space-y-1 not-italic text-ivory-warm/90">
            <p>Rice Howard Place, 10060 Jasper Ave Tower 1, Suite 2020,</p>
            <p>Edmonton, AB T5J 3R8</p>
            <p>
              <a href="tel:+15195026430" className="hover:text-gold-light">
                +1 519-502-6430
              </a>
            </p>
            <p>
              <a
                href="mailto:hello@luxumoon.com"
                className="hover:text-gold-light"
              >
                hello@luxumoon.com
              </a>
            </p>
          </address>

          {/* Social Icons */}
          <div className="flex items-center gap-4 pt-1 text-ivory-warm/85">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-colors hover:text-gold-light"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-gold-light"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="transition-colors hover:text-gold-light"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.356 9.318-.088-.792-.167-2.008.035-2.872.182-.78 1.172-4.967 1.172-4.967s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Link Columns: Collapsible accordions on mobile, expanded grid on tablet & desktop */}
        {[
          { title: "JEWELRY", links: JEWELRY_LINKS },
          { title: "ABOUT", links: ABOUT_LINKS },
          { title: "SUPPORT", links: SUPPORT_LINKS },
        ].map((group) => (
          <div key={group.title}>
            {/* Mobile Accordion (< 768px) */}
            <details className="group border-b border-white/15 pb-3 md:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium uppercase leading-[27px] text-surface">
                <span>{group.title}</span>
                <span className="text-[22px] font-light leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <ul className="mt-3 space-y-2.5 pb-1 text-[16px] font-normal leading-[26px] text-ivory-warm/85">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="transition-colors hover:text-gold-light">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            {/* Tablet & Desktop Expanded Column (≥ 768px) */}
            <div className="hidden md:block">
              <h3 className="text-[24px] font-medium uppercase leading-[27px] tracking-normal text-surface lg:text-[30px]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3 text-[18px] font-normal leading-[27px] text-ivory-warm/85 lg:text-[20px]">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="transition-colors hover:text-gold-light">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Hairline Divider + Payment Badges */}
      <div className="border-t border-white/[0.08] px-5 pt-5">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-2">
          {PAYMENT_BADGES.map((badge) => (
            <span
              key={badge.label}
              className={`inline-flex h-6 items-center justify-center rounded-[3px] px-2.5 text-[9.5px] font-bold tracking-[0.04em] shadow-xs ${badge.bg} ${badge.text}`}
            >
              {badge.label}
            </span>
          ))}
        </div>
      </div>

      {/* Giant Edge-to-Edge Razor-Sharp Wordmark with a Centered Diamond-Dot 'o' */}
      <div
        aria-hidden="true"
        className="mx-auto mt-5 flex w-full select-none items-baseline justify-center overflow-hidden px-2 pb-1 text-[#FBF3E6] sm:px-4"
      >
        <span className="inline-flex items-baseline font-serif text-[16.2vw] font-normal leading-[0.82] tracking-[-0.025em]">
          <span>Lux</span>
          <span className="relative mx-[0.01em] inline-flex items-center justify-center">
            <span>o</span>
            <svg
              viewBox="0 0 12 12"
              className="absolute left-1/2 top-[54%] h-[0.13em] w-[0.13em] -translate-x-1/2 -translate-y-1/2"
              fill="currentColor"
            >
              <polygon points="6,0 12,6 6,12 0,6" />
            </svg>
          </span>
          <span>nz</span>
        </span>
      </div>

      {/* Bottom White Copyright Bar (AfacadFlux 13px / 400 / 19.5px / 0.6px) */}
      <div className="w-full bg-surface px-4 py-0.5 text-center text-[12px] font-normal leading-[16px] tracking-[0.6px] text-ink-deep">
        ©Luxonz. All Right Reserved 2026. |
      </div>
    </footer>
  );
}
