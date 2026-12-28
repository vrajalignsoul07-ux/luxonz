import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import BestSellerSection from "@/components/product/BestSellerSection";
import DesignForm from "@/components/custom-engagement-rings/DesignForm";
import Questions from "@/components/custom-engagement-rings/Questions";

export const metadata = { title: "Custom Engagement Rings | Luxonz" };

const wrap = "mx-auto max-w-[1240px] px-4 md:px-[4vw]";
const gold = "inline-block rounded bg-[#e6d3a8] px-[26px] py-[13px] text-sm leading-[1.2] font-semibold text-[#0a173e] transition hover:bg-[#d5b875]";
const booking = process.env.NEXT_PUBLIC_CONSULTATION_URL || "#lxc-form";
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
                <svg aria-hidden="true" viewBox="0 0 400 10" className="absolute -bottom-1 -left-[1%] w-[102%]" fill="none">
                  <path d="M2 8 Q200 -1 398 8" stroke="#ce3137" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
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
                <Image src={`/images/banners/custom-design-${i + 1}.webp`} alt={title} width={400} height={300} unoptimized className="aspect-[4/3] w-full rounded object-cover" />
                <span className="relative mx-auto -mt-6 grid size-12 place-items-center rounded-full border-2 border-white bg-dark text-white">0{i + 1}</span>
                <h3 className="my-2 font-bold uppercase">{title}</h3>
                <p className="font-[family-name:var(--font-afacad)] text-sm">{detail}</p>
              </div>
            ))}
          </div>
          <a className={gold} href={booking}>Book Your Consultation</a>
        </div>
      </section>
      <section className="bg-[radial-gradient(ellipse_at_top,#192c60,#0a173e)] py-[70px] text-center text-white">
        <div className={wrap}>
          <Heading label="The difference" title="How we're distinct" accent="from others" />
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
      <section className="relative flex min-h-[440px] items-center">
        <Image src="/images/banners/custom-design-4.webp" fill unoptimized alt="" className="object-cover" />
        <div className="relative w-full bg-gradient-to-r from-[#f4ede2] to-transparent px-[8vw] py-14">
          <h2 className="max-w-[475px] text-3xl leading-[1.08] font-bold uppercase md:text-[42px]">Because it means more when it&apos;s <em className="font-[family-name:var(--font-assistant)] font-medium">made just for you</em></h2>
          <ul className="my-6 list-inside list-disc text-sm leading-7 marker:text-[#b99552]"><li>One of a kind, made just for you</li><li>Handcrafted to last a lifetime</li><li>Personal, meaningful design</li></ul>
          <a href="#lxc-form" className={gold}>Design Your Ring</a>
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
            <p className="text-xs tracking-widest text-[#956521] uppercase">Complimentary consultation</p>
            <h2 className="text-4xl font-bold uppercase">Need expert advice?</h2>
            <p>Talk through your ideas, budget and timeline with a jewelry consultant.</p>
            <a href={booking} className={gold}>Book Your Consultation</a>
            <small>Video call &#9670; 30 min &#9670; No obligation</small>
          </div>
        </div>
      </section>
      <BestSellerSection />
    </div>
  );
}
