"use client";

import { shoppingKey } from "@/lib/shoppingStorage";
import type { CollectionProduct } from "@/types/collection.types";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { metalOptions } from "@/content/fine-jewelry";
import { productPath } from "@/constants/routes";
import { useWishlist } from "@/lib/wishlist";

import ProductBreadcrumb from "./ProductBreadcrumb";
import ProductGallery from "./ProductGallery";
import RingSizePicker, { SizeError, useRingSize } from "./RingSizePicker";
import ProductEducation from "./ProductEducation";
import DropAHintModal, { DropAHintIcon } from "./DropAHintModal";

type Variant = { carat: string; metal: string; price: number; original: number; sku: string };
export type DetailProps = { product: CollectionProduct; similar: CollectionProduct[]; variants?: Variant[] };

const money = (value: number) => "Rs. " + value.toLocaleString("en-IN", { minimumFractionDigits: 2 });
const policies = {
  Shipping: "Each piece is made to order. Tracking details are provided when your order ships.",
  "Return Policy": "Unworn items in original packaging may be returned within 30 days for store credit or exchange. Engraved and custom-sized pieces are final sale.",
  Warranty: "Manufacturing defects are covered for one year. Normal wear, accidental damage and lost items are excluded.",
};

function Delivery() {
  const [dates, setDates] = useState("");
  useEffect(() => {
    const timer = requestAnimationFrame(() => setDates([25,32].map(days => {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return date.toLocaleDateString("en-US", { month: "long", day: "numeric" });
    }).join(" – ")));
    return () => cancelAnimationFrame(timer);
  }, []);
  return <p className="flex items-center gap-1 border-b border-[#eee6d9] py-4 text-sm text-gray-500">
    <Image src="/icons/benefit-delivery.png" alt="" width={20} height={20} className="mr-1" />Delivery Between <strong className="text-[#0a173e]">{dates}</strong>
  </p>;
}

