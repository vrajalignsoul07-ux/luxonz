import { Fragment } from "react";
import { announcementBarContent } from "@/content";

type Icon = (typeof announcementBarContent)[number]["icon"];

function PromoIcon({ type }: { type: Icon }) {
  if (type === "none") return null;

  return (
    <svg
      className="h-[1.25em] w-[1.25em] shrink-0 text-[#e5d3ad]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "star" && (
        <path fill="currentColor" stroke="none" d="M12 1.5 14.2 9.8 22.5 12 14.2 14.2 12 22.5 9.8 14.2 1.5 12 9.8 9.8Z" />
      )}
      {type === "tree" && (
        <path d="M12 2l4 6h-2.5l4.5 6h-3l4 6H5l4-6H6l4.5-6H8ZM12 20v2.5" />
      )}
      {type === "gift" && (
        <>
          <rect x="3" y="8" width="18" height="13" />
          <path d="M12 8v13M3 12h18M12 8C8 8 5 6.4 6.4 3.6 7.8 1 12 4 12 8ZM12 8C16 8 19 6.4 17.6 3.6 16.2 1 12 4 12 8Z" />
        </>
      )}
    </svg>
  );
}

export default function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="group fixed inset-x-0 top-0 z-50 h-[var(--announcement-height)] border-b border-[rgb(229_211_173/55%)] text-white"
      style={{
        background:
          "radial-gradient(120% 220% at 50% -60%, rgb(255 255 255 / 14%), transparent 55%), linear-gradient(90deg, #4e0b14, #8c1c24 50%, #4e0b14)",
      }}
    >
      <div
        className="flex h-full items-center overflow-hidden motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 4%, black 96%, transparent)",
        }}
      >
        <div className="animate-announcement-scroll flex shrink-0">
          {/* Two identical halves, each long enough to cover wide screens. */}
          {Array.from({ length: 4 }, (_, copy) => (
            <div
              key={copy}
              className={`flex shrink-0 ${copy !== 0 ? "motion-reduce:hidden" : ""}`}
              aria-hidden={copy !== 0}
            >
              {announcementBarContent.map(({ text, icon }) => (
                <Fragment key={text}>
                  <span
                    className={`inline-flex items-center gap-2 whitespace-nowrap px-3 font-sans text-[12px] leading-[1.3] tracking-[0.04em] uppercase md:gap-[10px] md:px-5 md:text-[13px] md:tracking-[0.09em] ${
                      icon === "gift"
                        ? "font-semibold text-[#e5d3ad]"
                        : icon === "star"
                          ? "font-bold"
                          : "font-medium"
                    }`}
                  >
                    <PromoIcon type={icon} />
                    <span>{text}</span>
                  </span>
                  <svg
                    className="ml-3 h-[15px] w-[15px] shrink-0 text-[#e5d3ad] opacity-85 md:ml-5 md:h-4 md:w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9.5 4.5 12 2l2.5 2.5M9.5 19.5 12 22l2.5-2.5" />
                  </svg>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
