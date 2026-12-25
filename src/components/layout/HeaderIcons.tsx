import Image from "next/image";
import { ASSETS } from "@/constants/assets";
import type { DiamondShapeId } from "@/content/landing.types";

interface IconProps {
  className?: string;
}

export function DiamondLineIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <Image src={ASSETS.BRAND.DIAMOND} alt="" width={48} height={48} className={className} unoptimized />
  );
}

export function GlobeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <Image src={ASSETS.BRAND.GLOBE} alt="" width={32} height={32} className={className} unoptimized />
  );
}

export function CalendarIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="1.5" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}

export function MailIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.94 9.94 0 0 0-8.48 15.14L2 22l5.02-1.32A9.94 9.94 0 1 0 12.04 2Zm0 18.2a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-2.98.78.8-2.9-.2-.3a8.26 8.26 0 1 1 6.88 3.75Zm4.53-6.18c-.25-.12-1.47-.73-1.7-.81-.23-.08-.4-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06a6.75 6.75 0 0 1-1.99-1.23 7.45 7.45 0 0 1-1.38-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.41 1.02 2.58c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}

export function SearchIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path strokeLinecap="round" d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function WishlistIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
      />
    </svg>
  );
}

export function CartIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14l-1 12H6L5 8Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function ProfileIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
    </svg>
  );
}

export function CloseIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MoreVerticalIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="5.5" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="12" cy="18.5" r="1.4" />
    </svg>
  );
}

export function PlusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true">
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true">
      <path strokeLinecap="round" d="M5 12h14" />
    </svg>
  );
}

