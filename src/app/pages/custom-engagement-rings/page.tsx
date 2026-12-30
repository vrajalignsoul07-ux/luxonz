import HeadingUnderline from "@/components/ui/HeadingUnderline";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import BestSellerSection from "@/components/product/BestSellerSection";
import DesignForm from "@/components/custom-engagement-rings/DesignForm";
import ConsultationButton from "@/components/custom-engagement-rings/ConsultationButton";
import Questions from "@/components/custom-engagement-rings/Questions";

export const metadata = { title: "Custom Engagement Rings | Luxonz" };

const wrap = "mx-auto max-w-[1240px] px-4 md:px-[4vw]";
const gold = "inline-block rounded bg-[#e6d3a8] px-[26px] py-[13px] text-sm leading-[1.2] font-semibold text-[#0a173e] transition hover:bg-[#d5b875]";
const timeline = [
  ["Within 24 hours", "We reach out"], ["Free, 30 minutes", "Design consultation"],
  ["Unlimited revisions", "3D render approval"], ["15 to 20 business days", "Handcrafted"], ["3 business days", "Delivered to you"],
];
const steps = [
  ["Choose your setting", "Start with a solitaire, halo or vintage design, or show us a sketch of your own."],
  ["Select your diamond", "Compare shapes, carat weights and clarity grades within your budget."],
  ["We craft & deliver", "Follow the progress of your ring with photos from the workshop before it ships."],
];
const benefits = [
  ["\u25f7", "In-house design", "Work directly with the team that designs and finishes your ring."],
  ["\u2713", "Unlimited revisions", "Adjust the 3D preview before approving the design."],
  ["\u25c7", "IGI certified", "Your lab-grown diamond comes with a grading report."],
  ["\u2661", "Free delivery", "Your piece arrives in an insured, gift-ready package."],
];

function Heading({ label, title, accent }: { label: string; title: string; accent: string }) {
  return (
    <header className="text-center uppercase">
      <p className="font-[family-name:var(--font-afacad)] text-xs leading-[27px] tracking-[1.68px] text-[#a57d40]">&#9670; {label} &#9670;</p>
      <h2 className="mt-2.5 mb-3 text-[28px] leading-[1.08] font-bold md:text-[42px]">{title} <em className="font-[family-name:var(--font-assistant)] font-medium">{accent}</em></h2>
    </header>
  );
}

