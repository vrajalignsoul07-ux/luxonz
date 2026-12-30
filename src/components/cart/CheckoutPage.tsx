"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import AuthModal from "@/components/auth/AuthModal";
import { CartIcon, ChevronDownIcon } from "@/components/layout/HeaderIcons";
import { ALL_COUNTRIES_SORTED } from "@/config/currencies.config";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { GIFT_PACKAGING_PRICE, useCart } from "@/lib/useCart";
import { useAccountData } from "@/hooks/useAccountData";
import { validEmail, validPhone } from "@/lib/accountValidation";
import type { Address as SavedAddress } from "@/lib/accountData";
import { savePreviewOrder } from "@/lib/orderHistory";

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const states = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];
const field = "min-h-11 w-full min-w-0 rounded-[10px] border border-black/15 bg-white px-3 text-sm outline-none focus:border-[#0a173e] focus:ring-1 focus:ring-[#0a173e]";
const heading = "text-[19px] font-semibold tracking-tight";

function Address({ billing = false, saved }: { billing?: boolean; saved?: SavedAddress }) {
  const initial = ALL_COUNTRIES_SORTED.find(option =>
    [option.country, option.iso2].some(value => value.toLowerCase() === saved?.country.trim().toLowerCase())
  );
  const [country, setCountry] = useState(initial?.iso2 ?? (saved ? "" : "IN"));
  const names = saved?.name.trim().split(/\s+/);

  const { user } = useAuth();
  const prefix = billing ? "billing " : "shipping ";
  const india = country === "IN";
  return (
    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
      <label className="relative col-span-full">
        <span className="absolute top-1 left-3 text-[11px] text-neutral-500">Country/Region</span>
        <select required value={country} onChange={e => setCountry(e.target.value)} className={field + " pt-3"} autoComplete={prefix + "country"}>
          {!country && <option value="">Select country</option>}
          {ALL_COUNTRIES_SORTED.map(option => <option key={option.value} value={option.iso2}>{option.country}</option>)}
        </select>
      </label>
      <input className={field} aria-label="First name" placeholder="First name" defaultValue={names?.[0] ?? user?.firstName} autoComplete={prefix + "given-name"} required />
      <input className={field} aria-label="Last name" placeholder="Last name" defaultValue={names ? names.slice(1).join(" ") : user?.lastName} autoComplete={prefix + "family-name"} required />
      <input className={field + " col-span-full"} aria-label="Company" placeholder="Company (optional)" autoComplete={prefix + "organization"} />
      <input className={field + " col-span-full"} defaultValue={saved?.line1} aria-label="Address" placeholder="Address" autoComplete={prefix + "address-line1"} required />
      <input className={field + " col-span-full"} defaultValue={saved?.line2} aria-label="Apartment" placeholder="Apartment, suite, etc. (optional)" autoComplete={prefix + "address-line2"} />
      <input className={field} defaultValue={saved?.city} aria-label="City" placeholder="City" autoComplete={prefix + "address-level2"} required />
      {india ? (
        <label className="relative">
          <span className="absolute top-1 left-3 text-[11px] text-neutral-500">State</span>
          <select className={field + " pt-3"} defaultValue={states.find(state => state.toLowerCase() === saved?.region.trim().toLowerCase()) ?? ""} autoComplete={prefix + "address-level1"} required>
            <option value="" disabled>Select state</option>
            {states.map(state => <option key={state}>{state}</option>)}
          </select>
        </label>
      ) : <input className={field} defaultValue={saved?.region} aria-label="State or province" placeholder="State or province" autoComplete={prefix + "address-level1"} />}
      <input className={field} defaultValue={saved?.postalCode} aria-label="Postal code" placeholder={india ? "PIN code" : "Postal code"} autoComplete={prefix + "postal-code"} inputMode={india ? "numeric" : "text"} pattern={india ? "[1-9][0-9]{5}" : undefined} required />
      <input className={field} type="tel" aria-label="Phone" placeholder="Phone" defaultValue={saved?.phone ?? user?.phone} autoComplete={prefix + "tel"} required />
    </div>
  );
}

export default function CheckoutPage() {
  const { user } = useAuth();
  return <Checkout key={user?.id ?? "guest"} />;
}

