"use client";

import Image from "next/image";
import type { Comparison } from "@/content/education";
import { useState } from "react";

export default function GradeComparison({ options, label, kind }: {
  kind: Comparison;
  options: Record<string, string>;
  label: string;
}) {
  const [selected, setSelected] = useState(Object.keys(options)[0]);

  const diagram = kind === "clarity" && !["IF", "SI2"].includes(selected);

  return (
    <div className="mt-6 rounded-lg bg-[#faf8f4] p-5">
      {diagram && (
        <Image src={"/images/journal/lux-edu-clarity-" + selected.toLowerCase() + ".svg"}
          alt={selected + " clarity illustration"} width={220} height={220} unoptimized className="mx-auto mb-5" />
      )}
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
