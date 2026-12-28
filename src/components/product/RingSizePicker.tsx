"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const sizes = Array.from({ length: 35 }, (_, i) => String(3 + i / 4));

type UnitKey = "circumference" | "diameter" | "europe" | "uk";

const UNIT_OPTIONS: { key: UnitKey; label: string }[] = [
  { key: "circumference", label: "Circumference (mm)" },
  { key: "diameter", label: "Diameter (mm)" },
  { key: "europe", label: "Europe" },
  { key: "uk", label: "UK & Australia" },
];

const CONVERSION_DATA: Record<UnitKey, { value: string; us: string }[]> = {
  circumference: [
    { value: "44.2", us: "3" },
    { value: "45.5", us: "3.5" },
    { value: "46.8", us: "4" },
    { value: "48.0", us: "4.5" },
    { value: "49.3", us: "5" },
    { value: "50.6", us: "5.5" },
    { value: "51.9", us: "6" },
    { value: "53.1", us: "6.5" },
    { value: "54.4", us: "7" },
    { value: "55.7", us: "7.5" },
    { value: "57.0", us: "8" },
    { value: "58.3", us: "8.5" },
    { value: "59.5", us: "9" },
    { value: "60.8", us: "9.5" },
    { value: "62.1", us: "10" },
    { value: "63.4", us: "10.5" },
    { value: "64.6", us: "11" },
    { value: "65.9", us: "11.5" },
    { value: "67.2", us: "12" },
    { value: "68.5", us: "12.5" },
    { value: "69.7", us: "13" },
    { value: "71", us: "13.5" },
  ],
  diameter: [
    { value: "14.1", us: "3" },
    { value: "14.5", us: "3.5" },
    { value: "14.9", us: "4" },
    { value: "15.3", us: "4.5" },
    { value: "15.7", us: "5" },
    { value: "16.1", us: "5.5" },
    { value: "16.5", us: "6" },
    { value: "16.9", us: "6.5" },
    { value: "17.3", us: "7" },
    { value: "17.7", us: "7.5" },
    { value: "18.1", us: "8" },
    { value: "18.5", us: "8.5" },
    { value: "19.0", us: "9" },
    { value: "19.4", us: "9.5" },
    { value: "19.8", us: "10" },
    { value: "20.2", us: "10.5" },
    { value: "20.6", us: "11" },
    { value: "21.0", us: "11.5" },
    { value: "21.4", us: "12" },
    { value: "21.8", us: "12.5" },
    { value: "22.2", us: "13" },
    { value: "22.6", us: "13.5" },
  ],
  europe: [
    { value: "44", us: "3" },
    { value: "47", us: "4" },
    { value: "48", us: "4.5" },
    { value: "49", us: "5" },
    { value: "52", us: "6" },
    { value: "53", us: "6.5" },
    { value: "54", us: "7" },
    { value: "57", us: "8" },
    { value: "58", us: "8.5" },
    { value: "61", us: "9.5" },
    { value: "62", us: "10" },
    { value: "63", us: "10.5" },
    { value: "66", us: "11.5" },
    { value: "67", us: "12" },
    { value: "68", us: "12.5" },
    { value: "70", us: "13" },
  ],
  uk: [
    { value: "F1/2", us: "3" },
    { value: "G1/2", us: "3.5" },
    { value: "H1/2", us: "4" },
    { value: "I1/2", us: "4.5" },
    { value: "J1/2", us: "5" },
    { value: "K1/2", us: "5.5" },
    { value: "L1/2", us: "6" },
    { value: "M1/2", us: "6.5" },
    { value: "N1/2", us: "7" },
    { value: "O1/2", us: "7.5" },
    { value: "P1/2", us: "8" },
    { value: "Q1/2", us: "8.5" },
    { value: "R1/2", us: "9" },
    { value: "S1/2", us: "9.5" },
    { value: "T1/2", us: "10" },
    { value: "U1/2", us: "10.5" },
    { value: "V1/2", us: "11" },
    { value: "W1/2", us: "11.5" },
    { value: "X1/2", us: "12" },
    { value: "Z", us: "12.5" },
    { value: "Z+1", us: "13" },
    { value: "Z+2", us: "13.5" },
  ],
};

const MEASURE_STEPS = [
  {
    step: 1,
    image: "https://cdn.shopify.com/s/files/1/0716/8635/7183/files/step1.png?v=1764806793",
    caption: "Wrap a non-stretchable string around your finger",
  },
  {
    step: 2,
    image: "https://cdn.shopify.com/s/files/1/0716/8635/7183/files/step2.png?v=1764806793",
    caption: "Mark with a red pen the meeting point on both parts of the string",
  },
  {
    step: 3,
    image: "https://cdn.shopify.com/s/files/1/0716/8635/7183/files/step3.png?v=1764806793",
    caption: "Put the string next to the ruler, enter your measured number",
  },
];

