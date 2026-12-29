import { rememberProductSource } from "./ProductBreadcrumb";
import { productPath } from "@/constants/routes";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CollectionProduct } from "@/types/collection.types";
import { useWishlist } from "@/lib/wishlist";
import { CardRotation } from "./ProductSpin";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", currencyDisplay: "code", maximumFractionDigits: 0,
});

const price = (value: number) => currency.format(value).replace("INR", "Rs.");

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
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  const [side, setSide] = useState(false);
  const photo = side && product.sideImage ? product.sideImage : variants[metal]?.image ?? product.image;
  const [slide, setSlide] = useState(0);
  const gallery = product.galleryImages?.slice(0, 4).map(file =>
    file.startsWith("/") ? file : product.image.slice(0, product.image.lastIndexOf("/") + 1) + file
  ) ?? [product.image, product.sideImage].filter((src): src is string => !!src);
  const swipeable = product.gallery && metal === 0 && gallery.length > 1 && !spinning;
  const productHref = productPath(product.id);
  const shape = product.attributes.shape?.join(", ") ?? "";
  const style = product.attributes.style?.join(", ") ?? "";
  const subtitle = [shape && `${shape} Cut`, "Diamond", style, "Ring"].filter(Boolean).join(" ");

  return (
    <article className="font-[family-name:var(--font-albert)] text-[15.5px] leading-[1.3] font-semibold">
      <div className="group/photo relative mb-3.5 max-[769px]:mb-2 aspect-square overflow-hidden rounded-[14px]">
        <Link href={productHref} onNavigate={() => rememberProductSource(productHref)} className="block size-full cursor-pointer object-cover" aria-label={`View ${product.name}`}>
          {swipeable && (
            <div className="flex size-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] min-[769px]:hidden"
              onScroll={({ currentTarget }) => setSlide(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))}>
              {gallery.map(src => <Image key={src} src={src} alt={product.name} width={700} height={700} sizes="95vw" className="size-full shrink-0 snap-center object-cover" />)}
            </div>
          )}
          <Image src={photo} alt={product.name} width={700} height={700} sizes="(max-width: 599px) 95vw, (max-width: 899px) 50vw, (max-width: 1199px) 33vw, 25vw" className={swipeable ? "hidden size-full object-cover min-[769px]:block" : "size-full object-cover"} />
        </Link>
        {swipeable && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5 min-[769px]:hidden">
            {gallery.map((src, index) => <span key={src} className={`size-1 rounded-full ${index === slide ? "bg-black" : "bg-black/25"}`} />)}
          </div>
        )}
        {product.gallery && product.sideImage && metal === 0 && !spinning && (
          <div className="max-[769px]:hidden pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between opacity-0 transition-opacity group-hover/photo:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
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
        {sequence && (
          <CardRotation sequence={sequence} name={product.name} active={spinning}
            onToggle={active => { setSlide(0); setSpin(active ? product.id : null); }} />
        )}
        {original && <span className="pointer-events-none absolute top-3 -left-[29px] grid w-[100px] -rotate-45 place-items-center bg-[#ce303c] font-[family-name:var(--font-afacad)] text-[11px] leading-[18px] font-bold tracking-[0.6px] text-white">{Math.round(100 - product.price * 100 / original)}% OFF</span>}
        <button
          type="button"
          className="absolute top-1 right-1 grid size-10 cursor-pointer place-items-center text-[26px] leading-[1.3] text-black"
          aria-pressed={liked}
          aria-label={`Favorite ${product.name}`}
          onClick={() =>
            wishlist.toggle({
              id: product.id,
              name: product.name,
              subtitle,
              price: product.price,
              original: original ?? undefined,
              image: variants[metal]?.image ?? product.image,
              href: productHref,
            })
          }
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? "#ce303c" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 21 3.5 12.5C-2 6.5 6 0 12 6c6-6 14 0.5 8.5 6.5Z" />
          </svg>
        </button>

      </div>
      {variants.length > 0 && (
        <div className="mx-0.5 mb-[9px] max-[769px]:mb-1 flex gap-[7px]" role="group" aria-label={product.name + " finish"}>
          {variants.map(({ label }, index) => (
            <button key={index} className="size-4 cursor-pointer rounded-full border border-[#e0e0e0] bg-[linear-gradient(135deg,#e6c87c,#d4af37,#c5a028)] transition-transform duration-200 nth-2:bg-[linear-gradient(135deg,#f0f0f0,#e0e0e0,#c0c0c0)] nth-3:bg-[linear-gradient(135deg,#f5d0c5,#e6b0a3,#d19485)] hover:scale-115 aria-pressed:border-white aria-pressed:shadow-[0_0_0_1.5px_#0a173e] aria-pressed:hover:scale-100" type="button" title={label} aria-label={label}
              aria-pressed={metal === index}
              onClick={() => {
                if (spinning && metal !== index) closeSpin();
                setMetal(index);
                setSide(false);
                setSlide(0);
              }}
            />
          ))}
        </div>
      )}
      <Link href={productHref} onNavigate={() => rememberProductSource(productHref)} className="cursor-pointer hover:underline">{product.name}</Link>
      <Link href={productHref} onNavigate={() => rememberProductSource(productHref)} className="mt-2 hidden min-[769px]:inline-block text-[12px] font-semibold uppercase tracking-wide underline underline-offset-4">View details</Link>
      <p className="mt-1.5 max-[769px]:mt-0.5 font-[family-name:var(--font-cormorant)] text-[18px] leading-[1.3] font-semibold">{price(product.price)} {original && <del className="ml-1.5 text-[15px] font-normal text-[#909bb6]">{price(original)}</del>}</p>
    </article>
  );
}
