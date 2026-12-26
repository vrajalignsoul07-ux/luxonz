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
  const file = shape === "cushion" ? "elongated-cushion" : shape;
  return <Image src={"/icons/diamond-shapes/" + file + ".svg"} alt="" width={28} height={28} className={className} />;
}

export function ColoredDiamondIcon({ color, className = "h-5 w-5" }: IconProps & { color: string }) {
  const outline = color === "#000000" || color === "#F4F6FA" ? "#404040" : "black";
  return (
    <svg className={className} viewBox="26.25 17.25 27.5 27.5" aria-hidden="true">
      <circle cx="40" cy="31" r="13.2" fill={color} />
      <path d="M52.1921 25.9479L47.7521 27.7839L43.2161 23.2479L45.0521 18.8079C48.2801 20.1399 50.8601 22.7199 52.1921 25.9479Z" fill="white" fillOpacity="0.4" />
      <path d="M47.7521 34.2158L52.1921 36.0518C50.8601 39.2798 48.2801 41.8598 45.0521 43.1918L43.2161 38.7518L47.7521 34.2158Z" fill="black" fillOpacity="0.4" />
      <path d="M45.052 18.8078L43.216 23.2478L36.796 23.2358L36.784 23.2478L34.948 18.8078C36.496 18.1598 38.212 17.7998 40 17.7998C41.788 17.7998 43.504 18.1598 45.052 18.8078Z" fill="black" fillOpacity="0.4" />
      <path d="M43.216 38.7517L45.052 43.1917C43.504 43.8397 41.788 44.1997 40 44.1997C38.212 44.1997 36.496 43.8397 34.948 43.1917L36.784 38.7517L43.204 38.7637L43.216 38.7517Z" fill="white" fillOpacity="0.5" />
      <path d="M34.9481 18.8079L36.7841 23.2479L32.2481 27.7839L27.8081 25.9479C29.1401 22.7199 31.7201 20.1399 34.9481 18.8079Z" fill="black" fillOpacity="0.1" />
      <path d="M36.7841 38.7518L34.9481 43.1918C31.7201 41.8598 29.1401 39.2798 27.8081 36.0518L32.2481 34.2158L36.7841 38.7518Z" fill="white" fillOpacity="0.3" />
      <path d="M32.248 27.7838L32.236 34.2038L32.248 34.2158L27.808 36.0518C27.16 34.5038 26.8 32.7878 26.8 30.9998C26.8 29.2118 27.16 27.4958 27.808 25.9478L32.248 27.7838Z" fill="black" fillOpacity="0.2" />
      <path d="M44.332 26.9441L45.94 30.8561L43.54 27.8201L40.144 25.2041L44.332 26.9441Z" fill={outline} />
      <path d="M35.716 35.26L40.54 37.132L36.712 33.88L34.096 30.052L35.716 35.26Z" fill={outline} />
      <path d="M45.2632 43.6998C48.6254 42.312 51.3121 39.6253 52.6999 36.2631C53.3753 34.649 53.75 32.8613 53.75 31C53.75 29.1386 53.3753 27.3509 52.6999 25.7369C51.312 22.3746 48.6253 19.6879 45.2631 18.3001C43.649 17.6247 41.8613 17.25 40 17.25C38.1387 17.25 36.351 17.6247 34.7369 18.3001C31.3746 19.6879 28.6879 22.3746 27.3001 25.7369C26.6247 27.351 26.25 29.1387 26.25 31C26.25 32.8614 26.6247 34.649 27.3001 36.2631C28.688 39.6254 31.3747 42.3121 34.7369 43.6999C36.351 44.3753 38.1387 44.75 40 44.75C41.8614 44.75 43.6491 44.3753 45.2632 43.6998ZM37.0801 22.7865L35.5764 19.1501C36.9473 18.6341 38.4447 18.35 40 18.35C41.5553 18.35 43.0528 18.6341 44.4236 19.1501L42.9154 22.7974L37.0801 22.7865ZM43.7467 23.1423L45.2547 19.4954C48.0182 20.7537 50.2463 22.9819 51.5047 25.7453L47.8578 27.2534L43.7467 23.1423ZM32.1422 27.2534L36.2533 23.1423L34.7453 19.4954C31.9818 20.7537 29.7537 22.9819 28.4953 25.7453L32.1422 27.2534ZM31.7974 28.0847L28.15 26.5765C27.6341 27.9473 27.35 29.4447 27.35 31C27.35 32.5553 27.6341 34.0527 28.15 35.4235L31.7865 33.9198L31.7974 28.0847ZM35.5764 42.8499C36.9472 43.3659 38.4447 43.65 40 43.65C41.5553 43.65 43.0528 43.3659 44.4236 42.8499L42.9199 39.2135L37.0846 39.2026L35.5764 42.8499ZM36.2533 38.8577L34.7453 42.5046C31.9818 41.2463 29.7537 39.0181 28.4954 36.2547L32.1422 34.7466L36.2533 38.8577ZM45.2547 42.5046C48.0182 41.2463 50.2463 39.0181 51.5046 36.2547L47.8577 34.7466L43.7467 38.8577L45.2547 42.5046ZM52.65 31C52.65 32.5553 52.3659 34.0527 51.85 35.4236L48.2026 33.9153L48.2135 28.0802L51.85 26.5765C52.3659 27.9473 52.65 29.4447 52.65 31ZM32.6976 27.9707L36.982 23.6863L43.0292 23.6976L47.3136 27.982L47.3023 34.0292L43.0179 38.3136L36.9707 38.3023L32.6863 34.0179L32.6976 27.9707Z" fill={outline} fillRule="evenodd" clipRule="evenodd" />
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
