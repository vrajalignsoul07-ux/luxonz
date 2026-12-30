"use client";

import Image from "next/image";
import type { Comparison } from "@/content/education";
import { useState } from "react";

const tints: Record<string, string> = {
  J: "#fffbb7", I: "#ffffd5", H: "#ffffe4", G: "#fffef0",
  F: "#fffef7", E: "#fffefa", D: "#fff",
};

function CaratRing({ weight }: { weight: string }) {
  return (
    <svg viewBox="0 0 400 440" role="img" aria-label={weight + " carat round diamond on a gold ring"} className="mx-auto mt-2 block w-full max-w-[400px]">
      <g stroke="#916932" strokeWidth="2.8">
        <ellipse cx="200" cy="307" rx="135" ry="132" fill="#e5c17f" />
        <ellipse cx="200" cy="307" rx="116" ry="113" fill="white" />
      </g>
      <path d="M95 246 Q125 201 171 190" fill="none" stroke="#fff3d4" strokeWidth="5.5" strokeLinecap="round" />
      <g transform="translate(200 183)">
        <g style={{ transform: "scale(" + Math.cbrt(Number(weight) / 5) + ")" }}
          className="drop-shadow-[0_4px_5px_#0003] motion-safe:transition-transform motion-safe:duration-300"
          stroke="black" strokeWidth="1.5" fill="white" strokeLinejoin="round">
          <circle r="18" strokeWidth="3" />
          <path d="M-4 -11 6 -9 11 -3 9 6 3 11 -7 9 -11 2 -9 -6Z" />
          <path d="M-4 -11 -3 -18M6 -9 10 -15M11 -3 18 -2M9 6 15 10M3 11 2 18M-7 9 -11 14M-11 2 -18 3M-9 -6 -15 -10M-4 -7 5 0M-7 3 -2 7" />
        </g>
      </g>
    </svg>
  );
}

function ColorDiamond({ grade }: { grade: string }) {
  return (
    <svg viewBox="0 0 400 310" role="img" aria-label={grade + " color diamond"} className="mx-auto my-6 block w-full max-w-[280px]">
      <g transform="translate(0 -70) scale(1 1.43)" stroke="#0a173e" strokeWidth="3" strokeLinejoin="round">
        <path d="M85 86H315L366 121V127L200 226 34 127V121Z" fill={tints[grade]} className="motion-safe:transition-colors motion-safe:duration-300" />
        <path d="M34 121 85 86 101 121ZM299 121 315 86 366 121ZM101 127 200 226V127ZM299 127 200 226 366 127Z" fill="#0a173e" fillOpacity=".09" />
        <path d="M34 121H366M34 127H366M101 121 200 86 299 121" fill="none" />
      </g>
    </svg>
  );
}

export function CaratChart() {
  return (
    <figure className="mt-6 rounded-lg border border-black/5 px-3 py-8 text-center font-sans text-[#0a173e] sm:p-8">
      <figcaption className="mb-8 text-lg font-bold sm:text-[30px]">Round diamond size by carat</figcaption>
      <div className="grid grid-cols-3 gap-y-8">
        {[0.5, 1, 1.5, 2, 2.5, 3].map((weight) => {
          const diameter = 6.5 * Math.cbrt(weight);
          return (
            <div key={weight}>
              <div className="mx-auto grid aspect-square w-full max-w-[160px] place-items-center">
                <Image src="/images/journal/lux-edu-clarity-fl.svg" alt="" width={160} height={160} unoptimized style={{ width: diameter * 10 + "%", height: "auto" }} />
              </div>
              <strong className="block text-xs sm:text-2xl">{weight} carat</strong>
              <span className="text-[11px] text-[#4a5168] sm:text-xl">about {diameter.toFixed(1)} mm</span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

export default function GradeComparison({ options, label, kind }: {
  kind: Comparison;
  options: Record<string, string>;
  label: string;
}) {
  const grades = Object.keys(options);
  const [selected, setSelected] = useState(kind === "cut" ? "Excellent" : kind === "color" ? "D" : grades[0]);

  if (kind !== "symmetry") {
    const cut = kind === "cut";
    const carat = kind === "carat";
    const values = kind === "clarity" ? ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1"] : grades;
    const title = cut ? "Diamond cut" : carat ? "Carat size" : kind === "color" ? "Diamond color" : "10x magnification";
    return (
      <div className="mt-[30px] rounded-lg border border-black bg-white p-[15px] text-center [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif] tracking-[0.5px] text-[#333]">
        <h3 className="text-[15px] leading-6 font-bold text-black uppercase">{title} simulator</h3>
        {kind === "clarity" && (
          <>
            <p className="mt-1 mb-3 text-[11px] leading-5 tracking-wide">Choose a grade to see typical inclusions</p>
            <div className="relative mx-auto aspect-square w-full max-w-[400px]" role="img" aria-label={selected + " clarity at 10x"}>
              {values.filter(value => value !== "IF").map(value => (
                <Image key={value} src={"/images/journal/lux-edu-clarity-" + value.toLowerCase() + ".svg"}
                  alt="" fill unoptimized className={value === selected || (selected === "IF" && value === "FL") ? "opacity-100" : "opacity-0"} />
              ))}
              {selected === "IF" && <span className="absolute top-[16%] left-[25%] h-px w-[2%] rotate-45 bg-[#0a173e]/50" />}
            </div>
          </>
        )}
        {cut && (
          <div className="relative mx-auto my-[15px] aspect-[400/330] w-full max-w-[400px]" role="img" aria-label={selected + " cut. " + options[selected]}>
            {grades.map(grade => (
              <Image key={grade} src={"/images/journal/lux-edu-cut-" + grade.toLowerCase().replace(" ", "-") + ".svg"}
                alt="" fill unoptimized className={grade === selected ? "opacity-100" : "opacity-0"} />
            ))}
          </div>
        )}
        {carat && <CaratRing weight={selected} />}
        {kind === "color" && <ColorDiamond grade={selected} />}
        <div role="group" aria-label={label} className={"mt-2.5 grid gap-[5px] " + (cut ? "grid-cols-3" : carat ? "grid-cols-5 sm:grid-cols-10" : "grid-cols-7")}>
          {values.map(value => (
            <button key={value} type="button" aria-pressed={value === selected} onClick={() => setSelected(value)}
              className="min-h-10 cursor-pointer rounded border border-[#ccc] bg-white text-[11px] leading-3 font-semibold tracking-normal text-[#555] uppercase transition-colors duration-200 hover:border-black aria-pressed:border-black aria-pressed:bg-black aria-pressed:font-bold aria-pressed:text-white sm:min-h-[34px]">
              {value}
            </button>
          ))}
        </div>
        <p className={"mt-[5px] border-t border-black/10 pt-[15px] leading-[1.6] " + (carat ? "text-[11px] leading-[27px]" : "min-h-[52px] text-xs font-medium")} aria-live="polite">
          {carat ? <><span className="sr-only">{selected} carats. {options[selected]}</span>Carat measures weight. A 2 carat round diamond is about a quarter wider than a 1 carat round with similar proportions.</> : selected + ": " + options[selected]}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-lg bg-[#faf8f4] p-5">
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {Object.keys(options).map((value) => (
          <button key={value} type="button" aria-pressed={value === selected}
            onClick={() => setSelected(value)}
            className="min-h-10 flex-auto cursor-pointer rounded border border-dark/20 bg-white px-3 text-sm transition-colors hover:border-dark aria-pressed:bg-dark aria-pressed:text-white">
            {value}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-sm leading-6">{options[selected]}</p>
    </div>
  );
}