export function DiamondShapeIcon({
  shape,
  className = "h-6 w-6",
}: {
  shape: DiamondShapeId;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={0.95}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape === "asscher" && (
        <>
          <polygon points="9.5,4 22.5,4 28,9.5 28,22.5 22.5,28 9.5,28 4,22.5 4,9.5" />
          <polygon points="10.8,6.8 21.2,6.8 25.2,10.8 25.2,21.2 21.2,25.2 10.8,25.2 6.8,21.2 6.8,10.8" strokeWidth={0.7} />
          <polygon points="12.2,9.8 19.8,9.8 22.2,12.2 22.2,19.8 19.8,22.2 12.2,22.2 9.8,19.8 9.8,12.2" strokeWidth={0.7} />
          <line x1="9.5" y1="4" x2="12.2" y2="9.8" strokeWidth={0.6} />
          <line x1="22.5" y1="4" x2="19.8" y2="9.8" strokeWidth={0.6} />
          <line x1="28" y1="9.5" x2="22.2" y2="12.2" strokeWidth={0.6} />
          <line x1="28" y1="22.5" x2="22.2" y2="19.8" strokeWidth={0.6} />
          <line x1="22.5" y1="28" x2="19.8" y2="22.2" strokeWidth={0.6} />
          <line x1="9.5" y1="28" x2="12.2" y2="22.2" strokeWidth={0.6} />
          <line x1="4" y1="22.5" x2="9.8" y2="19.8" strokeWidth={0.6} />
          <line x1="4" y1="9.5" x2="9.8" y2="12.2" strokeWidth={0.6} />
        </>
      )}

      {shape === "cushion" && (
        <>
          <rect x="4" y="4" width="24" height="24" rx="7.5" />
          <polygon points="11.5,9 20.5,9 23,11.5 23,20.5 20.5,23 11.5,23 9,20.5 9,11.5" strokeWidth={0.7} />
          <line x1="16" y1="4" x2="11.5" y2="9" strokeWidth={0.55} />
          <line x1="16" y1="4" x2="20.5" y2="9" strokeWidth={0.55} />
          <line x1="28" y1="16" x2="23" y2="11.5" strokeWidth={0.55} />
          <line x1="28" y1="16" x2="23" y2="20.5" strokeWidth={0.55} />
          <line x1="16" y1="28" x2="20.5" y2="23" strokeWidth={0.55} />
          <line x1="16" y1="28" x2="11.5" y2="23" strokeWidth={0.55} />
          <line x1="4" y1="16" x2="9" y2="20.5" strokeWidth={0.55} />
          <line x1="4" y1="16" x2="9" y2="11.5" strokeWidth={0.55} />
          <line x1="6.4" y1="6.4" x2="11.5" y2="9" strokeWidth={0.55} />
          <line x1="25.6" y1="6.4" x2="20.5" y2="9" strokeWidth={0.55} />
          <line x1="25.6" y1="25.6" x2="20.5" y2="23" strokeWidth={0.55} />
          <line x1="6.4" y1="25.6" x2="11.5" y2="23" strokeWidth={0.55} />
          <line x1="6.4" y1="6.4" x2="9" y2="11.5" strokeWidth={0.55} />
          <line x1="25.6" y1="6.4" x2="23" y2="11.5" strokeWidth={0.55} />
          <line x1="25.6" y1="25.6" x2="23" y2="20.5" strokeWidth={0.55} />
          <line x1="6.4" y1="25.6" x2="9" y2="20.5" strokeWidth={0.55} />
        </>
      )}

      {shape === "emerald" && (
        <>
          <polygon points="10.5,3 21.5,3 25,6.5 25,25.5 21.5,29 10.5,29 7,25.5 7,6.5" />
          <polygon points="11.8,6 20.2,6 22.5,8.3 22.5,23.7 20.2,26 11.8,26 9.5,23.7 9.5,8.3" strokeWidth={0.68} />
          <polygon points="13.2,9 18.8,9 20,10.2 20,21.8 18.8,23 13.2,23 12,21.8 12,10.2" strokeWidth={0.68} />
          <line x1="10.5" y1="3" x2="13.2" y2="9" strokeWidth={0.6} />
          <line x1="21.5" y1="3" x2="18.8" y2="9" strokeWidth={0.6} />
          <line x1="25" y1="6.5" x2="20" y2="10.2" strokeWidth={0.6} />
          <line x1="25" y1="25.5" x2="20" y2="21.8" strokeWidth={0.6} />
          <line x1="21.5" y1="29" x2="18.8" y2="23" strokeWidth={0.6} />
          <line x1="10.5" y1="29" x2="13.2" y2="23" strokeWidth={0.6} />
          <line x1="7" y1="25.5" x2="12" y2="21.8" strokeWidth={0.6} />
          <line x1="7" y1="6.5" x2="12" y2="10.2" strokeWidth={0.6} />
        </>
      )}

      {shape === "heart" && (
        <>
          <path d="M16 27.5C16 27.5 4.2 20.2 4.2 11.5C4.2 7.3 7.4 4.2 11.1 4.2C13.5 4.2 15.2 5.4 16 7C16.8 5.4 18.5 4.2 20.9 4.2C24.6 4.2 27.8 7.3 27.8 11.5C27.8 20.2 16 27.5 16 27.5Z" />
          <path d="M16 22.8C16 22.8 8.3 17.6 8.3 12C8.3 9.7 9.9 8.2 11.8 8.2C13.8 8.2 15.2 9.4 16 11C16.8 9.4 18.2 8.2 20.2 8.2C22.1 8.2 23.7 9.7 23.7 12C23.7 17.6 16 22.8 16 22.8Z" strokeWidth={0.65} />
          <line x1="16" y1="7" x2="16" y2="11" strokeWidth={0.6} />
          <line x1="16" y1="22.8" x2="16" y2="27.5" strokeWidth={0.6} />
          <line x1="11.1" y1="4.2" x2="11.8" y2="8.2" strokeWidth={0.55} />
          <line x1="20.9" y1="4.2" x2="20.2" y2="8.2" strokeWidth={0.55} />
          <line x1="4.2" y1="11.5" x2="8.3" y2="12" strokeWidth={0.55} />
          <line x1="27.8" y1="11.5" x2="23.7" y2="12" strokeWidth={0.55} />
          <line x1="6.4" y1="17.8" x2="10.8" y2="18.2" strokeWidth={0.55} />
          <line x1="25.6" y1="17.8" x2="21.2" y2="18.2" strokeWidth={0.55} />
        </>
      )}

      {shape === "marquise" && (
        <>
          <path d="M16 2.5C21.8 7 24.4 11.4 24.4 16C24.4 20.6 21.8 25 16 29.5C10.2 25 7.6 20.6 7.6 16C7.6 11.4 10.2 7 16 2.5Z" />
          <path d="M16 7.8C19.3 10.8 20.5 13.4 20.5 16C20.5 18.6 19.3 21.2 16 24.2C12.7 21.2 11.5 18.6 11.5 16C11.5 13.4 12.7 10.8 16 7.8Z" strokeWidth={0.68} />
          <line x1="16" y1="2.5" x2="16" y2="7.8" strokeWidth={0.58} />
          <line x1="16" y1="24.2" x2="16" y2="29.5" strokeWidth={0.58} />
          <line x1="7.6" y1="16" x2="11.5" y2="16" strokeWidth={0.58} />
          <line x1="20.5" y1="16" x2="24.4" y2="16" strokeWidth={0.58} />
          <line x1="10.2" y1="9.6" x2="13.2" y2="11" strokeWidth={0.55} />
          <line x1="21.8" y1="9.6" x2="18.8" y2="11" strokeWidth={0.55} />
          <line x1="10.2" y1="22.4" x2="13.2" y2="21" strokeWidth={0.55} />
          <line x1="21.8" y1="22.4" x2="18.8" y2="21" strokeWidth={0.55} />
        </>
      )}

      {shape === "oval" && (
        <>
          <ellipse cx="16" cy="16" rx="9.5" ry="13" />
          <ellipse cx="16" cy="16" rx="5.2" ry="8" strokeWidth={0.68} />
          <line x1="16" y1="3" x2="13.5" y2="8.8" strokeWidth={0.55} />
          <line x1="16" y1="3" x2="18.5" y2="8.8" strokeWidth={0.55} />
          <line x1="16" y1="29" x2="13.5" y2="23.2" strokeWidth={0.55} />
          <line x1="16" y1="29" x2="18.5" y2="23.2" strokeWidth={0.55} />
          <line x1="6.5" y1="16" x2="11.2" y2="12.5" strokeWidth={0.55} />
          <line x1="6.5" y1="16" x2="11.2" y2="19.5" strokeWidth={0.55} />
          <line x1="25.5" y1="16" x2="20.8" y2="12.5" strokeWidth={0.55} />
          <line x1="25.5" y1="16" x2="20.8" y2="19.5" strokeWidth={0.55} />
          <line x1="9.2" y1="7.2" x2="13.5" y2="8.8" strokeWidth={0.55} />
          <line x1="22.8" y1="7.2" x2="18.5" y2="8.8" strokeWidth={0.55} />
          <line x1="9.2" y1="24.8" x2="13.5" y2="23.2" strokeWidth={0.55} />
          <line x1="22.8" y1="24.8" x2="18.5" y2="23.2" strokeWidth={0.55} />
        </>
      )}

      {shape === "pear" && (
        <>
          <path d="M16 3C20.5 8.8 25.2 14.3 25.2 19.8C25.2 25 21.1 29 16 29C10.9 29 6.8 25 6.8 19.8C6.8 14.3 11.5 8.8 16 3Z" />
          <path d="M16 8.5C18.7 12.2 21.2 15.6 21.2 19.3C21.2 22.3 18.9 24.5 16 24.5C13.1 24.5 10.8 22.3 10.8 19.3C10.8 15.6 13.3 12.2 16 8.5Z" strokeWidth={0.68} />
          <line x1="16" y1="3" x2="16" y2="8.5" strokeWidth={0.55} />
          <line x1="16" y1="24.5" x2="16" y2="29" strokeWidth={0.55} />
          <line x1="6.8" y1="19.8" x2="10.8" y2="19.3" strokeWidth={0.55} />
          <line x1="25.2" y1="19.8" x2="21.2" y2="19.3" strokeWidth={0.55} />
          <line x1="9.8" y1="12.8" x2="13.2" y2="13.2" strokeWidth={0.55} />
          <line x1="22.2" y1="12.8" x2="18.8" y2="13.2" strokeWidth={0.55} />
          <line x1="9.4" y1="26" x2="12.5" y2="23.2" strokeWidth={0.55} />
          <line x1="22.6" y1="26" x2="19.5" y2="23.2" strokeWidth={0.55} />
        </>
      )}

      {shape === "princess" && (
        <>
          <rect x="4" y="4" width="24" height="24" />
          <polygon points="10.5,10.5 21.5,10.5 21.5,21.5 10.5,21.5" strokeWidth={0.68} />
          <polygon points="16,4 28,16 16,28 4,16" strokeWidth={0.62} />
          <line x1="4" y1="4" x2="10.5" y2="10.5" strokeWidth={0.58} />
          <line x1="28" y1="4" x2="21.5" y2="10.5" strokeWidth={0.58} />
          <line x1="28" y1="28" x2="21.5" y2="21.5" strokeWidth={0.58} />
          <line x1="4" y1="28" x2="10.5" y2="21.5" strokeWidth={0.58} />
          <line x1="10.5" y1="10.5" x2="16" y2="4" strokeWidth={0.52} />
          <line x1="21.5" y1="10.5" x2="16" y2="4" strokeWidth={0.52} />
          <line x1="21.5" y1="21.5" x2="16" y2="28" strokeWidth={0.52} />
          <line x1="10.5" y1="21.5" x2="16" y2="28" strokeWidth={0.52} />
        </>
      )}

      {shape === "radiant" && (
        <>
          <polygon points="10.5,3 21.5,3 25,6.5 25,25.5 21.5,29 10.5,29 7,25.5 7,6.5" />
          <polygon points="12.5,8.5 19.5,8.5 21.5,10.5 21.5,21.5 19.5,23.5 12.5,23.5 10.5,21.5 10.5,10.5" strokeWidth={0.68} />
          <line x1="10.5" y1="3" x2="16" y2="8.5" strokeWidth={0.55} />
          <line x1="21.5" y1="3" x2="16" y2="8.5" strokeWidth={0.55} />
          <line x1="10.5" y1="29" x2="16" y2="23.5" strokeWidth={0.55} />
          <line x1="21.5" y1="29" x2="16" y2="23.5" strokeWidth={0.55} />
          <line x1="7" y1="6.5" x2="12.5" y2="8.5" strokeWidth={0.55} />
          <line x1="25" y1="6.5" x2="19.5" y2="8.5" strokeWidth={0.55} />
          <line x1="7" y1="25.5" x2="12.5" y2="23.5" strokeWidth={0.55} />
          <line x1="25" y1="25.5" x2="19.5" y2="23.5" strokeWidth={0.55} />
          <line x1="7" y1="16" x2="10.5" y2="10.5" strokeWidth={0.52} />
          <line x1="7" y1="16" x2="10.5" y2="21.5" strokeWidth={0.52} />
          <line x1="25" y1="16" x2="21.5" y2="10.5" strokeWidth={0.52} />
          <line x1="25" y1="16" x2="21.5" y2="21.5" strokeWidth={0.52} />
        </>
      )}

      {shape === "round" && (
        <>
          <circle cx="16" cy="16" r="12.5" />
          <polygon points="16,8.5 21.3,10.7 23.5,16 21.3,21.3 16,23.5 10.7,21.3 8.5,16 10.7,10.7" strokeWidth={0.68} />
          <line x1="16" y1="3.5" x2="16" y2="8.5" strokeWidth={0.55} />
          <line x1="24.8" y1="7.2" x2="21.3" y2="10.7" strokeWidth={0.55} />
          <line x1="28.5" y1="16" x2="23.5" y2="16" strokeWidth={0.55} />
          <line x1="24.8" y1="24.8" x2="21.3" y2="21.3" strokeWidth={0.55} />
          <line x1="16" y1="28.5" x2="16" y2="23.5" strokeWidth={0.55} />
          <line x1="7.2" y1="24.8" x2="10.7" y2="21.3" strokeWidth={0.55} />
          <line x1="3.5" y1="16" x2="8.5" y2="16" strokeWidth={0.55} />
          <line x1="7.2" y1="7.2" x2="10.7" y2="10.7" strokeWidth={0.55} />
          <polygon points="16,3.5 24.8,7.2 28.5,16 24.8,24.8 16,28.5 7.2,24.8 3.5,16 7.2,7.2" strokeWidth={0.52} />
        </>
      )}

      {shape === "dutch-marquise" && (
        <>
          <polygon points="16,2.5 23,11 23,21 16,29.5 9,21 9,11" />
          <polygon points="16,8 19.8,12.5 19.8,19.5 16,24 12.2,19.5 12.2,12.5" strokeWidth={0.68} />
          <line x1="16" y1="2.5" x2="16" y2="8" strokeWidth={0.55} />
          <line x1="16" y1="24" x2="16" y2="29.5" strokeWidth={0.55} />
          <line x1="9" y1="11" x2="12.2" y2="12.5" strokeWidth={0.55} />
          <line x1="23" y1="11" x2="19.8" y2="12.5" strokeWidth={0.55} />
          <line x1="9" y1="21" x2="12.2" y2="19.5" strokeWidth={0.55} />
          <line x1="23" y1="21" x2="19.8" y2="19.5" strokeWidth={0.55} />
        </>
      )}

      {shape === "portuguese" && (
        <>
          <circle cx="16" cy="16" r="12.5" />
          <circle cx="16" cy="16" r="8.5" strokeWidth={0.6} />
          <polygon points="16,10 20.2,11.8 22,16 20.2,20.2 16,22 11.8,20.2 10,16 11.8,11.8" strokeWidth={0.65} />
          <line x1="16" y1="3.5" x2="16" y2="10" strokeWidth={0.5} />
          <line x1="16" y1="22" x2="16" y2="28.5" strokeWidth={0.5} />
          <line x1="3.5" y1="16" x2="10" y2="16" strokeWidth={0.5} />
          <line x1="22" y1="16" x2="28.5" y2="16" strokeWidth={0.5} />
          <line x1="7.2" y1="7.2" x2="11.8" y2="11.8" strokeWidth={0.5} />
          <line x1="24.8" y1="7.2" x2="20.2" y2="11.8" strokeWidth={0.5} />
          <line x1="24.8" y1="24.8" x2="20.2" y2="20.2" strokeWidth={0.5} />
          <line x1="7.2" y1="24.8" x2="11.8" y2="20.2" strokeWidth={0.5} />
        </>
      )}

      {shape === "old-mine" && (
        <>
          <rect x="5" y="4.5" width="22" height="23" rx="6.5" />
          <polygon points="11.5,10 20.5,10 22.5,12 22.5,20 20.5,22 11.5,22 9.5,20 9.5,12" strokeWidth={0.68} />
          <circle cx="16" cy="16" r="2.2" strokeWidth={0.6} />
          <line x1="7" y1="6.5" x2="11.5" y2="10" strokeWidth={0.55} />
          <line x1="25" y1="6.5" x2="20.5" y2="10" strokeWidth={0.55} />
          <line x1="25" y1="25.5" x2="20.5" y2="22" strokeWidth={0.55} />
          <line x1="7" y1="25.5" x2="11.5" y2="22" strokeWidth={0.55} />
        </>
      )}
    </svg>
  );
}