export function useRingSize() {
  const [size, setSize] = useState("");
  const [error, setError] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function validate() {
    if (size) return true;
    setError(true);
    trigger.current?.focus({ preventScroll: true });
    trigger.current?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    return false;
  }

  return { size, setSize, trigger, error, setError, validate };
}

export function SizeError() {
  return <p role="alert" id="size-error" className="my-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-[#d32f2f]">Please select a ring size before adding to cart.</p>;
}

export default function RingSizePicker({ selection }: { selection: ReturnType<typeof useRingSize> }) {
  const { size, setSize, trigger, error, setError } = selection;
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"main" | "converter">("main");
  const [unit, setUnit] = useState<UnitKey>("circumference");
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const guide = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const unitRows = CONVERSION_DATA[unit];
  const convertedUs = unitRows.find((row) => row.value === selectedValue)?.us ?? "-";

  function openGuide() {
    setView("main");
    guide.current?.showModal();
  }

  function focusOption(index: number) {
    setOpen(true);
    requestAnimationFrame(() => list.current?.querySelectorAll("button")[Math.max(0, Math.min(index, sizes.length - 1))]?.focus());
  }

  return (
    <div className="mt-7 flex flex-wrap items-center gap-2.5">
      <span id="size-label">Ring Size:</span>
      <div className="relative" onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }} onKeyDown={(event) => {
        const index = Number((event.target as HTMLElement).dataset.index ?? Math.max(0, sizes.indexOf(size)));
        if (event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
          event.preventDefault();
          focusOption(event.key === "Home" ? 0 : event.key === "End" ? sizes.length - 1 : !open ? index : index + (event.key === "ArrowDown" ? 1 : -1));
        }
      }}>
        <button ref={trigger} type="button" id="ring-size" role="combobox" aria-controls="size-options" aria-labelledby="size-label ring-size" aria-expanded={open} aria-invalid={error} aria-describedby={error ? "size-error" : undefined} aria-haspopup="listbox" onClick={() => setOpen(!open)} className="flex h-11 w-[200px] cursor-pointer items-center justify-between rounded-[10px] border border-[#bfc3cc] bg-white px-[15px] text-sm aria-invalid:border-[#d32f2f]">
          {size || "Select Ring Size"}<span className="-mt-1 size-2 rotate-45 border-r-2 border-b-2" />
        </button>
        <div hidden={!open} ref={list} id="size-options" role="listbox" aria-label="Ring size" className="absolute top-[49px] z-20 max-h-[min(400px,45dvh)] w-full overflow-y-auto overscroll-contain rounded-lg border border-[#e5e5e5] bg-white shadow-[0_4px_12px_#0001]">
          {sizes.map((value, index) => <button type="button" role="option" aria-selected={size === value} data-index={index} key={value} className="block h-[47px] w-full cursor-pointer px-[15px] text-left text-[15px] hover:bg-[#faf8f3] aria-selected:bg-[#eee9df]" onClick={() => {
            setSize(value);
            setError(false);
            setOpen(false);
            trigger.current?.focus({ preventScroll: true });
          }}>{value}</button>)}
        </div>
      </div>

      <button type="button" onClick={openGuide} className="ml-auto cursor-pointer text-xs underline underline-offset-4">
        Size Guide
      </button>

      {/* Luxumoon-Matched "FIND YOUR SIZE" Modal */}
      <dialog
        ref={guide}
        aria-label="Find Your Size"
        onClick={(e) => {
          if (e.target === e.currentTarget) guide.current?.close();
        }}
        className="m-auto max-h-[90dvh] w-[min(94vw,720px)] overflow-y-auto rounded-[16px] bg-white p-0 text-black shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative px-6 py-9 sm:px-10 sm:py-10">
          {/* Close Button */}
          <button
            type="button"
            aria-label="Close size guide"
            onClick={() => guide.current?.close()}
            className="absolute right-[15px] top-[15px] grid size-8 cursor-pointer place-items-center rounded-full text-[24px] leading-none text-[#666] transition-colors duration-200 hover:bg-[#f2f2f2] hover:text-black"
          >
            ×
          </button>

          {/* Back Button (Converter View only) */}
          {view === "converter" && (
            <button
              type="button"
              onClick={() => setView("main")}
              className="absolute left-5 top-[18px] cursor-pointer text-[14px] font-medium text-[#333] transition hover:text-black"
            >
              ← Back
            </button>
          )}

          {/* Header */}
          <div className="mx-auto mb-7 max-w-[640px] text-center">
            <h2 className="mb-[10px] font-serif text-[28px] font-normal leading-none tracking-[0.5px] text-black sm:text-[32px]">
              FIND YOUR SIZE
            </h2>
            <p className="font-[family-name:var(--font-afacad)] text-[14px] font-normal leading-[27px] text-black">
              Choose how you&apos;d like to find your ring size:
            </p>
          </div>

          <div className="mx-auto max-w-[640px]">
            {view === "main" ? (
              <>
                {/* Clickable Converter Option Card */}
                <button
                  type="button"
                  onClick={() => setView("converter")}
                  className="mb-8 flex w-full cursor-pointer items-center gap-4 rounded-[12px] border border-[#e5e5e5] bg-white p-4 text-left transition hover:border-[#333] hover:bg-[#fafafa]"
                >
                  <Image
                    src="https://cdn.shopify.com/s/files/1/0716/8635/7183/files/conver-ring.png?v=1764806871"
                    alt="Convert Ring"
                    width={52}
                    height={52}
                    unoptimized
                    className="size-[52px] shrink-0 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-sans text-[15px] font-semibold text-black">
                      Convert Size From Other Units
                    </h3>
                    <p className="font-[family-name:var(--font-afacad)] text-[14px] text-[#555]">
                      Find your ring size by converting from other units.
                    </p>
                  </div>
                  <span aria-hidden="true" className="pr-1 text-[28px] font-light leading-none text-[#555]">
                    ›
                  </span>
                </button>

                {/* Measure Your Finger Section */}
                <div className="border-t border-[#eeeeee] pt-7">
                  <div className="mb-5 text-center">
                    <h3 className="font-serif text-[22px] font-normal text-black">
                      Measure Your Finger
                    </h3>
                    <p className="mt-1 font-[family-name:var(--font-afacad)] text-[14px] text-[#555]">
                      Measure your finger with 3 easy steps with home instruments
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {MEASURE_STEPS.map(({ step, image, caption }) => (
                      <div key={step} className="text-center">
                        <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#f7f7f7]">
                          <Image
                            src={image}
                            alt={`Step ${step}`}
                            fill
                            sizes="200px"
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <p className="mt-2.5 font-sans text-[13px] font-semibold text-black">
                          Step {step}
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-afacad)] text-[13px] leading-[1.45] text-[#555]">
                          {caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div>
                <div className="mb-5 text-center">
                  <h3 className="font-serif text-[22px] font-normal text-black">
                    Convert Size From Other Units
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-afacad)] text-[14px] text-[#555]">
                    Measure your finger with 3 easy steps with home instruments
                  </p>
                </div>

                {/* Unit Selector */}
                <div className="mb-5 flex justify-center">
                  <select
                    id="unitSelector"
                    value={unit}
                    onChange={(e) => {
                      setUnit(e.target.value as UnitKey);
                      setSelectedValue(null);
                    }}
                    className="w-full max-w-[320px] cursor-pointer rounded-[6px] border border-[#e5e5e5] bg-white px-[15px] py-[12px] font-sans text-[14px] text-black outline-none transition focus:border-[#333]"
                  >
                    {UNIT_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 5-Column Size Button Grid */}
                <div className="grid grid-cols-3 gap-[10px] sm:grid-cols-5">
                  {unitRows.map((row) => {
                    const isSelected = selectedValue === row.value;
                    return (
                      <button
                        key={row.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedValue(row.value)}
                        className={`h-[35.2px] cursor-pointer rounded-[6px] border px-2 py-[10px] text-[12px] leading-none transition-all duration-200 ${
                          isSelected
                            ? "border-[#333] bg-[#333] text-white"
                            : "border-[#e5e5e5] bg-white text-black hover:border-[#333] hover:bg-[#fafafa]"
                        }`}
                      >
                        {row.value}
                      </button>
                    );
                  })}
                </div>

                {/* Output Box */}
                <div className="mt-5 flex w-full items-center justify-center gap-2 rounded-[8px] border border-[#ececec] bg-[#f8f8f8] px-5 py-4 text-center">
                  <span className="font-sans text-[14px] font-medium text-[#555]">
                    Your US Size:
                  </span>
                  <strong className="font-serif text-[22px] font-medium text-black">
                    {convertedUs}
                  </strong>
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
