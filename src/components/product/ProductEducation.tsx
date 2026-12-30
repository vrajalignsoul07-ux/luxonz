"use client";

import HeadingUnderline from "@/components/ui/HeadingUnderline";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { comparisons } from "@/content/education";
import type { CollectionProduct } from "@/types/collection.types";
import ClientReviewsSection from "@/components/home/ClientReviewsSection";
import ProductCard from "./ProductCard";

const stories = [
  ["lab-vs-mined", "Lab-Grown vs Mined", "Lab-grown and mined diamonds share the same crystal structure. Their origins differ.", "Compare them", "/blogs/diamonds-education"],
  ["certified", "Certified by IGI", "A grading report records the cut, colour, clarity and carat weight of your stone.", "Learn the 4Cs", "/blogs/diamonds-education"],
  ["made-to-order", "Made to Order", "Our jewellers set each stone by hand in the metal you choose.", "Our story", "/our-story"],
];

function Grades({ base, kind }: { base: string; kind: "color" | "clarity" }) {
  const color = kind === "color";
  const [grade, setGrade] = useState(color ? "F" : "VVS2");
  const options: Record<string, string> = comparisons[kind];
  const labels = Object.keys(options);
  if (!color) labels.reverse();
  const file = color ? "kzr-Color-solid-WWFSS453.svg" : grade === "VVS2" ? "vvs2_600x.webp" : grade + ".webp";

  return <article className="group/card min-w-0 rounded-[20px] border border-transparent bg-white p-5 text-center shadow-[0_2px_26px_#0000000d] transition-all duration-300 ease-out hover:not-has-[.diamond-zone:hover]:-translate-y-1.5 hover:not-has-[.diamond-zone:hover]:border-[#e7e3d8] hover:not-has-[.diamond-zone:hover]:shadow-[0_18px_42px_-12px_rgba(10,23,62,0.16)]">
    <h3 className="inline-block rounded bg-[#f1f1f1] px-2 text-2xl tracking-wide text-black uppercase">{kind} {grade}</h3>
    {color ? (
      <div className="diamond-zone group/diamond relative mx-auto my-5 size-[250px] cursor-pointer">
        <Image
          src={base + file}
          width={250}
          height={250}
          unoptimized
          alt="Diamond base"
          className="absolute inset-0 size-full object-contain group-hover/diamond:scale-[1.05]"
          style={{
            opacity: Number((1 - labels.indexOf(grade) * 0.15).toFixed(2)),
            transition: "opacity 500ms ease-in-out, transform 400ms ease",
          }}
        />
        <Image
          src="https://cdn.shopify.com/oxygen-v2/24658/9071/18525/2591741/build/_assets/kzr-Color-stone-6BRHTXNY.svg"
          width={250}
          height={250}
          unoptimized
          alt={kind + " " + grade}
          className="pointer-events-none absolute inset-0 size-full object-contain group-hover/diamond:scale-[1.05]"
          style={{ transition: "transform 400ms ease" }}
        />
      </div>
    ) : (
      <Image
        src={base + file}
        width={250}
        height={250}
        unoptimized
        alt={kind + " " + grade}
        className="diamond-zone mx-auto my-5 size-[250px] cursor-pointer object-contain hover:scale-[1.05]"
        style={{ transition: "transform 400ms ease" }}
      />
    )}
    <div className="mx-auto flex w-fit max-w-full flex-wrap justify-center rounded-full border border-gray-200 bg-[#f3f3f3] p-1">
      {labels.map(value => <button key={value} onClick={() => setGrade(value)} aria-pressed={grade === value} className="cursor-pointer rounded-full px-2 py-2 text-xs font-medium text-[#555] transition-colors duration-300 ease-[ease] hover:text-black aria-pressed:bg-black aria-pressed:text-white xl:px-4 xl:text-sm">{value}</button>)}
    </div>
    <p aria-live="polite" className="mt-5 min-h-14 text-left text-sm leading-6">{options[grade]}</p>
    <p className="text-left text-sm leading-6 text-gray-500">{color ? "Diamond colour ranges from D (colourless) to Z (light yellow or brown)." : "Clarity grades describe the visibility of inclusions and blemishes under 10× magnification."}</p>
  </article>;
}