export default function CustomEngagementRings() {
  return (
    <div className="bg-white text-[#0a173e]">
      <nav aria-label="Breadcrumb" className={wrap + " flex items-center gap-2.5 pt-2 text-[12.5px] leading-[27px] tracking-[0.6px] text-[#555566]"}>
        <Link href={ROUTES.home} className="text-dark underline underline-offset-4">Home</Link> &rsaquo; Custom Engagement Rings
      </nav>
      <section id="lxc-form" className={wrap + " grid scroll-mt-48 items-start gap-6 pt-3 pb-16 md:grid-cols-2 lg:gap-12"}>
        <div className="relative [container-type:inline-size] aspect-[4/5] overflow-hidden rounded md:sticky md:top-5 md:aspect-[3/4]">
          <Image src="/images/banners/custom-design-0.webp" alt="A diamond ring beside a pencil sketch of its setting" fill unoptimized loading="eager" className="object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(transparent_50%,rgba(10,23,62,0.75))] p-5 text-white uppercase lg:p-8 lg:pb-[30px]">
            <p className="mb-3 text-[11px] leading-[18px] font-bold tracking-[1.7px] text-[#e6d3a8]">Custom Design Studio</p>
            <h1 className="text-[min(8.35cqw,48px)] leading-[1.08] font-bold tracking-[-0.005em] italic md:text-[min(9cqw,48px)] xl:text-[min(9.23cqw,48px)]">
              Design your own<br />
              <span className="relative inline-block font-[family-name:var(--font-assistant)] font-medium tracking-normal text-[#e6d3a8]">
                Engagement Ring
                <HeadingUnderline className="absolute -bottom-1 -left-[1%] w-[102%]" />
              </span>
            </h1>
            <p className="mt-5 flex flex-wrap gap-x-4 text-[9px] leading-[18px] font-semibold tracking-[0.6px] text-white/80 lg:text-[10px]"><span>3D Preview</span><span>Unlimited Revisions</span><span>IGI Certified</span></p>
          </div>
        </div>
        <DesignForm />
      </section>
      <section className={wrap + " pt-2.5 pb-[70px]"}>
        <Heading label="After you submit" title="What happens" accent="next" />
        <ol className="mt-10 grid gap-y-6 md:grid-cols-5">
          {timeline.map(([time, stage]) => (
            <li key={stage} className="relative border-t border-[#cfb584] pt-5 uppercase">
              <span className="absolute -top-1.5 left-0 size-3 rounded-full border border-[#b99552] bg-white" />
              <p className="text-[11px] font-semibold tracking-widest text-[#966f34]">{time}</p>
              <h3 className="mt-2 text-sm font-bold">{stage}</h3>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-[#f7f5f0] py-[70px] text-center">
        <div className={wrap}>
          <Heading label="The process" title="Design your dream ring in" accent="three simple steps" />
          <p className="mx-auto max-w-[560px] font-[family-name:var(--font-afacad)] text-sm">From sketch to final polish, our jewelers shape each detail around the stone you choose.</p>
          <div className="my-12 grid gap-9 md:grid-cols-3">
            {steps.map(([title, detail], i) => (
              <div key={title}>
                <div className="group/photo relative overflow-hidden rounded shadow-[0_6px_18px_-10px_rgba(10,23,62,0.18)] transition-shadow duration-500 hover:shadow-[0_18px_36px_-14px_rgba(10,23,62,0.28)]">
                  <Image
                    src={`/images/banners/custom-design-${i + 1}.webp`}
                    alt={title}
                    width={400}
                    height={300}
                    unoptimized
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a173e]/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/photo:opacity-100"
                  />
                </div>
                <span className="relative mx-auto -mt-6 grid size-12 place-items-center rounded-full border-2 border-white bg-dark text-white">0{i + 1}</span>
                <h3 className="my-2 font-bold uppercase">{title}</h3>
                <p className="font-[family-name:var(--font-afacad)] text-sm">{detail}</p>
              </div>
            ))}
          </div>
          <ConsultationButton className={gold}>Book Your Consultation</ConsultationButton>
        </div>
      </section>
      <section className="bg-[radial-gradient(ellipse_at_top,#192c60,#0a173e)] py-[70px] text-center text-white">
        <div className={wrap}>
          <header className="text-center uppercase">
            <p className="font-[family-name:var(--font-afacad)] text-xs leading-[27px] tracking-[1.68px] text-[#a57d40]">&#9670; The difference &#9670;</p>
            <h2 className="mt-2.5 mb-3 text-[28px] leading-[1.08] font-bold md:text-[42px]">
              How we&apos;re{" "}
              <em className="font-[family-name:var(--font-assistant)] font-medium italic">distinct</em>{" "}
              from others
            </h2>
          </header>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(([icon, title, detail]) => (
              <div key={title} className="rounded-lg border border-[#e6d3a8]/30 bg-white/5 px-5 py-[26px]">
                <span className="mx-auto grid size-12 place-items-center rounded-full border border-[#e6d3a8]/50 text-xl text-[#e6d3a8]">{icon}</span>
                <h3 className="my-3 text-sm font-bold uppercase">{title}</h3>
                <p className="font-[family-name:var(--font-afacad)] text-sm">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative flex min-h-[440px] items-center overflow-hidden">
        <Image src="/images/banners/custom-design-4.webp" fill unoptimized alt="" className="object-cover object-center" />
        <div className="relative flex min-h-[440px] w-full flex-col justify-center bg-gradient-to-r from-[#f4ede2]/95 via-[#f4ede2]/60 to-transparent px-[8vw] py-14">
          <h2 className="max-w-[475px] text-3xl leading-[1.08] font-bold uppercase md:text-[42px]">
            Because it means more when it&apos;s{" "}
            <em className="font-[family-name:var(--font-assistant)] font-medium italic">
              made just for{" "}
              <span className="relative inline-block">
                you
                <HeadingUnderline className="absolute -bottom-1 -left-1 w-[calc(100%+8px)]" />
              </span>
            </em>
          </h2>
          <ul className="my-6 space-y-1.5 text-sm leading-7 text-[#0a173e]">
            {[
              "One of a kind, made just for you",
              "Handcrafted to last a lifetime",
              "Personal, meaningful design",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="text-[10px] text-[#b99552]">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href="#lxc-form" className={gold + " self-start"}>Design Your Ring</a>
        </div>
      </section>
      <section className={wrap + " py-[70px]"}>
        <Heading label="Good to know" title="Your questions," accent="answered" />
        <Questions />
      </section>
      <section className="bg-[#f7f5f0] px-5 py-16">
        <div className="mx-auto grid max-w-[980px] overflow-hidden rounded-lg bg-white shadow-xl md:grid-cols-2">
          <Image src="/images/banners/custom-design-5.webp" width={490} height={382} alt="Jewelry consultation by video" unoptimized className="h-full w-full object-cover" />
          <div className="flex flex-col items-start justify-center gap-5 p-8 md:p-12">
            <p className="text-xs tracking-[0.14em] text-[#956521] uppercase">Complimentary consultation</p>
            <h2 className="text-3xl leading-[1.08] font-bold uppercase text-[#0a173e] md:text-[42px]">
              Need{" "}
              <span className="relative inline-block font-[family-name:var(--font-assistant)] font-normal italic">
                expert
                <HeadingUnderline className="absolute -bottom-1 -left-1 w-[calc(100%+8px)]" />
              </span>
              <br />
              advice?
            </h2>
            <p className="font-[family-name:var(--font-afacad)] text-[15px] leading-relaxed text-[#4a5168]">
              Talk to our jewelry consultant before you commit. Free, no pressure, and it usually takes just 10 minutes to narrow down your options.
            </p>
            <ConsultationButton className="inline-block rounded bg-[#0a173e] px-7 py-3.5 text-sm font-semibold leading-[1.2] text-white transition hover:bg-[#16275a]">
              Book Your Consultation
            </ConsultationButton>
            <small className="flex flex-wrap items-center gap-2 text-[13px] text-[#555566]">
              <span>Video call</span>
              <span aria-hidden="true" className="text-[10px] text-[#b99552]">◆</span>
              <span>30 min</span>
              <span aria-hidden="true" className="text-[10px] text-[#b99552]">◆</span>
              <span>No obligation</span>
            </small>
          </div>
        </div>
      </section>
      <BestSellerSection />
    </div>
  );
}
