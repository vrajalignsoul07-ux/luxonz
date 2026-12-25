import type { CSSProperties } from "react";

export default function HeroSnowfall() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[3] overflow-hidden motion-reduce:hidden"
      aria-hidden="true"
    >
      {Array.from({ length: 38 }, (_, index) => {
        const n = index + 1;
        const size = 2 + (n % 4);
        const style: CSSProperties & { "--drift": string } = {
          left: `${(63 * n) % 100}%`,
          width: size,
          height: size,
          opacity: 0.35 + (n % 5) * 0.12,
          animationDuration: `${9 + ((7 * n) % 9)}s`,
          animationDelay: `-${(13 * n) % 17}s`,
          "--drift": `${12 * ((n % 7) - 3)}px`,
        };
        return (
          <i
            key={n}
            style={style}
            className="animate-snow-fall absolute -top-3 rounded-full bg-white/85 blur-[0.4px]"
          />
        );
      })}
    </div>
  );
}
