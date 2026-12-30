"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/hooks/useAuth";
import { deleteAccount, updateAccountPassword } from "@/lib/api/auth";
import { useWishlist } from "@/lib/wishlist";
import { orderStages } from "@/lib/orderHistory";
import { updateAccount, type Session, type AccountData } from "@/lib/accountData";
import { validPhone } from "@/lib/accountValidation";
import { useAccountData } from "@/hooks/useAccountData";

type AccountTab = "account" | "addresses" | "inquiries" | "orders" | "wishlist" | "settings";

const tabs: { id: AccountTab; label: string }[] = [
  { id: "account", label: "My Account" },
  { id: "addresses", label: "My Addresses" },
  { id: "inquiries", label: "My Inquiry" },
  { id: "orders", label: "My Orders" },
  { id: "wishlist", label: "My Wishlist" },
  { id: "settings", label: "Settings" },
];

export default function ProfilePage() {
  const { user, token, openModal, logout } = useAuth();
  const { data, error } = useAccountData();
  if (!token || !user) {
    return (
      <div className="w-full bg-white">
        <section className="mx-auto flex min-h-[55vh] max-w-[760px] flex-col items-center justify-center px-5 text-center">
          <p className="font-serif text-3xl text-[#0A173E]">Your Luxonz account</p>
          <p className="mt-3 text-sm text-[#777d8a]">Sign in or create an account to view your profile.</p>
          <button onClick={() => openModal("login")} className="mt-6 bg-[#0A173E] px-8 py-3 text-sm font-semibold text-white">SIGN IN</button>
        </section>
      </div>
    );
  }

  if (!data) return <div className="p-12 text-center" role="status">
    {error || "Loading your account..."}
    {error && <button className="ml-3 underline" onClick={logout}>Sign out</button>}
  </div>;
  return <Profile key={user.id} session={{ user: data.user, token }} data={data} />;
}

