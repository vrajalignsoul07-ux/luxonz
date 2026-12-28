"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

type CartItem = { href?: string; image?: string; id: string; name: string; price: number; carat: string; metal: string; size: string; engraving?: string; quantity: number };
const format = (amount: number) => `Rs. ${amount.toLocaleString("en-IN")}.00`;

function subscribe(callback: () => void) {
  window.addEventListener("luxonz:cart-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("luxonz:cart-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

export default function CartPage() {
  const stored = useSyncExternalStore(subscribe, () => localStorage.getItem("luxonz-cart") ?? "[]", () => null);
  const ready = stored !== null;
  let items: CartItem[] = [];
  try {
    const parsed = JSON.parse(stored ?? "[]");
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    items = [];
  }

  function save(next: CartItem[]) {
    localStorage.setItem("luxonz-cart", JSON.stringify(next));
    window.dispatchEvent(new Event("luxonz:cart-updated"));
  }

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  return <section className="mx-auto min-h-[55vh] max-w-[1250px] px-5 py-12 text-[#101b3f] sm:py-16">
    <div className="flex items-end justify-between border-b border-[#e5e0d5] pb-5"><div><p className="text-xs uppercase tracking-[.22em]">Your selections</p><h1 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl">Your Shopping Cart</h1></div><span className="pb-1 text-sm">{items.reduce((count, item) => count + item.quantity, 0)} items</span></div>
    {!ready ? <p className="py-12 text-center">Loading your bag…</p> : items.length === 0 ? <div className="py-16 text-center"><p className="font-[family-name:var(--font-cormorant)] text-3xl">Your cart is empty</p><p className="mt-2 text-sm text-[#6c7280]">Find a piece you love and it will be waiting here.</p><Link href="/collections/fine-jewelry" className="mt-7 inline-flex rounded-full bg-[#101b3f] px-7 py-3 text-sm text-white">Continue shopping</Link></div> : <div className="grid gap-10 py-8 lg:grid-cols-[1.55fr_.8fr]">
      <div className="divide-y divide-[#e5e0d5]">{items.map((item) => <article key={item.id} className="grid grid-cols-[100px_1fr] gap-4 py-5 first:pt-0 sm:grid-cols-[140px_1fr_auto]"><div className="relative aspect-square overflow-hidden rounded-xl bg-[#f5f4f1]"><Image src={item.image ?? "/images/products/fine-jewelry/delorenth/yellow.jpg"} alt={item.name} fill sizes="140px" className="object-cover" /></div><div><Link href={item.href ?? "/products/the-delorenth-3-ct-elongated-cushion-hidden-halo-thick-band-solitaire-ring"} className="font-[family-name:var(--font-cormorant)] text-2xl hover:underline">{item.name}</Link><p className="mt-1 text-sm text-[#656d7f]">{[item.carat && item.carat + " ct", item.metal, item.size && "Size " + item.size].filter(Boolean).join(" · ")}</p>{item.engraving && <p className="mt-1 text-sm text-[#656d7f]">Engraving: {item.engraving}</p>}<div className="mt-3 flex items-center gap-3"><label htmlFor={`qty-${item.id}`} className="text-xs">Qty</label><select id={`qty-${item.id}`} value={item.quantity} onChange={(event) => save(items.map((row) => row.id === item.id ? { ...row, quantity: Number(event.target.value) } : row))} className="rounded border border-[#d7d0c3] px-2 py-1 text-sm">{[1, 2, 3, 4, 5].map((qty) => <option key={qty}>{qty}</option>)}</select><button type="button" onClick={() => save(items.filter((row) => row.id !== item.id))} className="text-xs underline">Remove</button></div></div><p className="col-start-2 font-semibold sm:col-start-auto">{format(item.price * item.quantity)}</p></article>)}</div>
      <aside className="h-fit rounded-2xl bg-[#f7f6f3] p-6 sm:p-7"><h2 className="font-[family-name:var(--font-cormorant)] text-3xl">Order Summary</h2><div className="mt-5 flex justify-between border-b border-[#ded9cf] pb-4 text-sm"><span>Subtotal</span><span>{format(subtotal)}</span></div><p className="mt-4 text-xs leading-5 text-[#687083]">Shipping and taxes are calculated at checkout. Complimentary delivery is included.</p><button type="button" className="mt-6 min-h-12 w-full rounded-full bg-[#101b3f] px-5 font-semibold text-white">Proceed to checkout</button><Link href="/collections/fine-jewelry" className="mt-4 block text-center text-sm underline">Continue shopping</Link><div className="mt-6 border-t border-[#ded9cf] pt-5"><p className="text-sm font-semibold">Need help choosing?</p><p className="mt-1 text-xs leading-5 text-[#687083]">Our jewelry specialists are here to help with sizing, stones, and your order.</p><Link href="/contact-us" className="mt-2 inline-block text-sm underline">Contact us</Link></div></aside>
    </div>}
    <section className="mt-8 border-t border-[#e5e0d5] pt-8"><h2 className="text-center font-[family-name:var(--font-cormorant)] text-3xl">Compliments your order</h2><div className="mx-auto mt-5 max-w-3xl rounded-xl border border-[#e5e0d5] p-5 sm:flex sm:items-center sm:justify-between"><div><p className="font-semibold">Elegant gift packaging</p><p className="mt-1 text-sm text-[#687083]">A beautiful presentation for a moment worth remembering.</p></div><span className="mt-3 inline-block text-sm sm:mt-0">Included with your order</span></div></section>
  </section>;
}
