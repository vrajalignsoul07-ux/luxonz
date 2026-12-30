"use client";

import { useEffect, useRef } from "react";

export default function HeadingUnderline({ className }: { className: string }) {
  const line = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = line.current;
    if (!element || !("IntersectionObserver" in window)) return;

    element.classList.add("underline-pending");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.replace("underline-pending", "draw-underline");
      observer.disconnect();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove("underline-pending", "draw-underline");
    };
  }, []);

  return (
    <svg ref={line} aria-hidden="true" viewBox="0 0 400 10" fill="none"
      preserveAspectRatio="none" className={className}>
      <path pathLength="1" d="M2 8 Q200 -1 398 8" stroke="#ce3137" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