function Profile({ session, data }: { session: Session; data: AccountData }) {
  const router = useRouter();
  const { user } = session;
  const { addresses, orders } = data;
  const { setSession, logout } = useAuth();
  const wishlist = useWishlist();
  const [tab, setTab] = useState<AccountTab>(() => {
    const requested = new URLSearchParams(window.location.search).get("tab");
    return tabs.find(item => item.id === requested)?.id ?? "account";
  });
  const [profile, setProfile] = useState({ firstName: user.firstName, lastName: user.lastName, dateOfBirth: user.dateOfBirth ?? "", gender: user.gender ?? "", relationshipStatus: user.relationshipStatus ?? "", phone: user.phone ?? "" });
  const [addressOpen, setAddressOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [address, setAddress] = useState({ name: "", phone: "", line1: "", line2: "", city: "", region: "", postalCode: "", country: "" });

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile.firstName.trim() || !profile.lastName.trim()) return setMessage("Enter your first and last name.");
    if (profile.phone.trim() && !validPhone(profile.phone)) return setMessage("Enter a valid mobile number.");
    const updatedUser = { ...user, ...profile, firstName: profile.firstName.trim(), lastName: profile.lastName.trim(), phone: profile.phone.trim() };
    try {
      await updateAccount(session, () => ({ user: updatedUser }));
      setSession(updatedUser, session.token);
      setMessage("Your account details have been saved.");
    } catch {
      setMessage("Could not save your profile. Please try again.");
    }
  }

  async function saveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Object.entries(address).some(([key, value]) => key !== "line2" && !value.trim())) return setMessage("Complete the required address fields.");
    if (!validPhone(address.phone)) return setMessage("Enter a valid phone number.");
    try {
      const entry = { ...address, id: crypto.randomUUID() };
      await updateAccount(session, current => ({ addresses: [...current.addresses, entry] }));
      setAddress({ name: "", phone: "", line1: "", line2: "", city: "", region: "", postalCode: "", country: "" });
      setAddressOpen(false);
      setMessage("Address saved.");
    } catch {
      setMessage("Could not save the address. Please try again.");
    }
  }

  async function removeAddress(id: string) {
    try {
      await updateAccount(session, current => ({ addresses: current.addresses.filter(item => item.id !== id) }));
      setMessage("Address removed.");
    } catch {
      setMessage("Could not remove the address. Please try again.");
    }
  }

  const inputClass = "mt-2 h-12 w-full border border-[#dedbd7] bg-white px-4 text-sm text-[#0A173E] outline-none focus:border-[#0A173E]";
  const field = (label: string, key: keyof typeof profile, type = "text") => (
    <label className="block text-[13px] font-medium text-[#111827]" key={key}>
      {label}
      <input className={inputClass} type={type} value={profile[key]} onChange={(event) => setProfile({ ...profile, [key]: event.target.value })} />
    </label>
  );

  return (
    <div className="w-full bg-white">
      <main className="mx-auto w-full max-w-[1320px] px-4 pb-16 pt-7 text-[#0A173E] sm:px-5 sm:pt-10 md:px-10 md:pb-20 md:pt-12 lg:px-14">
            <div className="border-b border-[#eeeae5] pb-5 md:pb-8">
        <p className="text-xs font-medium tracking-[0.08em] text-[#a39a91] md:text-sm">WELCOME BACK</p>
        <h1 className="mt-1 font-serif text-[27px] leading-tight md:text-4xl">Good afternoon, {user.firstName}</h1>
      </div>
      <div className="mt-5 grid gap-5 md:mt-10 md:grid-cols-[280px_1fr] md:gap-10">
        <div className="min-w-0">
          <nav aria-label="Account sections" className="flex w-full snap-x gap-1 overflow-x-auto border border-[#e8e5e1] bg-[#f6f4f1] p-1 [scrollbar-width:none] md:flex-col md:gap-0 md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:pr-0 md:border-r md:border-[#e8e5e1]">
            {tabs.map((item) => (
              <button key={item.id} onClick={() => { window.history.replaceState(null, "", "?tab=" + item.id); setTab(item.id); setMessage(""); }} className={`shrink-0 snap-start whitespace-nowrap border border-[#e8e5e1] px-3 py-3 text-left font-sans text-[13px] transition-colors md:w-full md:border-0 md:border-l-[3px] md:px-5 md:py-4 md:font-serif md:text-[16px] ${tab === item.id ? "border-[#0A173E] bg-[#0A173E] font-semibold text-white md:border-[#aa9a8f] md:bg-[#f5f4f3] md:font-normal md:text-[#74675e]" : "bg-white text-[#0A173E] hover:bg-[#faf9f8] md:border-transparent md:text-[#0A173E]"}`}>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-3 flex items-center justify-between border-b border-[#e8e5e1] px-1 pb-3 md:mt-5 md:flex-col md:items-start md:gap-1 md:border-t md:px-0 md:pt-5">
            <button onClick={async () => { await logout(); setTab("account"); }} className="border border-[#dedbd7] bg-[#f5f5f5] px-3 py-2 text-[11px] font-medium tracking-[0.08em] text-[#726d69] md:border-0 md:bg-transparent md:px-5 md:py-4 md:font-serif md:text-[16px] md:tracking-normal md:text-[#0A173E]">↪ LOG OUT</button>
            <button onClick={async () => { if (!window.confirm("Delete your Luxonz account and saved browser data?")) return; try { await deleteAccount(session); } catch { setMessage("Unable to delete account."); return; } await logout(); router.replace("/"); }} className="px-2 py-2 text-[11px] font-semibold tracking-[0.06em] text-[#d14d56] md:px-5 md:py-4 md:text-left md:text-[16px] md:font-serif md:font-normal md:tracking-normal md:text-[#0A173E]">DELETE ACCOUNT</button>
          </div>
        </div>
        <section className="min-w-0">
          {tab === "account" && <>
            <h2 className="font-serif text-4xl">Account Settings</h2>
            <p className="mt-2 text-[#92939a]">Update your personal information and contact details.</p>
            <form onSubmit={saveProfile} className="mt-6 grid max-w-[800px] gap-x-8 gap-y-4 sm:mt-10 sm:grid-cols-2 sm:gap-y-6">
              {field("First Name", "firstName")}
              {field("Last Name", "lastName")}
              {field("Date of Birth", "dateOfBirth", "date")}
              <label className="block text-[13px] font-medium">Gender<select className={inputClass} value={profile.gender} onChange={(event) => setProfile({ ...profile, gender: event.target.value })}><option value="">Select</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label>
              <label className="block text-[13px] font-medium">Relationship Status<select className={inputClass} value={profile.relationshipStatus} onChange={(event) => setProfile({ ...profile, relationshipStatus: event.target.value })}><option value="">Select</option><option>Single</option><option>In a relationship</option><option>Married</option></select></label>
              <label className="block text-[13px] font-medium sm:col-span-2">Email Address<input className={inputClass} type="email" value={user.email} readOnly /></label>
              {field("Mobile Number", "phone")}
              <div className="sm:col-span-2"><button className="border border-[#a8a6a3] px-8 py-3 text-sm text-[#777] hover:border-[#0A173E] hover:text-[#0A173E]">Save Changes</button></div>
            </form>
          </>}

          {tab === "addresses" && <>
            <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="font-serif text-4xl">My Addresses</h2><p className="mt-2 text-[#92939a]">Manage your shipping and billing addresses.</p></div><button onClick={() => setAddressOpen(true)} className="border border-[#dedbd7] px-5 py-3">＋ Add New Address</button></div>
            {addressOpen && <form onSubmit={saveAddress} className="mt-8 grid gap-4 border border-[#e7e2dc] p-6 sm:grid-cols-2">{(["name","phone","line1","line2","city","region","postalCode","country"] as const).map((key) => <label className="text-sm capitalize" key={key}>{key === "line1" ? "Address line" : key === "postalCode" ? "Postal code" : key}<input required={key !== "line2"} className={inputClass} value={address[key]} onChange={(event) => setAddress({ ...address, [key]: event.target.value })} /></label>)}<div className="flex gap-3 sm:col-span-2"><button className="bg-[#0A173E] px-6 py-3 text-sm text-white">Save Address</button><button type="button" onClick={() => setAddressOpen(false)} className="border px-6 py-3 text-sm">Cancel</button></div></form>}
            {addresses.length ? <div className="mt-8 grid gap-4 sm:grid-cols-2">{addresses.map((item) => <article className="border border-[#e7e2dc] p-5" key={item.id}><strong>{item.name}</strong><p className="mt-2 text-sm leading-6 text-[#555]">{item.line1}{item.line2 && <><br />{item.line2}</>}<br />{item.city}, {item.region} {item.postalCode}<br />{item.country}<br />{item.phone}</p><button onClick={() => removeAddress(item.id)} className="mt-4 text-sm underline">Remove</button></article>)}</div> : !addressOpen && <div className="mt-16 grid min-h-52 place-items-center border border-dashed border-[#0A173E]/40 text-center"><p className="font-serif text-xl text-[#aaa19c]">No addresses found<br /><span className="mt-2 block font-sans text-xs tracking-[0.15em]">ADD A NEW ADDRESS TO GET STARTED</span></p></div>}
          </>}

          {tab === "orders" && <>
            <h2 className="font-serif text-4xl">My Orders</h2>
            <p className="mt-2 text-[#92939a]">Track your recent and past orders.</p>
            {orders.length === 0 ? <div className="mt-20 grid min-h-56 place-items-center border border-dashed border-[#0A173E]/40 px-5 text-center"><div><p className="font-serif text-xl text-[#aaa19c]">You haven’t placed any orders yet.</p><Link href="/collections/engagement-rings" className="mt-5 inline-block border-b border-[#342c28] pb-1 text-sm font-semibold tracking-[0.12em]">EXPLORE COLLECTION</Link></div></div> : (
              <div className="mt-7 space-y-4">
                {orders.map((order) => <article key={order.id} className="border border-[#e7e2dc] bg-white p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eeeae5] pb-3">
                    <div><p className="font-semibold text-[#0A173E]">Order {order.id}</p><p className="mt-1 text-xs text-[#92939a]">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p></div>
                    <span className="rounded-full bg-[#fbf4e4] px-3 py-1 text-xs font-medium text-[#8a6a35]">{order.status}</span>
                  </div>
                  {order.status === "Pending payment" ? (
                    <p className="mt-3 text-xs text-[#64594e]">Preview only. No payment has been taken.</p>
                  ) : (
                    <ol aria-label="Order progress" className="mt-4 flex gap-2 text-xs">
                      {orderStages.map((stage, index) => (
                        <li key={stage} aria-current={stage === order.status ? "step" : undefined}
                          className={"flex-1 border-t-2 pt-2 " + (index <= orderStages.findIndex(value => value === order.status) ? "border-[#0A173E] text-[#0A173E]" : "border-stone-200 text-stone-500")}>
                          {stage}
                        </li>
                      ))}
                    </ol>
                  )}
                  <div className="divide-y divide-[#eeeae5]">
                    {order.items.map((item, index) => <div key={`${order.id}-${item.id}-${index}`} className="flex items-center gap-3 py-3">
                      {item.image && <div className="relative size-14 shrink-0 overflow-hidden rounded bg-[#f4f1eb]"><Image src={item.image} alt="" fill sizes="56px" className="object-cover" /></div>}
                      <div className="min-w-0 flex-1"><p className="text-sm font-medium text-[#0A173E]">{item.name}</p><p className="mt-1 text-xs text-[#777d8a]">{[item.carat, item.metal, item.eternity, item.engraving, item.size && `Size ${item.size}`, `Qty ${item.quantity}`].filter(Boolean).join(" · ")}</p></div>
                      <p className="font-serif text-sm text-[#0A173E]">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    </div>)}
                  </div>
                  {!!order.packaging && <p className="mb-2 text-sm">Gift packaging &#8377;{order.packaging.toLocaleString("en-IN")}</p>}
                  <div className="flex flex-wrap justify-between gap-2 break-all border-t border-[#eeeae5] pt-3 text-sm"><span className="text-[#777d8a]">Total · {order.email}</span><strong className="text-[#0A173E]">₹{order.total.toLocaleString("en-IN")}</strong></div>
                </article>)}
              </div>
            )}
          </>}

          {tab === "inquiries" && <><h2 className="font-serif text-4xl">My Order Inquiry</h2><p className="mt-2 text-[#92939a]">Track your recent and past inquiries.</p><div className="mt-20 grid min-h-56 place-items-center border border-dashed border-[#0A173E]/40 text-center"><div><p className="font-serif text-xl text-[#aaa19c]">You haven’t submitted any inquiries yet.</p><Link href="/collections/engagement-rings" className="mt-5 inline-block border-b border-[#342c28] pb-1 text-sm font-semibold tracking-[0.12em]">EXPLORE COLLECTION</Link></div></div></>}

          {tab === "wishlist" && (!wishlist.ready ? (
            <div className="grid min-h-[360px] place-items-center bg-[#f4f1eb] text-sm text-[#777d8a]">Loading your wishlist…</div>
          ) : wishlist.items.length === 0 ? (
            <div className="grid min-h-[400px] place-items-center bg-[#f4f1eb] px-6 text-center md:min-h-[360px]"><div><h2 className="font-serif text-4xl">Your wishlist is empty</h2><p className="mx-auto mt-4 max-w-md leading-6 text-[#92939a]">Looks like you haven’t added any products to your wishlist yet. Explore our collections to find something you love.</p><Link href="/collections/engagement-rings" className="mt-6 inline-block border-b border-[#342c28] pb-1 text-sm font-semibold tracking-[0.12em]">EXPLORE COLLECTION</Link></div></div>
          ) : (
            <div>
              <div className="mb-5 flex items-end justify-between gap-3"><div><h2 className="font-serif text-3xl text-[#0A173E]">My Wishlist</h2><p className="mt-1 text-sm text-[#92939a]">{wishlist.count} saved {wishlist.count === 1 ? "piece" : "pieces"}</p></div><Link href="/wishlist" className="text-sm text-[#0A173E] underline underline-offset-4">View all</Link></div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {wishlist.items.map((item) => (
                  <article key={item.id} className="min-w-0">
                    <div className="relative aspect-square overflow-hidden rounded-md bg-[#f4f1eb]">
                      <Link href={item.href} aria-label={`View ${item.name}`} className="absolute inset-0">
                        <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 45vw, 25vw" className="object-cover" />
                      </Link>
                      <button type="button" onClick={() => wishlist.remove(item.id)} aria-label={`Remove ${item.name} from wishlist`} className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white text-[#0A173E] shadow-sm">×</button>
                    </div>
                    <Link href={item.href} className="mt-2 block text-sm leading-5 text-[#0A173E] hover:underline">{item.name}</Link>
                    {item.priceLabel && <p className="mt-1 font-serif text-base text-[#0A173E]">{item.priceLabel}</p>}
                  </article>
                ))}
              </div>
            </div>
          ))}

          {tab === "settings" && <><h2 className="font-serif text-4xl">Settings</h2><p className="mt-2 text-[#92939a]">Change your password and manage account security.</p>            <form onSubmit={async (event) => {
              event.preventDefault();
              setMessage("");
              if (passwordForm.next.length < 8) { setMessage("New password must be at least 8 characters long."); return; }
              if (passwordForm.next !== passwordForm.confirm) { setMessage("New password and confirmation do not match."); return; }
              try {
                const token = await updateAccountPassword(session, passwordForm.current, passwordForm.next);
                setSession(user, token);
                setPasswordForm({ current: "", next: "", confirm: "" });
                setMessage("Your password has been updated.");
              } catch (error) {
                setMessage(error instanceof Error ? error.message : "Unable to update your password.");
              }
            }} className="mt-8 max-w-[600px] space-y-5">
              {(["current", "next", "confirm"] as const).map((key) => (
                <label key={key} className="block text-[13px] font-medium text-[#111827]">
                  {key === "current" ? "Current Password" : key === "next" ? "New Password" : "Confirm Password"}
                  <input required minLength={key === "current" ? undefined : 8} type="password" autoComplete={key === "current" ? "current-password" : "new-password"} value={passwordForm[key]} onChange={(event) => setPasswordForm({ ...passwordForm, [key]: event.target.value })} placeholder={key === "current" ? "Current Password" : key === "next" ? "New Password" : "Confirm Password"} className={inputClass} />
                </label>
              ))}
              <div className="border-t border-[#eeeae5] pt-5">
                <button className="h-12 w-full bg-[#392e2b] text-sm font-semibold text-white sm:max-w-[600px]">Update Password</button>
              </div>
            </form></>}
          {message && <p role="status" className="mt-6 text-sm text-[#526b42]">{message}</p>}
        </section>
      </div>
      </main>
    </div>
  );
}
