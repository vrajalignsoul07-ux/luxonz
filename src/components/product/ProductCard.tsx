import Image from "next/image";
import { useRef, useState } from "react";
import type { CollectionProduct } from "@/content/collection.types";
import ProductSpin from "./ProductSpin";

const price = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

export default function ProductCard({ product, spinning, setSpin }: {
  product: CollectionProduct;
  spinning: boolean;
  setSpin: (id: string | null) => void;
}) {
  const [metal, setMetal] = useState(0);
  const variants = product.finishes;
  const sequence = variants[metal]?.sequence;
  const original = product.original && product.original > product.price ? product.original : null;
  const closeSpin = () => setSpin(null);
  const [liked, setLiked] = useState(false);
  const [side, setSide] = useState(false);
  const preview = useRef<HTMLDialogElement>(null);
  const photo = side && product.sideImage ? product.sideImage : variants[metal]?.image ?? product.image;

  return (
    <article className="font-[family-name:var(--font-albert)] text-[15.5px] leading-[1.3] font-semibold">
      <div className="group/photo relative mb-3.5 aspect-square overflow-hidden rounded-[14px]">
        <button type="button" disabled={spinning} className="size-full cursor-pointer object-cover" aria-label={`Preview ${product.name}`} onClick={() => preview.current?.showModal()}>
          <Image src={photo} alt={product.name} width={700} height={700} sizes="(max-width: 599px) 95vw, (max-width: 899px) 50vw, (max-width: 1199px) 33vw, 25vw" className="size-full object-cover" />
        </button>
        {product.gallery && product.sideImage && metal === 0 && !spinning && (
          <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between opacity-0 transition-opacity group-hover/photo:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
            {["Previous", "Next"].map((direction) => (
              <button key={direction} type="button" aria-label={direction + " photo of " + product.name}
                className="pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full bg-white/75 text-[#0a173e] transition-colors hover:bg-white"
                onClick={() => setSide((current) => !current)}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d={direction === "Previous" ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} />
                </svg>
              </button>
            ))}
          </div>
        )}
        {spinning && sequence && (
          <ProductSpin key={sequence} sequence={sequence} name={product.name} onClose={closeSpin} />
        )}
        {original && <span className="pointer-events-none absolute top-3 -left-[29px] grid w-[100px] -rotate-45 place-items-center bg-[#ce303c] font-[family-name:var(--font-afacad)] text-[11px] leading-[18px] font-bold tracking-[0.6px] text-white">{Math.round(100 - product.price * 100 / original)}% OFF</span>}
        <button type="button" className="absolute top-1 right-1 grid size-10 cursor-pointer place-items-center text-[26px] leading-[1.3] text-black" aria-pressed={liked} aria-label={`Favorite ${product.name}`} onClick={() => setLiked(!liked)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? "#ce303c" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 21 3.5 12.5C-2 6.5 6 0 12 6c6-6 14 0.5 8.5 6.5Z" />
          </svg>
        </button>
        {sequence && (
          <button type="button" className={spinning ? "absolute bottom-6 left-5 grid h-[22px] w-[52px] cursor-pointer place-items-center rounded-[20px] bg-white font-[Arial,sans-serif] text-[11px] leading-normal font-semibold shadow-[0_2px_6px_#0003]" : "absolute bottom-[14px] left-[15px] cursor-pointer"}
            aria-label={(spinning ? "Close" : "Open") + " 360 degree view of " + product.name}
            aria-pressed={spinning}
            onClick={() => setSpin(spinning ? null : product.id)}
          >
            {spinning ? "Close" : <Image src="/icons/360.svg" alt="" width={63} height={37} unoptimized />}
          </button>
        )}
      </div>
      {variants.length > 0 && (
        <div className="mx-0.5 mb-[9px] flex gap-[7px]" role="group" aria-label={product.name + " finish"}>
          {variants.map(({ label }, index) => (
            <button key={index} className="size-4 cursor-pointer rounded-full border border-[#e0e0e0] bg-[linear-gradient(135deg,#e6c87c,#d4af37,#c5a028)] transition-transform duration-200 nth-2:bg-[linear-gradient(135deg,#f0f0f0,#e0e0e0,#c0c0c0)] nth-3:bg-[linear-gradient(135deg,#f5d0c5,#e6b0a3,#d19485)] hover:scale-115 aria-pressed:border-white aria-pressed:shadow-[0_0_0_1.5px_#0a173e] aria-pressed:hover:scale-100" type="button" title={label} aria-label={label}
              aria-pressed={metal === index}
              onClick={() => {
                if (spinning && metal !== index) closeSpin();
                setMetal(index);
                setSide(false);
              }}
            />
          ))}
        </div>
      )}
      <button type="button" onClick={() => preview.current?.showModal()} className="cursor-pointer">{product.name}</button>
      <p className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[18px] leading-[1.3] font-semibold">{price.format(product.price)} {original && <del className="ml-1.5 text-[15px] font-normal text-[#909bb6]">{price.format(original)}</del>}</p>
      <dialog ref={preview} onClose={() => setSide(false)} className="m-auto max-h-[90dvh] w-[min(90vw,600px)] rounded-[14px] p-4 text-center backdrop:bg-[#0a173e66]" aria-label={product.name}>
        <button type="button" className="absolute top-1 right-1 grid size-10 cursor-pointer place-items-center text-[26px] leading-[1.3] text-black" aria-label="Close preview" onClick={() => preview.current?.close()}>&times;</button>
        <Image src={photo} alt={product.name} width={700} height={700} />
        <p className="mt-1.5 text-[15px]">{product.name} &middot; {price.format(product.price)}</p>
        {product.sideImage && metal === 0 && <button type="button" onClick={() => setSide(!side)} className="mt-3 cursor-pointer underline">Change view</button>}
      </dialog>
    </article>
  );
}