function Checkout() {
  const { data } = useAccountData();
  const [selected, setSelected] = useState("");
  const saved = data?.addresses.find(item => item.id === selected);
  const [saving, setSaving] = useState(false);
  const { ready, items, totalCount, subtotal, giftPackaging, giftNote, discountCode, updateOptions } = useCart();
  const { user, token } = useAuth();
  const [auth, setAuth] = useState(false);
  const [sameAddress, setSameAddress] = useState(true);
  const [addressReady, setAddressReady] = useState(false);
  const [previewOrderSaved, setPreviewOrderSaved] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState("");
  const total = money.format(subtotal);
  async function handlePreviewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCheckoutNotice("");
    if (!user || !token) {
      setAuth(true);
      setCheckoutNotice("Sign in to save this preview order to your account.");
      return;
    }
    if (!items.length || saving || previewOrderSaved) return;
    const form = event.currentTarget;
    const contact = String(new FormData(form).get("contact") ?? "");
    if (!validEmail(contact) && !validPhone(contact)) return setCheckoutNotice("Enter a valid email address or mobile number.");
    for (const input of form.querySelectorAll<HTMLInputElement>("input:required")) {
      if (!input.value.trim() || (input.type === "tel" && !validPhone(input.value))) {
        input.focus();
        setCheckoutNotice(input.type === "tel" ? "Enter a valid phone number." : "Complete all required fields.");
        return;
      }
    }
    setSaving(true);
    try {
      await savePreviewOrder({ user, token }, subtotal, items);
      setPreviewOrderSaved(true);
      setCheckoutNotice("Preview saved. Payment was not processed.");
    } catch {
      setCheckoutNotice("Unable to save this preview. Please sign in again and retry.");
    } finally {
      setSaving(false);
    }
  }
  const summary = (
    <div className="space-y-4 py-5 text-sm">
      {items.map(item => (
        <div key={item.id} className="flex items-center gap-3">
          <div className="relative size-14 shrink-0 rounded-lg border border-black/10 bg-white">
            {item.image && <Image src={item.image} alt="" fill sizes="56px" className="rounded-lg object-cover" />}
            <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-neutral-600 text-xs text-white">{item.quantity}</span>
          </div>
          <div className="min-w-0 flex-1 break-words">
            <p className="font-semibold">{item.name}</p>
            <p className="text-xs text-neutral-600">{[item.carat && item.carat + " ct", item.metal, item.size && "Size " + item.size, item.eternity, item.engraving].filter(Boolean).join(" / ")}</p>
          </div>
          {money.format(item.price * item.quantity)}
        </div>
      ))}
      {giftPackaging && <p className="flex justify-between">Gift Packaging <span>{money.format(GIFT_PACKAGING_PRICE)}</span></p>}
      {giftNote && <p className="break-words">Gift note: {giftNote}</p>}
      <p className="flex justify-between">Subtotal <span>{total}</span></p>
      <p className="flex justify-between">Shipping <span>Free, insured</span></p>
      <p className="flex justify-between text-lg font-bold">Total <span>{total}</span></p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fff9e2] font-[Arial,sans-serif] text-sm text-[#202020] accent-[#06193d] [&_button:enabled]:cursor-pointer">
      <header className="relative mx-auto flex h-[78px] max-w-[1100px] items-center justify-center text-[#0a173e]">
        <Link href={ROUTES.home} className="font-serif text-[34px] tracking-[0.12em]">LUXONZ</Link>
        <Link href={ROUTES.cart} aria-label="Return to cart" className="absolute right-1 grid size-11 place-items-center"><CartIcon className="size-6" /></Link>
      </header>
      {!ready ? <p role="status" className="p-6 text-center">Loading your bag...</p> : !items.length ? (
        <div className="p-10 text-center">Your bag is empty. <Link className="underline" href={ROUTES.shop}>Continue shopping</Link></div>
      ) : (
        <div className="mx-auto grid max-w-[1100px] lg:grid-cols-[1.15fr_1fr]">
          <details className="group bg-[#fff2b9] px-4 lg:hidden">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
              Order summary <ChevronDownIcon className="size-3 group-open:rotate-180" /><strong className="ml-auto text-base">{total}</strong>
            </summary>
            {summary}
          </details>
          <form className="mx-auto w-full min-w-0 max-w-[580px] px-4 pt-5 pb-10 lg:px-9" onSubmit={handlePreviewOrder}>
            <p className="text-center text-neutral-600">Express checkout</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button type="button" disabled aria-label="Shop Pay checkout unavailable" className="h-11 rounded-xl bg-[#592ff5] text-xl font-bold tracking-tight text-white disabled:cursor-not-allowed">shop <span className="rounded bg-white px-1 text-sm text-[#592ff5]">Pay</span></button>
                <button type="button" disabled aria-label="Google Pay checkout unavailable" className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-black text-white disabled:cursor-not-allowed">
                  <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.8Z"/>
                    <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44Z"/>
                    <path fill="#FBBC05" d="M12.6 27.8a12 12 0 0 1 0-7.6V15H5.8a20 20 0 0 0 0 18l6.8-5.2Z"/>
                    <path fill="#EA4335" d="M24 11.8c3 0 5.7 1 7.8 3l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4Z"/>
                  </svg>
                  <span className="font-[Arial,sans-serif] text-[20px] font-medium tracking-tight">Pay</span>
                </button>
              </div>
            <div className="my-4 flex items-center gap-3 text-xs text-neutral-600 before:h-px before:flex-1 before:bg-black/10 after:h-px after:flex-1 after:bg-black/10">OR</div>
            <div className="flex items-center justify-between">
              <h1 className={heading}>Contact</h1>
              {!user && <button type="button" onClick={() => setAuth(true)}>Sign in</button>}
            </div>
            <input key={user?.email} defaultValue={user?.email} className={field + " mt-2.5"} name="contact" aria-label="Email or mobile phone number" placeholder="Email or mobile phone number" autoComplete="email" required />
            <label className="mt-2 flex items-center gap-2"><input type="checkbox" className="size-4" />Email me with news and offers</label>
            <fieldset className="mt-7 min-w-0" onChange={e => setAddressReady(!e.currentTarget.querySelector(":invalid"))}>
              <legend className={heading}>Delivery</legend>
              {!!data?.addresses.length && (
                <select className={field + " mt-3"} aria-label="Saved shipping address" value={saved?.id ?? ""}
                  onChange={event => setSelected(event.target.value)}>
                  <option value="">Enter a new shipping address</option>
                  {data.addresses.map(item => <option key={item.id} value={item.id}>{item.name}, {item.line1}, {item.city}</option>)}
                </select>
              )}
              <Address key={saved?.id ?? "manual"} saved={saved} />
            </fieldset>
            <label className="mt-3 flex items-center gap-2"><input type="checkbox" className="size-4" />Text me with news and offers</label>
            <h2 className="mt-5 text-base font-semibold">Shipping method</h2>
            <p className="mt-2 rounded-xl bg-[#fff2b9] p-4 text-neutral-600" aria-live="polite">{addressReady ? "Free insured shipping" : "Enter your shipping address to view available shipping methods."}</p>
            <div className="mt-7 flex items-center justify-between">
              <h2 className={heading}>Pay with credit card</h2>
              <div className="flex gap-1 text-[10px] font-bold text-white"><span className="bg-blue-800 p-1">VISA</span><span className="rounded bg-black px-1 text-sm text-red-500">&#9679;<span className="-ml-1 text-orange-400">&#9679;</span></span><span className="bg-sky-600 p-1">AMEX</span></div>
            </div>
            <p className="mt-1 text-sm text-neutral-600">Preview only. Card and express payments are unavailable. Saved preview orders remain pending payment.</p>
            <fieldset disabled className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {["Card number", "Expiration date (MM / YY)", "Security code", "Name on card"].map((label, i) => (
                <input key={label} className={field + (i === 0 || i === 3 ? " col-span-full" : "")} placeholder={label} aria-label={label} autoComplete="off" />
              ))}
            </fieldset>
            <label className="mt-3 flex items-center gap-2"><input type="checkbox" className="size-4" checked={sameAddress} onChange={event => setSameAddress(event.target.checked)} />Use shipping address as billing address</label>
            {!sameAddress && <fieldset className="mt-5 min-w-0"><legend className={heading}>Billing address</legend><Address billing /></fieldset>}
            <details className="mt-7">
              <summary className="w-fit cursor-pointer list-none rounded-xl border border-black/15 px-3 py-2 font-medium">+ Add discount</summary>
              <input aria-label="Discount code" placeholder="Discount code" className={field + " mt-2"} value={discountCode} onChange={e => updateOptions({ discountCode: e.target.value })} />
              <p className="mt-1 text-xs">Discount validation is unavailable in preview.</p>
            </details>
            <div className="my-4 flex items-center gap-3">
              {items[0].image && <Image src={items[0].image} alt="" width={40} height={40} className="rounded-lg" />}
              <div><strong className="text-lg">Total</strong><p>{totalCount} {totalCount === 1 ? "item" : "items"}</p></div>
              <strong className="ml-auto text-lg"><small className="mr-2 text-xs font-normal">INR</small>{total}</strong>
            </div>
            {checkoutNotice && <p role="status" className="mb-3 text-center text-sm text-[#0a173e]">{checkoutNotice} {previewOrderSaved && <Link className="underline" href="/profile?tab=orders">View My Orders</Link>}</p>}
            <button type="submit" disabled={previewOrderSaved || saving} className="h-11 w-full rounded-xl bg-[#06193d] text-base font-semibold text-white disabled:opacity-60">{previewOrderSaved ? "Preview order saved" : "Save preview order"}</button>
            <footer className="mt-8 flex gap-4 border-t border-black/10 pt-4">
              <Link href="/policies/terms-of-service">Terms and policies</Link>
              <Link href="/policies/privacy-policy">Privacy</Link>
            </footer>
          </form>
          <aside className="hidden bg-[#fff2b9] px-8 lg:block"><div className="sticky top-5">{summary}</div></aside>
        </div>
      )}
      <AuthModal open={auth} onClose={() => setAuth(false)} />
    </div>
  );
}
