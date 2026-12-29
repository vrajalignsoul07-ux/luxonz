"use client";

import ImageIcon from "next/image";
import { useEffect, useRef, useState } from "react";

const source = "https://cdn.shopify.com/s/files/1/0716/8635/7183/files/";
const count = 100;
// Load evenly spaced angles first, then fill the gaps.
const order = [0, 2, 1, 3].flatMap((offset) =>
  Array.from({ length: count / 4 }, (_, i) => i * 4 + offset)
);

export default function ProductSpin({ sequence, name, onClose }: {
  sequence: string;
  name: string;
  onClose: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const position = useRef(0);
  const drag = useRef<number | null>(null);
  const hover = useRef<number | null>(null);
  const draw = useRef(() => {});
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    const frames = new Map<number, HTMLImageElement>();
    let stopped = false;
    let next = 0;
    let last = -1;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0;
    let animation = 0;
    let previousTime = 0;

    const paint = () => {
      const angle = ((current % count) + count) % count;
      const lower = Math.floor(angle);
      const first = frames.get(lower);
      const second = frames.get((lower + 1) % count);
      // Blend adjacent angles for sub-frame motion, including the final wrap to zero.
      if (!reducedMotion.matches && first && second && angle !== lower) {
        if (last === angle) return;
        context.drawImage(first, 0, 0, 800, 800);
        context.globalAlpha = angle - lower;
        context.drawImage(second, 0, 0, 800, 800);
        context.globalAlpha = 1;
        last = angle;
        return;
      }
      const target = Math.round(angle) % count;
      for (let distance = 0; distance <= count / 2; distance++) {
        for (const index of [target + distance, target - distance]) {
          const key = (index + count) % count;
          const image = frames.get(key);
          if (!image) continue;
          if (last !== key) context.drawImage(image, 0, 0, 800, 800);
          last = key;
          return;
        }
      }
    };

    // Keep pointer updates separate from rendering and ease through the 0/99 seam.
    function tick(time: number) {
      animation = 0;
      const dt = previousTime ? Math.min(time - previousTime, 32) : 16;
      previousTime = time;
      const delta = position.current - current;
      if (reducedMotion.matches || Math.abs(delta) < 0.01) {
        current = position.current;
        previousTime = 0;
      } else {
        const step = delta * (1 - Math.exp(-dt / 65));
        // Catch up on quick swipes without queuing a long spin after release.
        const limit = dt * (0.06 + Math.abs(delta) * 0.006);
        current += Math.max(-limit, Math.min(limit, step));
        animation = requestAnimationFrame(tick);
      }
      paint();
    }

    draw.current = () => {
      if (!animation) animation = requestAnimationFrame(tick);
    };

    async function load() {
      while (!stopped && next < count) {
        const index = order[next++];
        const image = new Image();
        image.src = source + sequence + (index + 1) + ".jpg?width=800";
        try {
          await image.decode();
        } catch {
          continue;
        }
        if (stopped) return;
        frames.set(index, image);
        if (frames.size === 24) setStatus("ready");
        if (index === 0 || frames.size >= 24) draw.current();
      }
    }

    Promise.all(Array.from({ length: 6 }, load)).then(() => {
      if (stopped) return;
      setStatus(frames.size < 2 ? "failed" : "ready");
      draw.current();
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(animation);
      frames.clear();
    };
  }, [sequence]);

  function rotate(frame: number) {
    position.current = frame;
    draw.current();
  }

  return (
    <>
      <canvas
        className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing"
        ref={canvas}
        width={800}
        height={800}
        tabIndex={0}
        aria-label={name + " 360 degree view. Drag or use the arrow keys to rotate."}
        onPointerDown={(event) => {
          if (!event.isPrimary) return;
          hover.current = null;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = event.clientX;
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onPointerLeave={() => { hover.current = null; }}
        onPointerMove={(event) => {
          if (!event.isPrimary) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (drag.current !== null) {
            rotate(position.current - (event.clientX - drag.current) * count / (rect.width * 1.2));
            drag.current = event.clientX;
          } else if (event.pointerType === "mouse") {
            if (hover.current !== null) {
              rotate(position.current + (event.clientX - hover.current) * count / rect.width);
            }
            hover.current = event.clientX;
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") onClose();
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            rotate(position.current + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
      />
      {status !== "ready" && (
        <span role="status" className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-[20px] bg-white px-2.5 py-[5px] text-[12px] leading-[1.3]">
          {status === "loading" ? "Loading..." : "360\u00b0 view unavailable"}
        </span>
      )}
    </>
  );
}

export function CardRotation({ sequence, name, active, onToggle }: {
  sequence: string;
  name: string;
  active: boolean;
  onToggle: (active: boolean) => void;
}) {
  return (
    <>
      {active && <ProductSpin key={sequence} sequence={sequence} name={name} onClose={() => onToggle(false)} />}
      <button type="button"
        className={active
          ? "absolute bottom-5 left-4 z-10 grid h-6 w-[52px] cursor-pointer place-items-center rounded-full bg-white text-[11px] font-semibold text-[#0a173e] shadow-md"
          : "absolute bottom-[14px] left-[15px] z-10 cursor-pointer max-[769px]:bottom-1 max-[769px]:left-1 max-[769px]:w-12"}
        aria-label={(active ? "Close" : "Open") + " 360 degree view of " + name}
        aria-pressed={active}
        onClick={() => onToggle(!active)}
      >
        {active ? "Close" : <ImageIcon src="/icons/360.svg" alt="" width={63} height={37} unoptimized />}
      </button>
    </>
  );
}
