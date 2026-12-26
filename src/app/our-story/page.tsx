import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT_CONTENT } from "@/content/about";
import { ASSETS } from "@/constants/assets";

export const metadata: Metadata = {
  title: "About Us | Luxonz",
  description: ABOUT_CONTENT.intro,
};

export default function OurStoryPage() {
  return (
    <div className="w-full bg-white font-['Helvetica_Neue',Helvetica,Arial,sans-serif] leading-[1.6] text-black">
      {/* 1. 50/50 Split Hero Banner */}
      <section className="grid w-full grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[360px] w-full overflow-hidden bg-[#efe4e4] md:min-h-[580px]">
          <Image
            src={ABOUT_CONTENT.heroLeftImage}
            alt="Luxonz gift box"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col items-center justify-center bg-black px-8 py-16 text-center text-white md:min-h-[580px] md:px-14">
          <p className="mb-[15px] text-[15px] font-semibold uppercase leading-[24px] tracking-[3px] opacity-70">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <Image
            src={ASSETS.BRAND.LOGO_LIGHT}
            alt="Luxonz Logo"
            width={320}
            height={68}
            unoptimized
            className="my-[30px] block h-auto w-full max-w-[320px]"
          />
          <h1 className="mb-6 max-w-[540px] font-serif text-[42px] font-light italic capitalize leading-[1.1] text-white sm:text-[56px] lg:text-[64px]">
            {ABOUT_CONTENT.heroTitle}
          </h1>
        </div>
      </section>

      {/* 2. Centered Intro Text Band */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5">
          <p className="mx-auto max-w-[850px] text-center font-[family-name:var(--font-afacad)] text-[18px] font-light leading-[27px] text-black sm:text-[20px]">
            {ABOUT_CONTENT.intro}
          </p>
        </div>
      </section>

      {/* 3. OUR VALUES (3 Hover-Reveal Image Cards) */}
      <section className="w-full bg-[#fafafa] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5">
          <div className="mb-12 text-center">
            <p className="mb-[15px] text-[15px] font-semibold uppercase leading-[24px] tracking-[3px] text-black opacity-70">
              {ABOUT_CONTENT.values.eyebrow}
            </p>
            <h2 className="mb-5 font-serif text-[34px] font-normal leading-none text-black sm:text-[48px]">
              {ABOUT_CONTENT.values.heading}
            </h2>
            <p className="mx-auto max-w-[850px] text-center font-[family-name:var(--font-afacad)] text-[18px] font-light leading-[27px] text-black sm:text-[20px]">
              {ABOUT_CONTENT.values.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {ABOUT_CONTENT.values.cards.map((card) => (
              <div
                key={card.title}
                className="group relative h-[460px] overflow-hidden rounded-[10px] bg-[#1a1a1a] lg:h-[550px]"
              >
                <Image
                  src={ABOUT_CONTENT.values.cardImage}
                  alt="Luxonz jewelry artisan crafting a ring"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  unoptimized
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* Bottom Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.28)_45%,transparent_100%)] transition-all duration-300 group-hover:bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.5)_60%,rgba(0,0,0,0.12)_100%)]"
                />
                {/* Bottom Text Overlay with Smooth Hover Reveal */}
                <div className="absolute inset-x-0 bottom-0 p-[30px] text-white">
                  <h3 className="mb-3 font-[family-name:var(--font-afacad)] text-[28px] font-normal leading-[36.4px] tracking-[0.6px] text-white transition-transform duration-300 group-hover:-translate-y-1">
                    {card.title}
                  </h3>
                  <p className="max-h-0 overflow-hidden font-[family-name:var(--font-afacad)] text-[16px] font-normal leading-[24px] text-white opacity-0 transition-all duration-300 group-hover:mt-[10px] group-hover:max-h-64 group-hover:opacity-100">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4–6. Alternating 50/50 Split Rows */}
      <section className="w-full bg-white">
        {ABOUT_CONTENT.splits.map((row) => (
          <div key={row.eyebrow} className="grid w-full grid-cols-1 md:grid-cols-2">
            <div
              className={`relative min-h-[340px] w-full overflow-hidden bg-[#f6f6f6] md:min-h-[540px] ${
                row.imageLeft ? "md:order-1" : "md:order-2"
              }`}
            >
              <Image
                src={row.image}
                alt={row.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
                className="object-cover object-center"
              />
            </div>

            <div
              className={`flex items-center justify-center bg-white px-7 py-14 sm:px-12 lg:px-20 ${
                row.imageLeft ? "md:order-2" : "md:order-1"
              }`}
            >
              <div className="w-full max-w-[600px]">
                <p className="mb-[15px] text-[15px] font-semibold uppercase leading-[24px] tracking-[3px] text-black opacity-70">
                  {row.eyebrow}
                </p>
                <h2 className="mb-5 font-serif text-[34px] font-normal leading-none text-black sm:text-[48px]">
                  {row.heading}
                </h2>
                <p className="my-[18px] font-[family-name:var(--font-afacad)] text-[18px] font-light leading-[27px] text-black">
                  {row.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