export function ColoredDiamondIcon({
  color,
  className = "h-5 w-5",
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 28 28" aria-hidden="true">
      <circle cx="14" cy="14" r="13.5" fill={color} stroke="#111" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 45} 14 14)`}
          d="M8.83 1.53 A13.5 13.5 0 0 1 19.17 1.53 L16.69 7.5 H11.31Z"
          fill={i % 2 ? "#fff" : "#000"}
          fillOpacity={i % 2 ? 0.22 : 0.28}
          stroke="#111"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}

export function CurrencyFlagIcon({
  currency,
  iso2,
  className = "h-[14px] w-[20px]",
}: {
  currency: string;
  iso2?: string;
  className?: string;
}) {
  const hasVectorFlag = ["INR", "CAD", "USD", "GBP", "EUR", "AUD", "AED"].includes(
    currency
  );

  if (!hasVectorFlag) {
    const code = (iso2 ?? currency.slice(0, 2)).toLowerCase();
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={`https://flagcdn.com/w40/${code}.png`}
        alt=""
        width={20}
        height={14}
        loading="lazy"
        aria-hidden="true"
        className={`${className} shrink-0 rounded-[2px] border border-dark-20/40 object-cover`}
      />
    );
  }

  return (
    <svg
      className={`${className} shrink-0 overflow-hidden rounded-[999px] border border-dark-20/60`}
      viewBox="0 0 24 16"
      aria-hidden="true"
    >
      {currency === "INR" && (
        <>
          <rect width="24" height="5.33" y="0" fill="#FF9933" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="12" cy="8" r="0.55" fill="#000080" />
        </>
      )}
      {currency === "CAD" && (
        <>
          <rect width="6" height="16" x="0" fill="#D52B1E" />
          <rect width="12" height="16" x="6" fill="#FFFFFF" />
          <rect width="6" height="16" x="18" fill="#D52B1E" />
          <path d="M12 4.5 13 7h2.2l-1.5 1.6.6 2L12 9.4 9.7 10.6l.6-2L8.8 7H11Z" fill="#D52B1E" />
        </>
      )}
      {currency === "USD" && (
        <>
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.3" y="0" fill="#B22234" />
          <rect width="24" height="2.3" y="4.6" fill="#B22234" />
          <rect width="24" height="2.3" y="9.2" fill="#B22234" />
          <rect width="24" height="2.3" y="13.7" fill="#B22234" />
          <rect width="11" height="8.5" fill="#3C3B6E" />
          <circle cx="3" cy="2.6" r="0.7" fill="#FFFFFF" />
          <circle cx="6" cy="2.6" r="0.7" fill="#FFFFFF" />
          <circle cx="9" cy="2.6" r="0.7" fill="#FFFFFF" />
          <circle cx="4.5" cy="5.6" r="0.7" fill="#FFFFFF" />
          <circle cx="7.5" cy="5.6" r="0.7" fill="#FFFFFF" />
        </>
      )}
      {currency === "GBP" && (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 24 16M24 0 0 16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M0 0 24 16M24 0 0 16" stroke="#C8102E" strokeWidth="1.2" />
          <rect width="24" height="5" y="5.5" fill="#FFFFFF" />
          <rect width="5" height="16" x="9.5" fill="#FFFFFF" />
          <rect width="24" height="3" y="6.5" fill="#C8102E" />
          <rect width="3" height="16" x="10.5" fill="#C8102E" />
        </>
      )}
      {currency === "EUR" && (
        <>
          <rect width="24" height="16" fill="#003399" />
          <circle cx="12" cy="8" r="4.6" fill="none" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="0.9 1.55" />
        </>
      )}
      {currency === "AUD" && (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 11 8M11 0 0 8" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M0 0 11 8M11 0 0 8" stroke="#C8102E" strokeWidth="0.9" />
          <rect width="11" height="2.6" y="2.7" fill="#FFFFFF" />
          <rect width="2.6" height="8" x="4.2" fill="#FFFFFF" />
          <circle cx="18" cy="4.5" r="0.9" fill="#FFFFFF" />
          <circle cx="20.2" cy="7.6" r="0.9" fill="#FFFFFF" />
          <circle cx="17.2" cy="11.4" r="1.2" fill="#FFFFFF" />
        </>
      )}
      {currency === "AED" && (
        <>
          <rect width="24" height="5.33" y="0" fill="#00732F" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#000000" />
          <rect width="6.5" height="16" x="0" fill="#FF0000" />
        </>
      )}
    </svg>
  );
}
