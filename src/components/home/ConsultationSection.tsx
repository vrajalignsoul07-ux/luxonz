"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useState, type MouseEvent } from "react";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";

function upcomingDays() {
  const date = new Date();
  const days = [];
  while (days.length < 5) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    const month = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
    const id = month + "-" + String(date.getDate()).padStart(2, "0");
    days.push({
      id,
      label: date.toLocaleDateString("en-US", { weekday: "short" }),
      date: date.getDate(),
      href: ROUTES.virtualAppointment + "?month=" + month + "&date=" + id,
    });
  }
  return days;
}

function calendar() {
  return (window as Window & { Calendly?: {
    initPopupWidget: (options: { url: string }) => void;
    closePopupWidget: () => void;
  } }).Calendly;
}

const TOPICS = [
  "DIAMOND SHAPE",
  "LAB-GROWN VS NATURAL",
  "RING SIZE",
  "METAL",
  "BUDGET",
  "DELIVERY",
] as const;

export default function ConsultationSection() {
  const [days, setDays] = useState<ReturnType<typeof upcomingDays>>([]);
  const [selectedDay, setSelectedDay] = useState<string>();

  useEffect(() => {
    const refresh = () => setDays(upcomingDays());
    const frame = requestAnimationFrame(refresh);
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && document.querySelector(".calendly-overlay")) {
        calendar()?.closePopupWidget();
      }
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("keydown", close);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("keydown", close);
    };
  }, []);

  function book(event: MouseEvent<HTMLAnchorElement>, day = "") {
    const widget = calendar();
    if (!widget?.initPopupWidget || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSelectedDay(day);
    widget.initPopupWidget({ url: event.currentTarget.href });
  }
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="consultation-heading"
      className="relative w-full overflow-x-clip bg-navy-deep pt-[22px] pb-7 sm:py-16 lg:py-24"
    >
      <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" precedence="default" />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[21px] px-[19px] sm:gap-12 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-10">
        {/* Left Column: Dark Navy Editorial Copy */}
        <div className="text-center lg:text-left">
          {/* Eyebrow with gold diamond separators (AfacadFlux 12px / 700 / 0.12em) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-[family-name:var(--font-afacad)] text-[10px] sm:text-[12px] font-bold uppercase leading-[18px] sm:leading-[27px] tracking-[0.12em] text-ivory-warm/85 lg:justify-start">
            <span>FREE CONSULTATION</span>
            <svg className="h-2 w-2 text-gold-foil" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M6 1 12 6 6 11 0 6Z" />
            </svg>
            <span>VIDEO CALL</span>
            <svg className="hidden sm:block h-2 w-2 text-gold-foil" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
            </svg>
            <span className="hidden sm:inline">REPLY IN 24 HRS</span>
          </div>

          <h2
            id="consultation-heading"
            className="mt-2.5 sm:mt-5 font-sans text-[min(5.15vw,24px)] sm:text-[clamp(24px,2.4vw,38px)] font-bold uppercase leading-[1.15] tracking-[0.005em] text-surface"
          >
            <span className="sm:block">QUESTIONS BEFORE</span>{" "}
            <span className="sm:block">YOU ORDER?</span>
            <span className="sm:mt-0.5 flex justify-center lg:justify-start items-baseline gap-x-1 sm:gap-x-2.5">
              <span>ASK OUR</span>
              <span className="relative inline-block font-[family-name:var(--font-bodoni)] text-[min(5.6vw,26px)] sm:text-[clamp(26px,2.6vw,40px)] font-normal italic uppercase leading-[1.15] tracking-[-0.02em] text-white">
                EXPERTS
                <svg
                  aria-hidden="true"
                  viewBox="0 0 176 12"
                  fill="none"
                  className="absolute -bottom-1 sm:-bottom-2 left-0 w-full text-[#C8323A]"
                >
                  <path
                    d="M2 8Q88 -3 174 8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 11Q87 4 161 10"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-2 max-w-[320px] sm:mt-6 sm:max-w-[420px] lg:mx-0 font-[family-name:var(--font-afacad)] text-[12px] sm:text-[clamp(14px,1.05vw,16px)] font-normal leading-[1.65] tracking-normal text-ivory-warm/80">
            Shape, size, metal, budget or delivery. Book a free one-on-one video
            call and get clear, honest answers before you decide.
          </p>

          <a
            href={ROUTES.virtualAppointment}
            target="_blank" rel="noopener noreferrer"
            onClick={(event) => book(event)}
            className="group mt-3.5 sm:mt-7 inline-flex max-sm:h-11 max-sm:w-[154px] max-sm:justify-center max-sm:px-0 max-sm:text-[13px] max-sm:font-normal max-sm:tracking-normal max-sm:bg-[#e7d3a4] items-center gap-2.5 rounded-[5px] bg-gold-light px-6 py-3.5 font-[family-name:var(--font-afacad)] text-[14px] font-semibold leading-[25.2px] tracking-[0.6px] text-dark shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-colors hover:bg-gold-pale"
          >
            <span>Book a Free Call</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>

        {/* Right Column: Interactive Warm Cream Booking Card */}
        <div className="mx-auto w-full max-w-[447px] rounded-lg bg-[#FDF6E3] px-[13px] pt-[14px] pb-4 text-navy-deep shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:p-[22px]">
          {/* Card Header */}
          <div className="flex items-center gap-[11px] sm:gap-3.5 border-b border-navy-deep/12 pb-[11px] sm:pb-4">
            <div className="relative size-[42px] sm:size-[60px] shrink-0 overflow-hidden rounded-[5px] bg-ivory-surface">
              <Image
                src={ASSETS.RINGS.ENGAGEMENT}
                alt="Diamond engagement ring preview"
                fill
                sizes="60px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-sans max-sm:text-[min(3.2vw,13px)] max-sm:leading-5 text-[15px] font-bold uppercase leading-[27px] tracking-[0.04em] text-navy-deep">
                FREE DIAMOND CONSULTATION
              </h3>
              <div className="mt-1 flex max-sm:text-[min(2.35vw,10px)] max-sm:leading-4 flex-wrap items-center gap-1.5 text-[11.5px] font-semibold uppercase leading-[21px] tracking-[0.06em] text-navy-60">
                <span>VIDEO CALL</span>
                <svg className="h-1.5 w-1.5 text-navy-60" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
                </svg>
                <span>30 MIN</span>
                <svg className="h-1.5 w-1.5 text-navy-60" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
                </svg>
                <span>ONE-ON-ONE</span>
              </div>
            </div>
          </div>

          {/* 01 CHOOSE A DAY */}
          <div className="mt-[11px] sm:mt-[18px]">
            <p className="font-sans max-sm:text-[10px] max-sm:leading-[18px] text-[11.5px] font-bold uppercase leading-[20.7px] tracking-[0.1em] text-navy-deep">
              <span className="mr-2.5 text-[#C8323A]">01</span>
              CHOOSE A DAY
            </p>
            <div className="mt-2 sm:mt-2.5 grid grid-cols-5 gap-1.5 sm:gap-2">
              {days.map((day) => {
                const isSelected = (selectedDay ?? days[0].id) === day.id;
                return (
                  <a
                    key={day.id}
                    href={day.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Book a call on " + day.id}
                    onClick={(event) => book(event, day.id)}
                    className={`flex cursor-pointer flex-col items-center justify-center h-[53px] sm:h-[60px] rounded-[5px] border text-center transition-colors ${
                      isSelected
                        ? "border-navy-deep bg-navy-deep text-surface"
                        : "border-navy-deep/18 bg-surface text-navy-deep hover:border-dark-60"
                    }`}
                  >
                    <span
                      className={`text-[9px] font-semibold uppercase tracking-[0.1em] ${
                        isSelected ? "text-white/60" : "text-navy-60"
                      }`}
                    >
                      {day.label}
                    </span>
                    <span className="mt-0.5 text-[14px] font-semibold">
                      {day.date}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* 02 PICK A TIME */}
          <div className="mt-[11px] sm:mt-[18px]">
            <p className="font-sans max-sm:text-[10px] max-sm:leading-[18px] text-[11.5px] font-bold uppercase leading-[20.7px] tracking-[0.1em] text-navy-deep">
              <span className="mr-2.5 text-[#C8323A]">02</span>
              PICK A TIME
            </p>
            <a
              href={ROUTES.virtualAppointment}
              target="_blank" rel="noopener noreferrer"
              onClick={(event) => book(event)}
              className="group mt-2 sm:mt-2.5 flex max-sm:h-11 max-sm:text-xs max-sm:px-3 w-full items-center justify-between h-[50px] rounded-[5px] bg-navy-deep px-4 text-[13px] font-medium text-surface transition-colors hover:bg-navy-royal"
            >
              <span className="inline-flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#55D6A0] opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#55D6A0]" />
                </span>
                <span>See live available times</span>
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>

          {/* 03 ASK US ANYTHING */}
          <div className="hidden sm:mt-[18px] sm:block">
            <p className="font-sans max-sm:text-[10px] max-sm:leading-[18px] text-[11.5px] font-bold uppercase leading-[20.7px] tracking-[0.1em] text-navy-deep">
              <span className="mr-2.5 text-[#C8323A]">03</span>
              ASK US ANYTHING
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() =>
                      setSelectedTopic((prev) => (prev === topic ? null : topic))
                    }
                    aria-pressed={isSelected}
                    className={`cursor-pointer rounded-[4px] border px-[9px] py-[5px] text-[11px] font-semibold uppercase leading-[19.8px] tracking-[0.03em] transition-colors ${
                      isSelected
                        ? "border-navy-deep bg-navy-deep text-surface"
                        : "border-transparent bg-[#E6D3A8]/45 text-navy-deep hover:border-gold"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
