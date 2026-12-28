"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ROUTES } from "@/constants/routes";

export function DropAHintIcon({ className = "h-[24px] w-[30px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Envelope body filled with warm champagne-sand */}
      <rect
        x="1.5"
        y="3.5"
        width="33"
        height="22"
        rx="3"
        fill="#E6D3A8"
        stroke="#0A173E"
        strokeWidth="1.6"
      />
      {/* Top envelope flap V */}
      <path
        d="M2.5 5 L18 16.5 L33.5 5"
        fill="#FBF8F1"
        stroke="#0A173E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Faceted diamond nestled in the center */}
      <g transform="translate(18, 12.5)">
        <polygon
          points="-6.5,-2 -4,-5.5 4,-5.5 6.5,-2 0,5.5"
          fill="#FFFFFF"
          stroke="#0A173E"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line x1="-6.5" y1="-2" x2="6.5" y2="-2" stroke="#0A173E" strokeWidth="1" />
        <polyline points="-4,-5.5 -2,-2 0,5.5" stroke="#0A173E" strokeWidth="0.9" fill="none" />
        <polyline points="4,-5.5 2,-2 0,5.5" stroke="#0A173E" strokeWidth="0.9" fill="none" />
      </g>
    </svg>
  );
}

const RING_SIZES = Array.from({ length: 35 }, (_, i) => String(3 + i * 0.25));

interface DropAHintModalProps {
  open: boolean;
  onClose: () => void;
  productName: string;
  productSubtitle: string;
  productImage: string;
  initialRingSize?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function DropAHintModal(props: DropAHintModalProps) {
  if (!props.open) return null;
  return <DropAHintDialog key={props.initialRingSize ?? ""} {...props} />;
}

function DropAHintDialog({
  onClose,
  productName,
  productSubtitle,
  productImage,
  initialRingSize = "",
}: DropAHintModalProps) {
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [ringSize, setRingSize] = useState(initialRingSize);
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const bad: string[] = [];
    if (!recipientName.trim()) bad.push("recipientName");
    if (!EMAIL_RE.test(recipientEmail.trim())) bad.push("recipientEmail");
    if (!senderName.trim()) bad.push("senderName");
    if (!EMAIL_RE.test(senderEmail.trim())) bad.push("senderEmail");

    if (bad.length > 0) {
      setInvalid(bad);
      const first = e.currentTarget.querySelector<HTMLInputElement>(`[name="${bad[0]}"]`);
      first?.focus();
      return;
    }

    setInvalid([]);
    setSent(true);
  }

  const baseInput =
    "mb-[9px] w-full rounded-[10px] border bg-white px-4 py-[9px] font-sans text-[14px] leading-[20px] text-[#0B0F1C] outline-none transition placeholder:text-[#6B7080] focus:border-[#0B0F1C] focus:shadow-[0_0_0_1px_#0B0F1C] max-sm:mb-[15px] max-sm:py-3";
  const fieldClass = (name: string) =>
    `${baseInput} ${invalid.includes(name) ? "border-[#C8323A] bg-[#FEF2F2]" : "border-[#E2E2E2]"}`;

  const fullTitle = productSubtitle ? `${productName} – ${productSubtitle}` : productName;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lx-hint-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[2147483000] flex items-start justify-center overflow-y-auto bg-black/50 px-4 pb-3 pt-[60px] max-sm:pt-[96px]"
    >
      <div className="relative w-full max-w-[800px] rounded-[20px] bg-white px-6 pb-7 pt-12 shadow-2xl sm:px-9 sm:pb-8 sm:pt-14">
        {/* Floating Top-Center Emblem */}
        <div className="pointer-events-none absolute -top-9 left-1/2 flex -translate-x-1/2 flex-col items-center">
          <div className="grid size-[68px] place-items-center rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,0.1)]">
            <DropAHintIcon className="h-[28px] w-[36px]" />
          </div>
          <span className="mt-1 font-sans text-[12px] font-semibold text-[#0B0F1C]">
            Drop a Hint
          </span>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Drop a Hint"
          className="absolute right-4 top-3.5 flex size-9 cursor-pointer items-center justify-center rounded-full text-[26px] font-light leading-none text-[#0B0F1C] transition hover:bg-[#f3f3f3]"
        >
          ×
        </button>

        {/* Modal Heading */}
        <h2
          id="lx-hint-title"
          className="mx-auto mb-5 max-w-[734px] text-center font-albert text-[20px] font-normal uppercase leading-[1.3] tracking-[0.06em] text-[#0B0F1C] max-sm:mb-7 max-sm:text-[22px]"
        >
          SHARE YOUR SPECIAL WISH WITH YOUR SPECIAL ONE
        </h2>