export default function ProductDetail({ product, similar, variants }: DetailProps) {
  const { id, name, finishes, attributes } = product;
  const studio = !!variants;
  const earrings = id === "tcw" || id.startsWith("diamonds-");
  const band = id.startsWith("wedding-") || !!attributes.wedding?.length;
  const category = earrings ? "Earrings" : band ? "Wedding Band" : id.startsWith("anniversary-") ? "Anniversary Ring" : "Engagement Ring";
  const shape = id.startsWith("wedding-") ? "" : attributes.shape?.join(", ") ?? "";
  const style = attributes.style?.join(", ") ?? "";
  const subtitle = product.subtitle ?? (studio
    ? "Oval Diamond Hidden Halo Engagement Ring"
    : id === "sorin" || id === "engagement-sorin"
      ? "Oval Cut Lab Grown Diamond Twist Shank Round Side Stone Engagement Ring"
      : [shape && `${shape} Cut`, "Lab Grown Diamond", style, category].filter(Boolean).join(" "));
  const description = product.description ?? (studio
    ? "An oval lab-grown diamond takes center stage in The Bellarose. A hidden halo brings a delicate line of sparkle to the side profile, while the polished band keeps the focus on the oval stone. Choose a metal and carat weight to make the ring your own."
    : id === "sorin" || id === "engagement-sorin"
      ? "The Sorin proves that restraint is its own kind of luxury. A breathtaking oval lab grown diamond rests on a sculpted twist-band two small round diamonds tucked where the ribbon folds meet the stone, like a secret only the wearer knows. Understated for every day. Unforgettable for every occasion. D-F colour, VVS-VS1 clarity, IGI certified."
      : `${name} showcases ${/^[aeiou]/i.test(shape) ? "an" : "a"} ${shape ? shape.toLowerCase() + " cut " : ""}lab-grown diamond set in solid precious metal with ${style ? style.toLowerCase() + " styling" : "timeless craftsmanship"}. Carefully finished for lasting brilliance and everyday comfort, each piece is crafted to order in your choice of metal and carat weight. D-F colour, VVS-VS1 clarity, IGI certified.`);
  const base = studio ? "/images/products/fine-jewelry/bellarose/" : product.image.slice(0, product.image.lastIndexOf("/") + 1);
  const photos = [product.image, product.sideImage, ...finishes.map(f => f.image)]
    .flatMap(file => file ? [file.slice(base.length)] : []);
  const carats = variants ? [...new Set(variants.map(v => v.carat))] : attributes.carat ?? [];
  const metals = variants ? [...new Set(variants.map(v => v.metal))] : metalOptions
    .filter(option => finishes.some(finish => finish.label === option.finish))
    .sort((a, b) => (parseInt(a.label) || 99) - (parseInt(b.label) || 99) || finishes.findIndex(f => f.label === a.finish) - finishes.findIndex(f => f.label === b.finish))
    .map(option => option.label);
  const detailsLabel = earrings ? "Product Details" : "Ring Details";
  const router = useRouter();
  const selection = useRingSize();
  const eternityTypes = [...new Set(product.eternity?.map(option => option.label))];
  const [eternity, setEternity] = useState(eternityTypes[0] ?? "");
  const [carat, setCarat] = useState(carats[0] ?? "");
  const [metal, setMetal] = useState(metals[0] ?? "");
  const metalTrack = useRef<HTMLDivElement>(null);
  const [metalEdge, setMetalEdge] = useState<"start" | "middle" | "end">("start");
  const [expanded, setExpanded] = useState(false);
  const [more, setMore] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [engraving, setEngraving] = useState("");
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  const [info, setInfo] = useState(detailsLabel);
  const bandVariant = product.eternity?.find(option => option.label === eternity && option.metal === metal);
  const variant = bandVariant
    ? { ...bandVariant, original: bandVariant.price === product.price ? product.original : undefined }
    : variants?.find(v => v.carat === carat && v.metal === metal) ?? product;
  const sku = "sku" in variant ? variant.sku : "";
  const discount = variant.original && variant.original > variant.price ? Math.round(100 - variant.price * 100 / variant.original) : 0;
  const finish = finishes.find(f => f.label === metalOptions.find(option => option.label === metal)?.finish);
  const front = studio && metal.includes("Yellow") ? "front.jpg" : (finish?.image ?? product.image).split("/").pop()!;
  const purity = !metal || metal === "Platinum" ? null : Number((parseInt(metal) / 24 * 100).toFixed(1));
  const price = <div className="my-2.5 flex flex-wrap items-center gap-x-[10px] font-serif lining-nums max-lg:font-normal max-lg:[&_del]:text-sm max-lg:[&_del]:font-normal max-lg:[&_span]:font-medium max-lg:[&_span:first-of-type]:text-[19px]">
    {!!discount && variant.original && <del className="text-[16px] font-semibold leading-6 text-[#8D93A0]">{money(variant.original)}</del>}
    <span className="text-[22px] font-bold leading-[21px] text-[#0B0F1C]">{money(variant.price)}</span>
    {!!discount && <span className="rounded-full bg-[#E6D3A8] px-3 py-1 text-[12px] font-bold leading-none tracking-[0.06em] text-[#0B0F1C]">{discount}% OFF</span>}
  </div>;

  function addToCart() {
    if (!earrings && !selection.validate()) return;
    const cart: { id: string; quantity: number }[] = JSON.parse(localStorage.getItem(shoppingKey("luxonz-cart")) ?? "[]");
    const id = [sku || product.id, carat, metal, selection.size, engraving.trim()].map(encodeURIComponent).join("-");
    const item = { id, name, subtitle: eternity ? subtitle + " - " + eternity : subtitle, eternity, carat, metal, price: variant.price, original: variant.original ?? 0, size: selection.size, engraving: engraving.trim(), image: base + front, href: productPath(product.id), quantity: 1 };
    const existing = cart.find(row => row.id === id);
    if (existing) existing.quantity++;
    else cart.push(item);
    localStorage.setItem(shoppingKey("luxonz-cart"), JSON.stringify(cart));
    window.dispatchEvent(new Event("luxonz:cart-updated"));
    router.push("/cart");
  }

  return <div className="bg-white font-albert text-[#0a173e] [&_button]:cursor-pointer">
    <section className="mx-auto max-w-[1540px] lg:px-5">
      <ProductBreadcrumb name={name} href={productPath(product.id)} />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(410px,32.333%)] lg:gap-10">
        <ProductGallery key={metal} base={base} name={name} front={front} photos={front === "yellow.jpg" ? product.galleryImages ?? photos : photos} videoSrc={product.video} sequence={finish?.sequence ?? null} studio={studio} />
        <div className="min-w-0 px-[15px] text-[15px] lg:sticky lg:top-[30px] lg:px-0">
          <h1 className="mb-[6px] font-serif text-[25px] font-medium capitalize leading-[1.15] text-[#0A173E] lg:text-[28px]">{name}</h1>
          <p className="font-albert text-[11.5px] lg:text-[12.5px] font-normal uppercase leading-[1.5] tracking-[0.06em] text-[#0A173E]">{subtitle}</p>
          {price}
          <button
            type="button"
            onClick={() => setHintOpen(true)}
            className="mt-2.5 hidden lg:inline-flex h-[36px] cursor-pointer items-center gap-[10px] px-[2px] py-[6px] font-sans text-[14px] font-medium leading-[16.8px] text-[#0A173E] hover:opacity-80"
          >
            <DropAHintIcon />
            <span className="underline underline-offset-4">Drop a Hint</span>
          </button>
          <p className={"mt-2 lg:mt-4 font-albert text-[13px] font-normal leading-[1.5] text-[#0A173E] " + (more ? "" : "line-clamp-2")}>{description}</p>
          <button
            type="button"
            aria-expanded={more}
            onClick={() => setMore(!more)}
            className="mt-[2px] inline-block cursor-pointer font-sans text-[14px] font-semibold leading-[1.4] text-[#0B0F1C] underline underline-offset-2"
          >
            Read {more ? "less" : "more"}
          </button>
          <DropAHintModal
            open={hintOpen}
            onClose={() => setHintOpen(false)}
            productName={name}
            productSubtitle={subtitle}
            productImage={base + front}
            initialRingSize={selection.size}
          />
          {eternityTypes.length > 0 && (
            <fieldset className="mt-4">
              <legend className="mb-2 text-sm font-medium">
                Eternity Type (TCW depends on ring size): <span className="font-normal text-gray-500">{eternity}</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {eternityTypes.map(label => (
                  <button key={label} type="button" aria-pressed={eternity === label}
                    onClick={() => setEternity(label)}
                    className="rounded-full border border-[#d7cbb8] px-4 py-2 text-xs transition-colors aria-pressed:border-current aria-pressed:ring-1">
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {!!carats.length && <>
          <p className="mt-4 mb-2 font-medium">Carat Weight: <span className="font-normal text-gray-500">{carat} ct</span></p>
          <div className="flex flex-wrap gap-2.5">{carats.map(value => <button key={value} aria-pressed={carat === value} onClick={() => setCarat(value)} className="size-[42px] rounded-md border border-[#d7cbb8] text-xs transition-colors hover:border-current aria-pressed:border-2 aria-pressed:border-current lg:size-11">{value}</button>)}</div>
          </>}
          {!!metals.length && <>
          <p className="mt-3.5 mb-2 font-medium">Metal Type: <span className="font-normal text-gray-500">{metal}</span></p>
          <div className="relative">
            <div
              ref={metalTrack}
              onScroll={({ currentTarget: track }) => {
                const { scrollLeft, clientWidth, scrollWidth } = track;
                setMetalEdge(scrollLeft <= 1 ? "start" : scrollLeft + clientWidth >= scrollWidth - 1 ? "end" : "middle");
              }}
              className="flex gap-3 overflow-x-auto pb-1 motion-safe:scroll-smooth [scrollbar-width:none] lg:flex-wrap lg:gap-2.5"
            >{metals.map((value, index) => <button key={value} aria-label={value} aria-pressed={metal === value} onClick={() => setMetal(value)} className={`flex h-[68px] w-[76px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-[#d7cbb8] text-[10px] hover:border-current aria-pressed:border-2 aria-pressed:border-current lg:size-[72px] lg:text-[11px] ${index >= 4 && !expanded ? "lg:hidden" : ""}`}>
            <Image src={"/icons/metal-types/" + value.toLowerCase().replaceAll(" ", "-") + ".svg"} alt="" width={32} height={32} />{value.replace(/^\d+K /,"")}
          </button>)}
          {metals.length > 4 && <button aria-expanded={expanded} aria-label="More metals" onClick={() => setExpanded(!expanded)} className="hidden lg:grid size-16 place-items-center rounded-lg border border-[#d7cbb8] lg:size-[72px]"><span className="grid size-8 place-items-center rounded-full bg-gray-100 text-xl">{expanded ? "−" : "+"}</span></button>}
            </div>
            {metals.length > 4 && ([-1, 1] as const).map(direction => {
              const previous = direction === -1;
              if (metalEdge === (previous ? "start" : "end")) return null;
              return (
                <button
                  key={direction}
                  type="button"
                  aria-label={previous ? "Previous metals" : "Next metals"}
                  onClick={() => {
                    const track = metalTrack.current;
                    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8 });
                  }}
                  className={`absolute top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full border border-[#eee6d9] bg-white shadow-md lg:hidden ${previous ? "left-1" : "right-1"}`}
                >
                  {previous ? <>&lsaquo;</> : <>&rsaquo;</>}
                </button>
              );
            })}
          </div>
          </>}
          {!earrings && <>
          <RingSizePicker selection={selection} />
          <details className="group mt-3.5 rounded-xl border border-[#eee6d9] bg-[#faf8f3] p-3">
            <summary className="flex cursor-pointer justify-between font-medium">Add Engraving<span className="text-xl leading-5 transition-transform group-open:rotate-45">+</span></summary>
            <input aria-label="Engraving" placeholder="Enter your engraving" value={engraving} onChange={e => setEngraving(e.target.value)} className="mt-3 w-full rounded-md border border-gray-300 bg-white p-2" />
          </details>
          </>}
          <Delivery />
          <div className="my-3 flex flex-col items-center gap-1"><p className="mt-1 text-lg text-gray-500">Total Price</p>{price}</div>
          {selection.error && <SizeError />}
          <button onClick={addToCart} className="h-[52px] w-full rounded-full bg-[#0a173e] font-serif text-sm tracking-widest text-white transition-colors hover:bg-[#24345f]">ADD TO CART</button>
          <button
            type="button"
            aria-pressed={liked}
            onClick={() =>
              wishlist.toggle({
                id: product.id,
                name,
                subtitle,
                price: variant.price,
                original: variant.original ?? undefined,
                image: base + front,
                href: productPath(product.id),
              })
            }
            className="mt-3 h-9 w-full text-sm"
          >
            {liked ? "♥ ADDED TO WISHLIST" : "♡ ADD TO WISHLIST"}
          </button>
          <div className="my-3 grid grid-cols-4 gap-2 py-4 text-center text-[11px] sm:text-xs">{Object.entries({delivery:"Free Delivery",warranty:"Warranty",packaging:"Elegant Packaging",returns:"30 Days Free Return"}).map(([icon,label]) => <div key={icon}><Image src={"/icons/benefit-" + icon + ".png"} width={36} height={36} alt="" className="mx-auto mb-2" />{label}</div>)}</div>
          <div className="mb-4 flex min-h-[66px] sm:min-h-[82px] items-center justify-around gap-2 rounded-lg border border-[#e7d8bc] bg-gradient-to-r from-white to-[#efe5ce] px-3 py-2 text-[9px] sm:text-xs sm:py-0">
            <span>Purchases over<br /><strong className="font-serif text-base sm:text-xl">$3,000</strong> CAD</span>
            <span className="border-l border-[#d5bf97] pl-3 uppercase"><small className="block font-bold tracking-wider text-[#936e32]">Free gift</small>1 TCW diamond earrings</span>
            <Image src="/images/products/fine-jewelry/tcw/yellow.jpg" width={70} height={70} alt="" className="w-14 mix-blend-multiply sm:w-[70px]" />
          </div>
          <Link href="/contact-us" className="mb-4 block overflow-hidden rounded-lg border border-[#dfcda9] bg-[#faf8f3]">
            <div className="p-4"><p className="font-serif text-xl">Speak with our <i>diamond specialist</i></p>
              <p className="text-[13px] leading-5 text-gray-500">Need help choosing a size, stone or setting? Schedule a free video consultation with a specialist.</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#dfcda9] bg-[#f2ead8] px-4 py-3 text-sm">Video Call | 30 Min <span className="text-xs tracking-widest underline underline-offset-4">BOOK NOW</span></div>
          </Link>
          {metal && <div className="rounded-lg bg-[#f7f7f7] p-3">
            <h2 className="mb-4 text-lg">◎　Know your {earrings ? "earrings" : "ring"}</h2>
            {studio && <div className="w-full rounded-md bg-white p-3 sm:w-1/2"><small>WIDTH</small><p className="font-serif text-xl">2mm</p><small>Measured at the base of the ring</small></div>}
            <div className="mt-3 min-h-[194px] rounded-md bg-white p-3">
              <small>METAL</small><p className="font-serif text-xl">{metal}</p>
              {purity && <div className="my-4 flex items-center gap-4 text-xs">
                <span className="size-16 shrink-0 rounded-full p-2.5" style={{background: metal === "10K Yellow Gold" ? "conic-gradient(#efbd12 41.7%,#c54a00 0 73.7%,#eee 0 89.7%,#97a7ac 0)" : "conic-gradient(#e4b34d " + purity + "%, #ddd 0)"}}><span className="block size-full rounded-full bg-white" /></span>
                {metal === "10K Yellow Gold" ? <div className="grid grid-cols-2 gap-2"><span>41.7% Gold</span><span>32% Copper</span><span>16% Silver</span><span>10.3% Zinc</span></div> : purity + "% Gold"}
              </div>}
              <p className="text-xs text-gray-500">White gold pieces are rhodium plated.</p>
            </div>
          </div>}
          {(carat || shape) && <div className="mt-4 rounded-lg bg-[#f7f7f7] p-3">
            <h2 className="mb-4 text-lg">◇　Know your stone</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{Object.entries(studio ? {Carat:carat, Color:"D-F", Clarity:"VVS/VS1"} : {Carat:carat, Shape:shape}).filter(([,value]) => value).map(([key,value]) => <div key={key} className="min-h-24 rounded-md bg-white p-2"><small className="text-gray-500 uppercase">{key}</small><p className="font-serif text-lg">{value}</p>{key === "Carat" && <p className="mt-2 text-[10px] text-gray-500">Diamond weight in carats</p>}</div>)}</div>
          </div>}
          <div className="my-4 flex gap-4 overflow-x-auto whitespace-nowrap border-b border-gray-300 text-[13px] [scrollbar-width:none] sm:justify-between">{[detailsLabel, ...Object.keys(policies)].map(label => <button key={label} aria-pressed={info === label} onClick={() => setInfo(label)} className="shrink-0 border-b border-transparent pb-2 text-gray-500 aria-pressed:border-current aria-pressed:text-black">{label}</button>)}</div>
          <div className="pb-4 text-sm leading-7 text-black">{info === detailsLabel ? <>
            <ul className="list-disc pl-5">{Object.entries({ SKU:sku, "Carat Size":carat, "Band width":studio ? "2mm" : "", Style:studio ? "Solitaire, Hidden Halo" : style, Material:metal, "Diamond Type":studio ? "Lab grown diamond" : "", Certification:studio ? "IGI certification" : "", "Stone Shape":shape }).filter(([,value]) => value).map(([key,value]) => <li key={key}><strong>{key}:</strong> {value}</li>)}</ul>
            {studio && <>
            <strong>Side Stone</strong>
            <ul className="list-disc pl-5"><li>Color: D/E</li><li>Clarity: VVS/VS1</li><li>Shape: Round</li><li>Diamond Type: Lab Grown Diamond</li><li>Approx. Carat weight: 0.07 TCW</li></ul>
            </>}
          </> : policies[info as keyof typeof policies]}</div>
        </div>
      </div>
    </section>
    <ProductEducation similar={similar} name={name} discount={discount} />
  </div>;
}
