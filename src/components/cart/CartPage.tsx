"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { useCart, GIFT_PACKAGING_PRICE, type CartItem } from "@/lib/useCart";
import BestSellerSection from "@/components/product/BestSellerSection";
import { ROUTES } from "@/constants/routes";

const CARAT_OPTIONS = ["1", "1.5", "2", "2.5", "3", "3.5", "4"];
const METAL_OPTIONS = [
  "10K Yellow Gold",
  "10K White Gold",
  "10K Rose Gold",
  "14K Yellow Gold",
  "14K White Gold",
  "14K Rose Gold",
  "18K Yellow Gold",
  "18K White Gold",
  "18K Rose Gold",
  "Platinum",
];
const RING_SIZES = Array.from({ length: 35 }, (_, i) => String(3 + i / 4));

const PAYMENT_BADGES = [
  { label: "AMEX", bg: "bg-[#2E77BC]", text: "text-white" },
  { label: "Apple Pay", bg: "bg-white", text: "text-[#111111]" },
  { label: "Bancontact", bg: "bg-white", text: "text-[#005498]" },
  { label: "Diners", bg: "bg-white", text: "text-[#0079BE]" },
  { label: "Discover", bg: "bg-white", text: "text-[#E76F00]" },
  { label: "G Pay", bg: "bg-white", text: "text-[#3C4043]" },
  { label: "Mastercard", bg: "bg-[#1A1F2E]", text: "text-[#F79E1B]" },
  { label: "MB WAY", bg: "bg-white", text: "text-[#111111]" },
  { label: "PayPal", bg: "bg-white", text: "text-[#003087]" },
  { label: "Satispay", bg: "bg-[#E94534]", text: "text-white" },
  { label: "shop", bg: "bg-[#5A31F4]", text: "text-white" },
  { label: "VISA", bg: "bg-[#1A1F71]", text: "text-white" },
];

