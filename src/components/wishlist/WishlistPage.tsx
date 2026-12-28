"use client";

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import products from "@/content/fine-jewelry/products.json";
import { normalizeWishlistId, useWishlist } from "@/lib/wishlist";

const PRODUCT_BY_ID = new Map(
  products.map((p) => [normalizeWishlistId(p.id), p])
);

const formatInr = (value: number) =>
  `Rs. ${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export default function WishlistPage() {
  const { items, ready, count, remove } = useWishlist();

  return (
    <main className="min-h-[65vh] bg-white px-5 pb-20 pt-8 text-[#0A173E] sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 font-[family-name:var(--font-afacad)] text-[14px] text-[#6E7485]"
        >
          <Link href={ROUTES.home} className="transition-colors hover:text-[#0A173E]">
            Homepage
          </Link>
          <span className="mx-2 text-[#9AA0AE]">/</span>
          <span className="text-[#4A5168]">Your Wishlist</span>
        </nav>

        {/* Centered Title */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-[36px] font-medium leading-[1.15] tracking-normal text-[#0A173E] sm:text-[44px]">
            Your{" "}
            <span className="relative inline-block">
              Wishlist
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                fill="none"
                className="absolute -bottom-1.5 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10.5C50 3 125 2.5 177 8.5"
                  stroke="#C8323A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-4 font-[family-name:var(--font-afacad)] text-[15px] text-[#5B6274]">
            {!ready
              ? "Loading your wishlist…"
              : `${count} ${count === 1 ? "piece" : "pieces"} saved`}
          </p>
        </div>

        {/* Empty State */}
        {ready && items.length === 0 && (
          <div className="mx-auto max-w-[540px] py-10 text-center">
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-[#FBF8F1] text-[#8A6A35]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.4}
                className="size-7"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
              </svg>
            </div>
            <h2 className="font-serif text-[26px] font-normal italic text-[#0A173E]">
              Your wishlist is empty.
            </h2>
            <p className="mt-2 font-[family-name:var(--font-afacad)] text-[15px] leading-relaxed text-[#5B6274]">
              Tap the heart icon on any piece you love to save it here for later.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={ROUTES.category("engagement-rings")}
                className="rounded-[5px] bg-[#0A173E] px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#13224F]"
              >
                Shop Engagement Rings
              </Link>
              <Link
                href={ROUTES.shop}
                className="rounded-[5px] border border-[#0A173E] bg-white px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] transition hover:bg-[#FBF8F1]"
              >
                Explore Fine Jewelry
              </Link>
            </div>
          </div>
        )}

        {/* Saved Items Grid */}
        {ready && items.length > 0 && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => {
              const catalogMatch = PRODUCT_BY_ID.get(normalizeWishlistId(item.id));
              const resolvedPrice =
                item.price > 0 ? item.price : catalogMatch?.price ?? 0;
              const resolvedOriginal =
                typeof item.original === "number" && item.original > resolvedPrice
                  ? item.original
                  : catalogMatch?.original ?? 0;
              const hasDiscount =
                resolvedOriginal > resolvedPrice && resolvedPrice > 0;
              const discountPct = hasDiscount
                ? Math.round(100 - (resolvedPrice * 100) / resolvedOriginal)
                : 0;
              const displayPrice =
                resolvedPrice > 0
                  ? formatInr(resolvedPrice)
                  : item.priceLabel ?? "";

              return (
                <article key={item.id} className="group flex flex-col">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#F5F4F0]">
                    <Link
                      href={item.href}
                      className="block size-full"
                      aria-label={`View ${item.name}`}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 23vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    {/* Top-Left Discount Pill */}
                    {hasDiscount && (
                      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-[family-name:var(--font-afacad)] text-[11px] font-semibold tracking-[0.04em] text-[#8E6F45] shadow-xs">
                        {discountPct}% OFF
                      </span>
                    )}

                    {/* Top-Right Remove (X) Button */}
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-full bg-white text-[#0A173E] shadow-sm transition hover:scale-105 hover:bg-[#FAF8F3]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        className="size-3.5"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="mt-3.5 flex flex-1 flex-col gap-1">
                    <Link
                      href={item.href}
                      className="font-[family-name:var(--font-albert)] text-[15px] font-semibold leading-[1.3] text-[#0A173E] hover:underline"
                    >
                      {item.name}
                    </Link>
                    {item.subtitle && (
                      <p className="font-[family-name:var(--font-afacad)] text-[14px] leading-[1.35] text-[#4A5168]">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="mt-1 flex flex-wrap items-baseline gap-2 font-[family-name:var(--font-cormorant)] text-[18px] font-bold leading-[1.2] text-[#0A173E] lining-nums">
                      <span>{displayPrice}</span>
                      {hasDiscount && (
                        <del className="text-[15px] font-normal text-[#8D93A0]">
                          {formatInr(resolvedOriginal)}
                        </del>
                      )}
                    </p>
                    <Link
                      href={item.href}
                      className="mt-3.5 inline-flex h-[44px] w-full items-center justify-center rounded-full border border-[#0A173E] bg-white font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#0A173E] transition-colors hover:bg-[#0A173E] hover:text-white"
                    >
                      VIEW DETAILS
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
