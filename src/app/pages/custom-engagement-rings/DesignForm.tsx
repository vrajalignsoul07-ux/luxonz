"use client";

import { useState, type FormEvent } from "react";

const field = "mt-1.5 block h-11 w-full rounded border border-[#d8dce6] bg-white px-3 text-[13.5px] font-normal tracking-normal placeholder:text-[#757575] focus:outline-dark";
const colors = ["#e2c275", "#ececec", "#e9b49d"];
const groups = [
  ["What would you like to design?", "Engagement Ring", "Wedding Band", "Earrings", "Pendant", "Other"],
  ["Stone Type", "Lab-Grown Diamond", "Natural Diamond", "Moissanite", "Gemstone", "Not sure"],
  ["Stone Shape", "Round", "Oval", "Pear", "Emerald", "Cushion", "Radiant", "Marquise", "Not sure"],
  ["Metal Type", "10K Gold", "14K Gold", "18K Gold", "Platinum", "Silver"],
  ["Gold Colour", "Yellow", "White", "Rose"],
];
const weights = ["Under 1 ct", "1 to 1.5 ct", "1.5 to 2 ct", "2 to 3 ct", "3 to 4 ct", "4 to 5 ct", "5 to 6 ct", "6 to 8 ct", "8 to 10 ct", "10 ct+", "Not sure"];
const sizes = ["Not sure", ...Array.from({ length: 20 }, (_, i) => String(3 + i / 2))];
const endpoint = process.env.NEXT_PUBLIC_DESIGN_REQUEST_URL;

function Choices({ group, preset = false }: { group: string[]; preset?: boolean }) {
  const [label, ...options] = group;
  const gold = label === "Gold Colour";
  return (
    <fieldset className="mb-[19px] min-w-0">
      <legend className="mb-2">{label} {gold && <small className="text-dark/60">(for gold only)</small>}</legend>
      <div className="flex flex-wrap gap-1.5 pr-1.5">
        {options.map((option, index) => (
          <label key={option} className="cursor-pointer">
            <input type="radio" name={label} value={option} defaultChecked={preset && index === 0} className="peer sr-only" />
            <span className="flex items-center gap-1.5 rounded border border-[#d8dce6] px-[13px] py-2 transition-colors hover:border-[#0a173e] peer-checked:border-[#0a173e] peer-checked:bg-[#0a173e] peer-checked:text-white peer-focus-visible:ring-2">
              {gold && <span className="size-3 rounded-full border border-black/10" style={{ backgroundColor: colors[index] }} />}
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function DesignForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!endpoint) {
      const text = Array.from(data, ([key, value]) => key + ": " + value).join("\n") +
        "\nAttachments to include: " + files.map((file) => file.name).join(", ");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
      link.download = "Luxonz-design.txt";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      setMessage("Design brief downloaded. Nothing was sent. Keep your photos and videos with the brief.");
      return;
    }
    files.forEach((file) => data.append("attachments", file));
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(endpoint, { method: "POST", body: data });
      if (!response.ok) throw new Error();
      setMessage("Thank you. Your design request was sent.");
    } catch {
      setMessage("Your request could not be sent. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="min-w-0 text-xs leading-[1.8] font-medium tracking-[0.6px]">
      <p className="mb-[18px] font-[family-name:var(--font-afacad)] text-sm leading-[1.6] font-normal tracking-normal text-[#3a4256]">
        Tailor every detail to your taste. Fill in the form below and our design team will reach out within 24 hours.
      </p>
      <div className="mb-4 grid grid-cols-2 gap-x-3.5 gap-y-3">
        {[["First Name", "Jane", "text", "given-name"], ["Last Name", "Doe", "text", "family-name"], ["Email", "your@email.com", "email", "email"], ["Phone", "+1 000 000 0000", "tel", "tel"]].map(([name, placeholder, type, autoComplete]) => (
          <label key={name}>{name}
            <input className={field} name={name} type={type} autoComplete={autoComplete} required={name === "First Name" || type === "email"} placeholder={placeholder} />
          </label>
        ))}
      </div>
      {groups.map((group, i) => <Choices key={group[0]} group={group} preset={i < 2} />)}
      <div className="mb-4 grid grid-cols-2 gap-3.5">
        {["Carat Weight", "Ring Size"].map((name, i) => (
          <label key={name}>{name}
            <select name={name} className={field}>
              <option value="">Select</option>
              {(i ? sizes : weights).map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
        ))}
      </div>
      <Choices group={["Approximate Budget (CAD)", "Under $1,500", "$1,500 to $3,000", "$3,000 to $5,000", "$5,000+"]} />
      <label className="mb-4 block">
        Photos or video <small className="text-dark/60">(optional, up to 6 files: photos 25 MB, videos 60 MB)</small>
        <input type="file" multiple accept="image/*,video/*" className="peer sr-only" onChange={(event) => {
          const next = [...files, ...Array.from(event.target.files ?? [])];
          event.target.value = "";
          if (next.length > 6 || next.some((file) => !/^(image|video)\//.test(file.type) || file.size > (file.type.startsWith("video/") ? 60 : 25) * 1024 ** 2)) {
            setMessage("Choose up to six photos or videos within the size limits.");
            return;
          }
          setFiles(next);
          setMessage("");
        }} />
        <span className="mt-1.5 block cursor-pointer rounded border border-dashed border-[#d8dce6] bg-[#faf8f4] px-3 py-4 text-center peer-focus-visible:ring-2">
          <b>+ Upload photos or video</b>
          <small className="block">Sketches, rings you love, a photo of your hand</small>
        </span>
      </label>
      {files.map((file, i) => <button key={i} type="button" className="mb-2 block cursor-pointer break-all underline" onClick={() => setFiles(files.filter((_, index) => index !== i))}>Remove {file.name}</button>)}
      <label className="mb-3 block">Inspiration link <small>(optional: Instagram, Pinterest or Google Drive)</small>
        <input className={field} type="url" name="Inspiration" placeholder="https://" />
      </label>
      <label className="mb-3 block">Tell us about your vision
        <textarea name="Vision" className={field + " min-h-20 py-2.5"} placeholder="Style, deadline, anything special..." />
      </label>
      <label className="mb-4 flex items-start gap-2 leading-[18px] font-normal">
        <input type="checkbox" name="Email offers" className="mt-1" /> Keep me updated by email about Luxonz news and offers. Unsubscribe anytime.
      </label>
      {!endpoint && <p className="mb-2">Online submission is unavailable. Save your design brief to your device.</p>}
      <button disabled={busy} className="w-full cursor-pointer rounded bg-[#0a173e] py-[13px] text-sm leading-[1.2] font-semibold text-white hover:bg-[#182c60] disabled:opacity-60">
        {busy ? "Sending..." : endpoint ? "Submit Your Design" : "Download Your Design"}
      </button>
      <p role="status" className="mt-2">{message}</p>
      <p className="mb-4 text-center font-[family-name:var(--font-afacad)] text-[11.5px]">Free 3D render before we craft &#9670; Reply within 24 hours</p>
      <aside className="rounded bg-[#f7f5f0] px-4 py-3.5">
        <strong>Helpful to have ready</strong>
        <ul className="mt-1 grid gap-x-3 sm:grid-cols-2">
          {["An inspiration photo or sketch", "Your ring size, if you know it", "Your budget range", "Any date you need it by"].map((text) => <li key={text}>&#10003; {text}</li>)}
        </ul>
      </aside>
    </form>
  );
}