        {sent ? (
          <div className="mx-auto max-w-md py-8 text-center">
            <p className="font-serif text-[26px] text-[#0A173E]">Your hint is on its way!</p>
            <p className="mt-2 font-[family-name:var(--font-afacad)] text-[16px] text-[#4A5168]">
              We&apos;ve prepared your hint for <strong>{recipientName}</strong> ({recipientEmail}) featuring <strong>{productName}</strong>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-[44px] cursor-pointer rounded-full bg-[#0B0F1C] px-8 font-sans text-[15px] text-white transition hover:bg-[#1B2B63]"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-[238px_1fr] md:gap-10">
            {/* Left Column: Product Thumbnail & Static Letter Preview */}
            <div className="mx-auto w-full max-w-[238px]">
              <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#f6f3ec]">
                <Image
                  src={productImage}
                  alt={productName}
                  fill
                  sizes="238px"
                  className="object-cover"
                />
              </div>
              <strong className="mb-[10px] mt-2 block text-center font-sans text-[14px] font-semibold leading-[25.2px] tracking-[0.6px] text-[#0B0F1C]">
                {fullTitle}
              </strong>
              <p className="whitespace-pre-line text-left font-[family-name:var(--font-afacad)] text-[13px] leading-[1.45] text-[#0B0F1C]">
                {"Dear ________\nLet’s make a wish come true!\n\n________ is dreaming about this and we wanted to let you know.\n\nWith love\nLuxonz team"}
              </p>
            </div>

            {/* Right Column: Form */}
            <form onSubmit={handleSubmit} noValidate className="w-full md:max-w-[355px] md:justify-self-end">
              <input
                type="text"
                name="recipientName"
                placeholder="Recipient Name*"
                value={recipientName}
                onChange={(e) => {
                  setRecipientName(e.target.value);
                  setInvalid((prev) => prev.filter((k) => k !== "recipientName"));
                }}
                className={fieldClass("recipientName")}
              />
              <input
                type="email"
                name="recipientEmail"
                placeholder="Recipient Email*"
                value={recipientEmail}
                onChange={(e) => {
                  setRecipientEmail(e.target.value);
                  setInvalid((prev) => prev.filter((k) => k !== "recipientEmail"));
                }}
                className={fieldClass("recipientEmail")}
              />
              <input
                type="text"
                name="senderName"
                placeholder="Your Name*"
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  setInvalid((prev) => prev.filter((k) => k !== "senderName"));
                }}
                className={fieldClass("senderName")}
              />
              <input
                type="email"
                name="senderEmail"
                placeholder="Your Email*"
                value={senderEmail}
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                  setInvalid((prev) => prev.filter((k) => k !== "senderEmail"));
                }}
                className={fieldClass("senderEmail")}
              />

              {/* Ring Size Select */}
              <div className="relative mb-[9px] max-sm:mb-[15px]">
                <select
                  name="ringSize"
                  aria-label="Your Ring Size (Optional)"
                  value={ringSize}
                  onChange={(e) => setRingSize(e.target.value)}
                  className="h-[40px] w-full appearance-none rounded-[10px] border border-[#E2E2E2] bg-white pl-4 pr-10 font-sans text-[14px] text-[#6B7080] outline-none transition focus:border-[#0B0F1C] focus:shadow-[0_0_0_1px_#0B0F1C] max-sm:h-[46px]"
                >
                  <option value="">Your Ring Size (Optional)</option>
                  {RING_SIZES.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 12 8"
                  fill="none"
                  className="pointer-events-none absolute right-4 top-1/2 size-3 -translate-y-1/2 text-[#0B0F1C]"
                  aria-hidden="true"
                >
                  <path d="M1 1.5 6 6.5l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Message Textarea with Live 0/200 Counter */}
              <div className="relative mb-[10px]">
                <span className="pointer-events-none absolute -top-[9px] right-[14px] bg-white px-1 text-[12px] text-[#6B7080]">
                  {message.length}/200
                </span>
                <textarea
                  name="message"
                  maxLength={200}
                  placeholder="Your Message (Optional)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="h-[62px] w-full resize-y rounded-[10px] border border-[#E2E2E2] bg-white px-4 py-[9px] font-sans text-[14px] leading-[20px] text-[#0B0F1C] outline-none transition placeholder:text-[#6B7080] focus:border-[#0B0F1C] focus:shadow-[0_0_0_1px_#0B0F1C] max-sm:h-[92px]"
                />
              </div>

              {/* Validation Alert Banner */}
              {invalid.length > 0 && (
                <p
                  role="alert"
                  className="mb-2.5 rounded-[8px] border border-[#F5C2C7] bg-[#FDECEC] px-3 py-2 text-[12.5px] leading-snug text-[#9B1C1C]"
                >
                  Please fill in the highlighted fields with valid details.
                </p>
              )}

              <button
                type="submit"
                className="h-[44px] w-full cursor-pointer rounded-full border border-[#0B0F1C] bg-[#0B0F1C] px-8 font-sans text-[16px] leading-[20px] text-white transition hover:bg-[#1B2B63]"
              >
                Send Hint
              </button>

              <p className="mt-2 font-[family-name:var(--font-afacad)] text-[11px] leading-[1.4] text-[#999999] max-sm:text-[13px]">
                Your email and the details you provide will be used by Luxonz to send this hint. See our{" "}
                <Link
                  href={ROUTES.policy("privacy-policy")}
                  className="underline underline-offset-2 hover:text-[#0B0F1C]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