const formatMoney = (amount: number) =>
  `Rs. ${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function DeliveryDateText() {
  const [range, setRange] = useState("25–32 business days");
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const formatted = [25, 32].map((days) => {
        const d = new Date();
        d.setDate(d.getDate() + days);
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      });
      setRange(`${formatted[0]} to ${formatted[1]}`);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return <strong className="font-semibold text-white">{range}</strong>;
}

export default function CartPage() {
  const { ready, items, giftPackaging, giftNote, discountCode, updateOptions, totalCount, subtotal, totalSavings } = useCart();
  const summary = useRef<HTMLElement>(null);
  const [showBar, setShowBar] = useState(false);
  const filled = items.length > 0;

  useEffect(() => {
    const node = summary.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowBar(entry.boundingClientRect.top > window.innerHeight - 110);
    }, { rootMargin: "0px 0px -110px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [filled]);

  const [noteOpen, setNoteOpen] = useState(false);
  const [discountOpen, setDiscountOpen] = useState(false);
  const [discountMessage, setDiscountMessage] = useState("");
  const [editingItem, setEditingItem] = useState<CartItem | null>(null);
  const [editCarat, setEditCarat] = useState("");
  const [editMetal, setEditMetal] = useState("");
  const [editSize, setEditSize] = useState("");
  const [editEngraving, setEditEngraving] = useState("");

  function save(next: CartItem[]) {
    if (!next.length) sessionStorage.removeItem("luxonz-cart-options");
    localStorage.setItem("luxonz-cart", JSON.stringify(next));
    window.dispatchEvent(new Event("luxonz:cart-updated"));
  }

  function openChangeOptions(item: CartItem) {
    setEditingItem(item);
    setEditCarat(item.carat || "1");
    setEditMetal(item.metal || "10K Yellow Gold");
    setEditSize(item.size || "7");
    setEditEngraving(item.engraving || "");
  }

  function saveOptions() {
    if (!editingItem) return;
    save(
      items.map((row) =>
        row.id === editingItem.id
          ? {
              ...row,
              carat: editCarat,
              metal: editMetal,
              size: editSize,
              engraving: editEngraving.trim(),
            }
          : row
      )
    );
    setEditingItem(null);
  }

  return (
    <div className="w-full bg-white text-[#0A173E]">
      <section className="mx-auto w-full max-w-[1600px] px-4 pb-7 pt-3 sm:px-8 sm:pt-8 sm:pb-14 lg:px-12 lg:pt-10">
        {/* Top Back Arrow + Centered Header */}
        <div className="relative mb-3 sm:mb-9 flex flex-col items-center text-center">
          <Link
            href={ROUTES.shop}
            aria-label="Continue shopping"
            className="absolute left-0 top-6 sm:top-1 grid size-8 sm:size-9 place-items-center rounded-full border border-[#E7E3D8] bg-white text-[#0A173E] transition hover:border-[#0A173E]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="size-4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6 6-6-6 6-6" />
            </svg>
          </Link>

          <p className="font-[family-name:var(--font-afacad)] text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#8A6A35]">
            ◆ YOUR BAG ◆
          </p>
          <h1 className="mt-2 font-sans text-[30px] font-bold uppercase leading-[1.1] tracking-[0.02em] text-[#0A173E] sm:text-[36px]">
            YOUR{" "}
            <span className="relative inline-block font-serif italic font-normal normal-case tracking-normal">
              Selection
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                fill="none"
                className="absolute -bottom-1 left-0 h-3 w-full"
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
          <p className="mt-1 sm:mt-3 font-[family-name:var(--font-afacad)] text-[15px] text-[#4A5168]">
            {!ready
              ? "Loading your bag…"
              : items.length === 0
                ? "Your bag is empty, for now."
                : `${totalCount} ${totalCount === 1 ? "piece" : "pieces"}, handcrafted to order for you`}
          </p>
        </div>

        {/* Empty Cart State */}
        {ready && items.length === 0 && (
          <div className="mx-auto max-w-[680px] pb-8 pt-6 text-center">
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-[#FBF8F1] text-[#8A6A35]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} className="size-8" aria-hidden="true">
                <path d="M6 3h12l4 6-10 12L2 9l4-6Z" strokeLinejoin="round" />
                <path d="M2 9h20M12 21 8.5 9 12 3l3.5 6L12 21Z" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="font-serif text-[28px] font-normal italic text-[#0A173E] sm:text-[32px]">
              Waiting for something beautiful.
            </h2>
            <p className="mx-auto mt-2.5 max-w-md font-[family-name:var(--font-afacad)] text-[16px] leading-relaxed text-[#4A5168]">
              Explore our lab-grown diamond collections, or let us design a piece that is entirely yours.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={ROUTES.category("engagement-rings")}
                className="rounded-[5px] bg-[#0A173E] px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#13224F]"
              >
                Shop Engagement Rings
              </Link>
              <Link
                href={ROUTES.category("wedding-band")}
                className="rounded-[5px] border border-[#0A173E] bg-white px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] transition hover:bg-[#FBF8F1]"
              >
                Shop Wedding Bands
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: "Free insured shipping", icon: "M2 7h11v9H2zM13 10h4l3 3v3h-7z" },
                { label: "30-day returns", icon: "M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" },
                { label: "Lifetime warranty", icon: "M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex flex-col items-center gap-2 rounded-[10px] border border-[#E7E3D8] bg-white px-4 py-5 text-center"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-5 text-[#8A6A35]" aria-hidden="true">
                    <path d={badge.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-[family-name:var(--font-afacad)] text-[14px] text-[#4A5168]">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-7 font-[family-name:var(--font-afacad)] text-[15px] text-[#4A5168]">
              Need help choosing?{" "}
              <Link href={ROUTES.contact} className="font-semibold text-[#0A173E] underline underline-offset-4">
                Talk to us
              </Link>
            </p>
          </div>
        )}

        {/* Filled Cart Layout */}
        {ready && items.length > 0 && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_410px] xl:gap-10">
            {/* Left Column: Items, Gift Note & Trust Row */}
            <div>
              <div className="space-y-4">
                {items.map((item, idx) => {
                  const origPrice = item.original && item.original > item.price ? item.original : 0;
                  const itemSavings = origPrice ? (origPrice - item.price) * item.quantity : 0;
                  const displayTitle = item.subtitle ? `${item.name} – ${item.subtitle}` : item.name;

                  return (
                    <article
                      key={item.id}
                      className="rounded-[12px] border border-[#E7E3D8] bg-white p-3 sm:p-5"
                    >
                      <div className="flex items-start gap-2.5 sm:gap-4">
                        <Link
                          href={item.href ?? ROUTES.shop}
                          className="relative size-16 sm:size-[96px] shrink-0 overflow-hidden rounded-[8px] bg-[#FBF8F1]"
                        >
                          <Image
                            src={item.image ?? "/images/products/fine-jewelry/delorenth/yellow.jpg"}
                            alt={item.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <Link
                            href={item.href ?? ROUTES.shop}
                            className="font-sans text-[15px] font-medium leading-snug text-[#0A173E] hover:text-[#8A6A35]"
                          >
                            {displayTitle}
                          </Link>

                          <div className="font-serif text-base leading-tight sm:hidden">
                            {origPrice > 0 && <del className="mr-2 text-sm text-[#8D93A0]">{formatMoney(origPrice * item.quantity)}</del>}
                            {formatMoney(item.price * item.quantity)}
                            {itemSavings > 0 && <p className="mt-1 text-xs text-[#2E7D4F]">You save {formatMoney(itemSavings)}</p>}
                          </div>

                          {/* Option Pills */}
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {item.carat && (
                              <span className="rounded-[5px] bg-[#F3EFE6] px-1.5 sm:px-2.5 py-0.5 font-[family-name:var(--font-afacad)] text-[12.5px] text-[#4A5168]">
                                Carat Weight <strong className="font-semibold text-[#0A173E]">{item.carat}</strong>
                              </span>
                            )}
                            {item.metal && (
                              <span className="rounded-[5px] bg-[#F3EFE6] px-1.5 sm:px-2.5 py-0.5 font-[family-name:var(--font-afacad)] text-[12.5px] text-[#4A5168]">
                                Metal Type <strong className="font-semibold text-[#0A173E]">{item.metal}</strong>
                              </span>
                            )}
                            {item.size && (
                              <span className="rounded-[5px] bg-[#F3EFE6] px-1.5 sm:px-2.5 py-0.5 font-[family-name:var(--font-afacad)] text-[12.5px] text-[#4A5168]">
                                Ring Size <strong className="font-semibold text-[#0A173E]">{item.size}</strong>
                              </span>
                            )}
                          </div>

                          {item.engraving && (
                            <p className="mt-1.5 font-[family-name:var(--font-afacad)] text-[12.5px] text-[#6B7280]">
                              Engraving: {item.engraving}
                            </p>
                          )}

                          {/* Quantity Stepper + Actions */}
                          <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-3.5 sm:gap-4">
                            <div className="inline-flex h-[32px] items-center rounded-[5px] border border-[#E7E3D8] bg-white">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  item.quantity <= 1
                                    ? save(items.filter((row) => row.id !== item.id))
                                    : save(
                                        items.map((row) =>
                                          row.id === item.id ? { ...row, quantity: row.quantity - 1 } : row
                                        )
                                      )
                                }
                                className="grid h-full w-6 sm:w-8 cursor-pointer place-items-center text-[15px] text-[#0A173E] hover:bg-[#FBF8F1]"
                              >
                                −
                              </button>
                              <span className="min-w-[26px] text-center font-sans text-[13px] font-semibold text-[#0A173E]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() =>
                                  save(
                                    items.map((row) =>
                                      row.id === item.id ? { ...row, quantity: row.quantity + 1 } : row
                                    )
                                  )
                                }
                                className="grid h-full w-6 sm:w-8 cursor-pointer place-items-center text-[15px] text-[#0A173E] hover:bg-[#FBF8F1]"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => openChangeOptions(item)}
                              className="cursor-pointer font-[family-name:var(--font-afacad)] text-[13.5px] text-[#4A5168] underline underline-offset-[3px] transition hover:text-[#0A173E]"
                            >
                              Change options
                            </button>

                            <button
                              type="button"
                              onClick={() => save(items.filter((row) => row.id !== item.id))}
                              className="cursor-pointer font-[family-name:var(--font-afacad)] text-[13.5px] text-[#4A5168] underline underline-offset-[3px] transition hover:text-[#C8323A]"
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Right Price Column */}
                        <div className="hidden shrink-0 sm:block sm:text-right">
                          {origPrice > 0 && (
                            <p className="font-[family-name:var(--font-cormorant)] text-[14px] font-medium text-[#8D93A0] line-through lining-nums">
                              {formatMoney(origPrice * item.quantity)}
                            </p>
                          )}
                          <p className="font-[family-name:var(--font-cormorant)] text-[19px] font-bold leading-tight text-[#0A173E] lining-nums">
                            {formatMoney(item.price * item.quantity)}
                          </p>
                          {itemSavings > 0 && (
                            <p className="mt-0.5 font-[family-name:var(--font-cormorant)] text-[13.5px] font-semibold text-[#2E7D4F] lining-nums">
                              You save {formatMoney(itemSavings)}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Added Gift Packaging Sub-row (attached to first item) */}
                      {idx === 0 && giftPackaging && (
                        <div className="mt-4 border-t border-[#EFECE4] pt-3.5">
                          <p className="mb-2 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6A35]">
                            ADDED TO THIS PIECE
                          </p>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <span className="grid size-8 place-items-center rounded-[6px] bg-[#FBF8F1] text-[#8A6A35]">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4" aria-hidden="true">
                                  <rect x="3" y="8" width="18" height="4" rx="1" />
                                  <path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
                                </svg>
                              </span>
                              <span className="font-sans text-[13.5px] font-medium text-[#0A173E]">
                                Gift Packaging
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-[family-name:var(--font-cormorant)] text-[14.5px] font-semibold text-[#0A173E] lining-nums">
                                +{formatMoney(GIFT_PACKAGING_PRICE)}
                              </span>
                              <button
                                type="button"
                                aria-label="Remove Gift Packaging"
                                onClick={() => updateOptions({ giftPackaging: false })}
                                className="grid size-6 cursor-pointer place-items-center rounded-full border border-[#E7E3D8] text-[14px] leading-none text-[#4A5168] hover:border-[#0A173E] hover:text-[#0A173E]"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Expandable Gift Message / Note */}
              <div className="mt-5">
                <button
                  type="button"
                  aria-expanded={noteOpen}
                  onClick={() => setNoteOpen((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 font-[family-name:var(--font-afacad)] text-[15px] font-medium text-[#0A173E] hover:text-[#8A6A35]"
                >
                  <span aria-hidden="true" className="text-[16px] leading-none">
                    {noteOpen ? "−" : "+"}
                  </span>
                  <span>Add a gift message or note</span>
                </button>
                {noteOpen && (
                  <textarea
                    rows={3}
                    value={giftNote}
                    onChange={(e) => updateOptions({ giftNote: e.target.value })}
                    placeholder="Your message, engraving request or delivery note"
                    className="mt-2.5 w-full resize-y rounded-[8px] border border-[#E7E3D8] bg-white px-4 py-3 font-[family-name:var(--font-afacad)] text-[14.5px] text-[#0A173E] outline-none placeholder:text-[#8D93A0] focus:border-[#0A173E]"
                  />
                )}
              </div>

              {/* Trust Badges + Need Help Choosing Row */}
              <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-[1fr_1fr_1fr_1.9fr]">
                {[
                  { label: "Free insured shipping", icon: "M2 7h11v9H2zM13 10h4l3 3v3h-7z" },
                  { label: "30-day returns", icon: "M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" },
                  { label: "Lifetime warranty", icon: "M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-[10px] border border-[#E7E3D8] bg-white px-1 py-3 sm:px-3 sm:py-4 text-center"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-4.5 text-[#8A6A35]" aria-hidden="true">
                      <path d={badge.icon} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-[family-name:var(--font-afacad)] text-[13px] leading-tight text-[#4A5168]">
                      {badge.label}
                    </span>
                  </div>
                ))}

                <Link
                  href={ROUTES.contact}
                  className="flex items-center justify-between gap-3 rounded-[10px] border border-[#0A173E] bg-white px-4 py-2 sm:py-4 transition hover:bg-[#FBF8F1] col-span-3 lg:col-span-1"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-[#8A6A35]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4.5" aria-hidden="true">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-sans text-[13.5px] font-semibold text-[#0A173E]">
                        Need help choosing?
                      </p>
                      <p className="font-[family-name:var(--font-afacad)] text-[12.5px] leading-snug text-[#6B7280]">
                        Not sure about size, stone or band? Ask us.
                      </p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="text-lg text-[#0A173E]">
                    →
                  </span>
                </Link>
              </div>

              <p className="mt-4 text-center font-[family-name:var(--font-afacad)] text-[14px] text-[#4A5168] lg:pr-4 lg:text-right">
                Prefer a call?{" "}
                <Link
                  href={ROUTES.customEngagementRings}
                  className="font-semibold text-[#0A173E] underline underline-offset-4 hover:text-[#8A6A35]"
                >
                  Book a free consultation
                </Link>
              </p>
            </div>

            {/* Right Column: Sticky Dark Navy ORDER SUMMARY Card */}
            <aside ref={summary} className="lg:sticky lg:top-[110px]">
              <div className="rounded-[14px] bg-[#0A173E] p-4 sm:p-6 text-white shadow-[0_18px_40px_-14px_rgba(10,23,62,0.35)]">
                <h2 className="font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-[#E6D3A8]">
                  ORDER SUMMARY
                </h2>

                {/* Gift Packaging Toggle Box */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-[8px] border border-white/15 bg-white/[0.06] p-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[6px] bg-white text-[#0A173E]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
                        <rect x="3" y="8" width="18" height="4" rx="1" />
                        <path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
                        <path d="M12 8c-1.5-3-5-3.5-5-1s3.5 1 5 1Zm0 0c1.5-3 5-3.5 5-1s-3.5 1-5 1Z" />
                      </svg>
                    </span>
                    <div className="leading-tight">
                      <p className="font-sans text-[13px] font-semibold text-white">
                        Gift Packaging
                      </p>
                      <p className="mt-0.5 font-[family-name:var(--font-cormorant)] text-[14px] text-white/80 lining-nums">
                        {formatMoney(GIFT_PACKAGING_PRICE)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={giftPackaging}
                    aria-label="Gift packaging"
                    onClick={() => updateOptions({ giftPackaging: !giftPackaging })}
                    className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full border transition-colors ${
                      giftPackaging
                        ? "border-[#E6D3A8] bg-[#E6D3A8]/30"
                        : "border-white/25 bg-white/10"
                    }`}
                  >
                    <span
                      className={`absolute top-[2px] size-[18px] rounded-full bg-white transition-transform ${
                        giftPackaging ? "left-[20px]" : "left-[2px]"
                      }`}
                    />
                  </button>
                </div>

                {/* Subtotal & Shipping */}
                <div className="mt-5 space-y-2.5 border-b border-white/15 pb-4 text-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Subtotal</span>
                    <span className="font-[family-name:var(--font-cormorant)] text-[16px] font-semibold text-white lining-nums">
                      {formatMoney(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Shipping</span>
                    <span className="text-white/95">Free, insured</span>
                  </div>
                </div>

                {/* Collapsible Discount Code */}
                <div className="border-b border-white/15 py-3.5">
                  <button
                    type="button"
                    aria-expanded={discountOpen}
                    onClick={() => setDiscountOpen((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[13px] font-medium text-white/95 hover:text-[#E6D3A8]"
                  >
                    <span aria-hidden="true">{discountOpen ? "−" : "+"}</span>
                    <span>Discount code</span>
                  </button>
                  {discountOpen && (
                    <div className="mt-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={discountCode}
                          onChange={(e) => {
                            updateOptions({ discountCode: e.target.value });
                            setDiscountMessage("");
                          }}
                          placeholder="Enter code"
                          className="h-9 flex-1 rounded-[5px] border border-white/20 bg-white/10 px-3 font-sans text-[13px] text-white outline-none placeholder:text-white/50 focus:border-[#E6D3A8]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDiscountMessage(
                              discountCode.trim()
                                ? "Discount codes are applied at checkout."
                                : "Please enter a discount code."
                            )
                          }
                          className="h-9 cursor-pointer rounded-[5px] bg-white px-4 font-sans text-[12.5px] font-semibold text-[#0A173E] transition hover:bg-[#E6D3A8]"
                        >
                          Apply
                        </button>
                      </div>
                      {discountMessage && (
                        <p className="mt-1.5 text-[11.5px] text-white/75">{discountMessage}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pb-4 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-white">
                      TOTAL
                    </span>
                    <span className="font-[family-name:var(--font-cormorant)] text-[25.5px] font-bold leading-[27px] text-white lining-nums">
                      {formatMoney(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-right text-[11.5px] text-white/60">
                    Taxes calculated at checkout.
                  </p>
                </div>

                {/* Savings Banner */}
                {totalSavings > 0 && (
                  <p className="mb-3.5 rounded-[6px] bg-[rgba(159,216,180,0.14)] px-2.5 py-2 text-center font-[family-name:var(--font-cormorant)] text-[14.5px] font-bold text-[#BFE6CC] lining-nums">
                    ◆ You&apos;re saving {formatMoney(totalSavings)} on this order
                  </p>
                )}

                {/* Delivery Estimate Pill */}
                <div className="mb-4 flex items-center gap-2 rounded-[6px] border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-[13px] text-white/85">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4 shrink-0 text-[#E6D3A8]" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="1.5" />
                    <path d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                  <span>
                    Arrives <DeliveryDateText />
                  </span>
                </div>

                <Link
                  href={ROUTES.checkout}
                  className="flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] bg-[#E6D3A8] px-5 font-sans text-[15px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] transition hover:bg-[#d8c18b]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} className="size-4" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  <span>SECURE CHECKOUT</span>
                </Link>

                {/* Payment Badges */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                  {PAYMENT_BADGES.map((badge) => (
                    <span
                      key={badge.label}
                      className={`inline-flex h-[20px] items-center justify-center rounded-[3px] px-1.5 text-[8.5px] font-bold tracking-[0.03em] ${badge.bg} ${badge.text}`}
                    >
                      {badge.label}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>

      {filled && showBar && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 items-center gap-2 bg-[#0a173e] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] text-white shadow-[0_-4px_20px_#0002] lg:hidden">
          <div>
            <p className="text-xs font-bold tracking-widest">TOTAL</p>
            <p className="font-serif text-lg">{formatMoney(subtotal)}</p>
            {totalSavings > 0 && <p className="text-xs text-[#bfe6cc]">You save {formatMoney(totalSavings)}</p>}
          </div>
          <Link href={ROUTES.checkout} className="grid h-11 place-items-center rounded-md bg-[#e6d3a8] text-sm font-bold tracking-widest text-[#0a173e]">CHECKOUT</Link>
        </div>
      )}

      {/* Below-cart Best Sellers */}
      <BestSellerSection />

      {/* Change Options Modal */}
      {editingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Change options"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingItem(null);
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4"
        >
          <div className="relative max-h-[90dvh] w-full max-w-[520px] overflow-y-auto rounded-[16px] bg-white p-6 text-[#0A173E] shadow-2xl sm:p-7">
            <button
              type="button"
              aria-label="Close change options"
              onClick={() => setEditingItem(null)}
              className="absolute right-4 top-3.5 grid size-8 cursor-pointer place-items-center rounded-full text-[24px] leading-none text-[#4A5168] hover:bg-[#F3EFE6]"
            >
              ×
            </button>

            {/* Header */}
            <div className="mb-5 flex items-center gap-4 border-b border-[#EFE6D2] pb-4 pr-8">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-[8px] bg-[#FBF8F1]">
                <Image
                  src={editingItem.image ?? "/images/products/fine-jewelry/delorenth/yellow.jpg"}
                  alt={editingItem.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#8A6A35]">
                  CHANGE OPTIONS
                </p>
                <h2 className="font-sans text-[16px] font-semibold text-[#0A173E]">
                  {editingItem.name}
                </h2>
                <p className="font-[family-name:var(--font-cormorant)] text-[16px] font-bold text-[#0A173E] lining-nums">
                  {formatMoney(editingItem.price)}
                </p>
              </div>
            </div>

            {/* Carat Weight */}
            <div className="mb-5">
              <p className="mb-2 text-[13.5px] font-semibold">
                Carat Weight: <span className="font-normal text-[#6B7280]">{editCarat}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {CARAT_OPTIONS.map((ct) => (
                  <button
                    key={ct}
                    type="button"
                    aria-pressed={editCarat === ct}
                    onClick={() => setEditCarat(ct)}
                    className={`min-w-[44px] cursor-pointer rounded-[6px] border px-2.5 py-2 text-[12.5px] font-medium transition ${
                      editCarat === ct
                        ? "border-[1.5px] border-[#0A173E] bg-[#FBF8F1] text-[#0A173E]"
                        : "border-[#E7E3D8] bg-white text-[#4A5168] hover:border-[#0A173E]"
                    }`}
                  >
                    {ct}
                  </button>
                ))}
              </div>
            </div>

            {/* Metal Type */}
            <div className="mb-5">
              <p className="mb-2 text-[13.5px] font-semibold">
                Metal Type: <span className="font-normal text-[#6B7280]">{editMetal}</span>
              </p>
              <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
                {METAL_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={editMetal === m}
                    onClick={() => setEditMetal(m)}
                    className={`flex size-[68px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-[8px] border text-[10px] transition ${
                      editMetal === m
                        ? "border-[1.5px] border-[#0A173E] bg-[#FBF8F1]"
                        : "border-[#E7E3D8] bg-white hover:border-[#0A173E]"
                    }`}
                  >
                    <Image
                      src={`/icons/metal-types/${m.toLowerCase().replaceAll(" ", "-")}.svg`}
                      alt=""
                      width={28}
                      height={28}
                    />
                    <span>{m.replace(/^\d+K /, "")}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Ring Size */}
            <div className="mb-5">
              <label htmlFor="edit-ring-size" className="mb-2 block text-[13.5px] font-semibold">
                Ring Size:
              </label>
              <select
                id="edit-ring-size"
                value={editSize}
                onChange={(e) => setEditSize(e.target.value)}
                className="h-11 w-full cursor-pointer rounded-[8px] border border-[#E7E3D8] bg-white px-3.5 text-[14px] text-[#0A173E] outline-none focus:border-[#0A173E]"
              >
                {RING_SIZES.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>
            </div>

            {/* Engraving */}
            <details className="group mb-6 rounded-[8px] border border-[#EFE6D2] bg-[#FAF8F3] p-3">
              <summary className="flex cursor-pointer justify-between text-[13.5px] font-medium">
                Add Engraving
                <span className="transition-transform group-open:rotate-45">+</span>
              </summary>
              <input
                type="text"
                value={editEngraving}
                onChange={(e) => setEditEngraving(e.target.value)}
                placeholder="Enter your engraving"
                className="mt-2.5 w-full rounded-[6px] border border-[#E7E3D8] bg-white px-3 py-2 text-[13.5px] outline-none focus:border-[#0A173E]"
              />
            </details>

            <button
              type="button"
              onClick={saveOptions}
              className="h-[48px] w-full cursor-pointer rounded-[6px] bg-[#0A173E] font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#13224F]"
            >
              SAVE CHANGES
            </button>

            <p className="mt-3 text-center font-[family-name:var(--font-afacad)] text-[13.5px] text-[#4A5168]">
              Not sure of your size?{" "}
              <Link href={ROUTES.contact} className="font-semibold text-[#0A173E] underline underline-offset-2">
                Ask us
              </Link>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