export default function ProductEducation({ name, discount, similar }: { name: string; discount: number; similar: CollectionProduct[] }) {
  const base = "/images/products/fine-jewelry/bellarose/";
  const [spin, setSpin] = useState<string | null>(null);
  return <>
    <div className="mt-8 overflow-hidden bg-[#0a173e] py-3 text-white lg:mt-10"><div className="animate-marquee-scroll flex w-max">{Array.from({length: 12}, (_, i) => <span key={i} aria-hidden={i > 0} className="px-8 font-semibold tracking-wider"><span className="text-[#e9d3a6]">{discount ? discount + "% OFF" : "LUXONZ"}　 ✦　</span> {name.toUpperCase()}　 ✦</span>)}</div></div>
    <section className="bg-gradient-to-b from-[#fafafa] to-white px-4 py-16 text-center">
      <p className="text-xs font-bold tracking-widest">◆ BUYING GUIDE ◆</p>
      <h2 className="my-9 font-sans text-3xl font-bold md:text-[38px]">UNDERSTAND YOUR <i className="relative inline-block font-serif font-normal">Diamond<HeadingUnderline className="absolute -bottom-1 left-0 h-2 w-full" /></i></h2>
      <div className="mx-auto grid max-w-[1050px] gap-6 md:grid-cols-2"><Grades base={base} kind="color" /><Grades base={base} kind="clarity" /></div>
    </section>
    <ClientReviewsSection />
    <section className="relative isolate bg-[#0a173e] text-white">
      <Image src={base + "luxumoon-edu-box_jpg_1300x.png"} width={1300} height={900} unoptimized alt="Diamond presentation box" className="inset-y-0 right-0 -z-10 w-full object-cover md:absolute md:h-full md:w-1/2 md:[mask-image:linear-gradient(to_right,transparent,black_30%)]" />
      <div className="mx-auto max-w-[1360px] px-5 py-12 md:py-32">
        <p className="text-xs font-bold tracking-widest text-[#e9d3a6]">◆ THE LUXONZ PROMISE ◆</p>
        <h2 className="my-5 font-sans text-3xl font-bold md:text-[40px]">BRILLIANCE,<br /><i className="font-serif font-normal">WITHOUT COMPROMISE</i></h2>
        <p className="mb-7 max-w-md text-sm leading-6">Your made-to-order ring arrives in a presentation box with its diamond grading report.</p>
        <div className="flex flex-wrap gap-3 text-xs tracking-widest"><Link className="rounded-full bg-white px-6 py-4 text-[#0a173e]" href="/contact-us">BOOK A CONSULTATION</Link><Link className="rounded-full border px-6 py-4" href="/blogs/diamonds-education">DIAMOND EDUCATION</Link></div>
      </div>
    </section>
    <section className="mx-auto max-w-[1360px] px-5 py-20">
      <p className="text-center text-xs font-semibold tracking-widest">◆ BEFORE YOU CHOOSE ◆</p>
      <h2 className="mt-3 mb-8 text-center font-sans text-4xl font-bold">THE LUXONZ <i className="relative inline-block font-serif font-normal">DIFFERENCE<HeadingUnderline className="absolute -bottom-1 left-0 h-2 w-full" /></i></h2>
      <div className="grid gap-7 md:grid-cols-3">{stories.map(([file,title,copy,label,href], i) => <article key={file}>
        <Image src={base + "luxumoon-edu-" + file + ".jpg"} width={600} height={750} alt={title} className="aspect-[4/5] w-full object-cover" />
        <p className="mt-6 text-xs tracking-widest">0{i+1} · {["THE DIAMOND","THE GRADING","THE CRAFT"][i]}</p>
        <h3 className="my-2 font-serif text-2xl font-medium">{title}</h3><p className="mb-4 text-sm leading-6">{copy}</p>
        <Link href={href} className="border-b-2 border-red-500 pb-2 text-sm">{label}</Link>
      </article>)}</div>
    </section>
    {!!similar.length && <section className="mx-auto max-w-[1750px] px-5 pb-16"><h2 className="mx-auto mb-5 max-w-[1500px] font-serif text-3xl">Similar Products</h2>
      <div className="flex snap-x gap-5 overflow-x-auto">{similar.map(product => <div className="w-[75%] shrink-0 snap-start sm:w-[40%] lg:w-[21%]" key={product.id}><ProductCard product={product} spinning={spin === product.id} setSpin={setSpin} /></div>)}</div>
    </section>}
  </>;
}
