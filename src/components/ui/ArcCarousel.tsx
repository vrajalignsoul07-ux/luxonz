"use client";

import Image from "next/image";
import Link from "next/link";
import {
  animate,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  motion,
  MotionConfig,
  useInView,
  type PanInfo,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { StyleSlideItem } from "@/types/landing.types";

const ARC_EASE = [0.22, 1, 0.36, 1] as const;
const SLIDE_DURATION_S = 0.8;
const TRACK_EASE = [0.25, 0.1, 0.25, 1] as const;
const SWIPE_THRESHOLD_PX = 40;

const textVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -48 : 48,
    opacity: 0,
  }),
};


type CarouselItem = StyleSlideItem & { reflectionAt?: string };

function SlideImage({ item, sizes }: { item: CarouselItem; sizes: string }) {
  const image = (
    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      sizes={sizes}
      draggable={false}
      className="pointer-events-none object-contain object-center mix-blend-multiply brightness-[1.06] contrast-[1.08]"
    />
  );

  if (!item.reflectionAt) return image;

  const edge = item.reflectionAt;
  return (
    <div className="pointer-events-none grid h-full w-full place-items-center [container-type:size]">
      <div className="relative aspect-square w-[min(100cqw,100cqh)]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes={sizes}
          draggable={false}
          style={{ clipPath: `inset(0 0 calc(100% - ${edge}) 0)` }}
          className="pointer-events-none object-contain object-center mix-blend-multiply brightness-[1.06] contrast-[1.08]"
        />
        <Image
          src={item.image}
          alt=""
          fill
          sizes={sizes}
          draggable={false}
          style={{
            transformOrigin: `center ${edge}`,
            transform: "scaleY(-1.15)",
            filter: "blur(1.3px) saturate(0.4)",
            maskImage: `linear-gradient(to top, transparent calc(100% - ${edge}), rgb(0 0 0 / 60%) calc(100% - ${edge}), transparent calc(130% - ${edge}))`,
          }}
          className="pointer-events-none object-contain object-center mix-blend-multiply brightness-[1.06] contrast-[1.08]"
        />
      </div>
    </div>
  );
}

// The picture and caption share one fractional position, including during a drag.
function TrackSlot({
  position, index, count, step, caption = false, children,
}: {
  position: MotionValue<number>;
  index: number;
  count: number;
  step: number;
  caption?: boolean;
  children: React.ReactNode;
}) {
  const x = useTransform(() => {
    const distance = index - position.get();
    const slot = distance - count * Math.round(distance / count);
    return slot * step;
  });

  return (
    <motion.div
      style={{ x, width: caption ? "100%" : step - 30 }}
      className={caption
        ? "col-start-1 row-start-1"
        : "pointer-events-none absolute h-[175px] lg:h-[205px] xl:h-[225px]"}
    >
      {children}
    </motion.div>
  );
}

function MobileSlide({ item, index, count, position }: {
  item: CarouselItem;
  index: number;
  count: number;
  position: MotionValue<number>;
}) {
  const slot = useTransform(() => {
    const distance = index - position.get();
    return distance - count * Math.round(distance / count);
  });
  const x = useTransform(slot, value => value * 43 + "vw");
  const y = useTransform(slot, [-1, 0, 1], ["-12vw", "0vw", "-12vw"]);
  const scale = useTransform(slot, [-1, 0, 1], [0.56, 1, 0.56]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, scale }}
      className="pointer-events-none absolute aspect-square w-[57vw] max-w-[270px]"
    >
      <SlideImage item={item} sizes="(max-width: 474px) 57vw, 270px" />
    </motion.div>
  );
}

function Caption({ item, active }: { item: CarouselItem; active: boolean }) {
  return (
    <>
      <Link
        href={item.href}
        tabIndex={active ? 0 : -1}
        className="font-[family-name:var(--font-afacad)] text-[22px] font-semibold leading-[1.1] tracking-normal text-ink-deep transition-colors hover:text-burgundy sm:text-[26px] lg:text-[30px]"
      >
        {item.title}
      </Link>
      <p className="mt-2 sm:mt-5 max-w-[600px] font-[family-name:var(--font-afacad)] text-[16px] font-normal leading-[1.3] tracking-normal text-ink-deep sm:text-[19px] lg:text-[22px]">
        {item.description}
      </p>
    </>
  );
}

interface ArcCarouselProps {
  title: string;
  headingId: string;
  itemLabel: string;
  items: CarouselItem[];
  initialIndex: number;
  followDrag?: boolean;
}

export default function ArcCarousel({
  title, headingId, itemLabel, items, initialIndex, followDrag = false,
}: ArcCarouselProps) {
  const total = items.length;
  const sectionRef = useRef<HTMLElement>(null);
  const hasEnteredView = useInView(sectionRef, { once: true, amount: "some" });

  // Unbounded track counter so the slides glide continuously without jumping on wrap
  const [navState, setNavState] = useState<{ index: number; direction: number }>({
    index: initialIndex,
    direction: 1,
  });
  const [viewportWidth, setViewportWidth] = useState<number>(1440);

  const position = useMotionValue(initialIndex);
  const reduceMotion = useReducedMotion();
  const dragOrigin = useRef(initialIndex);
  const mobile = viewportWidth < 640;
  const step = mobile ? viewportWidth * 0.43 : (viewportWidth + 30) / 5;
  const continuous = followDrag && viewportWidth >= 640;
  const trackCursor = navState.index;
  const activeIndex = ((trackCursor % total) + total) % total;
  const direction = navState.direction;
  const activeItem = items[activeIndex];

  useEffect(() => {
    const syncWidth = () => setViewportWidth(window.innerWidth);
    syncWidth();
    window.addEventListener("resize", syncWidth, { passive: true });
    return () => window.removeEventListener("resize", syncWidth);
  }, []);

  const settle = useCallback((target: number) => {
    position.stop();
    if (reduceMotion) position.set(target);
    else animate(position, target, { duration: SLIDE_DURATION_S, ease: TRACK_EASE });
  }, [position, reduceMotion]);

  useEffect(() => {
    if (continuous || mobile) settle(trackCursor);
    else position.set(trackCursor);
    return () => position.stop();
  }, [continuous, mobile, position, settle, trackCursor]);

  function panTrack(_event: PointerEvent, info: PanInfo) {
    position.set(dragOrigin.current - info.offset.x / step);
  }

  function releaseTrack(event: PointerEvent, info: PanInfo) {
    const current = position.get();
    let target = Math.round(current);
    if (event.type === "pointercancel") target = trackCursor;
    else if (mobile && target === trackCursor && Math.abs(info.offset.x) >= SWIPE_THRESHOLD_PX) {
      target -= Math.sign(info.offset.x);
    } else if (target === trackCursor && Math.abs(info.velocity.x) > 300 && Math.abs(info.offset.x) > 10) {
      target -= Math.sign(info.velocity.x);
    }
    if (target === trackCursor) settle(target);
    else setNavState({ index: target, direction: Math.sign(target - trackCursor) });
  }

  const goPrev = useCallback(() => {
    setNavState((prev) => ({
      index: prev.index - 1,
      direction: -1,
    }));
  }, []);

  const goNext = useCallback(() => {
    setNavState((prev) => ({
      index: prev.index + 1,
      direction: 1,
    }));
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  }

  function handleDragEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    if (info.offset.x <= -SWIPE_THRESHOLD_PX || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x >= SWIPE_THRESHOLD_PX || info.velocity.x > 300) {
      goPrev();
    }
  }

  const panHandlers = {
    onPanStart: () => {
      position.stop();
      dragOrigin.current = position.get();
    },
    onPan: panTrack,
    onPanEnd: releaseTrack,
  };

  const trackDrag = {
    drag: "x" as const,
    dragConstraints: { left: 0, right: 0 },
    dragElastic: 0.35,
    dragMomentum: false,
    onDragEnd: handleDragEnd,
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-labelledby={headingId}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative isolate w-full overflow-hidden bg-surface pt-8 pb-14 sm:pt-16 sm:pb-16 focus:outline-none focus-visible:ring-1 focus-visible:ring-dark-20 lg:py-14"
      >
        {/* Centered Serif Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={hasEnteredView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, ease: ARC_EASE }}
          className="w-full px-6 text-center"
        >
          <h2
            id={headingId}
            className="font-serif text-[clamp(28px,9vw,36px)] font-normal uppercase leading-[1.3] tracking-[0.6px] text-ink-deep sm:text-[36px] lg:text-[40px]"
          >
            {title}
          </h2>
        </motion.div>

        {/* Keep spare slides offscreen for continuous wraparound. */}
        <motion.div
          {...(continuous ? panHandlers : trackDrag)}
          className="relative mt-6 hidden cursor-grab touch-pan-y select-none active:cursor-grabbing h-[280px] w-full items-center justify-center sm:flex lg:mt-8 lg:h-[360px] xl:h-[440px]"
        >
          {Array.from({ length: total * 2 }, (_, trackIndex) => {
            const item = items[trackIndex % total];
            const count = total * 2;
            const distance = trackIndex - trackCursor;
            const slot = ((distance % count + count + count / 2) % count) - count / 2;
            const visible = Math.abs(slot) <= 2;
            const outer = Math.abs(slot) >= 2;
            if (continuous) {
              return (
                <TrackSlot key={trackIndex} position={position} index={trackIndex} count={count} step={step}>
                  <motion.div
                    aria-hidden={!visible}
                    initial={false}
                    animate={{
                      y: outer ? -125 : slot === 0 ? 22.5 : 5,
                      scale: outer ? 0.9 : 1.25,
                      opacity: hasEnteredView ? 1 : 0,
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="relative h-full w-full"
                  >
                    <SlideImage item={item} sizes="25vw" />
                  </motion.div>
                </TrackSlot>
              );
            }

            return (
              <motion.div
                key={trackIndex}
                initial={false}
                animate={{ x: slot * step }}
                transition={{
                  duration: Math.abs(slot) > 3 ? 0 : SLIDE_DURATION_S,
                  ease: TRACK_EASE,
                }}
                style={{ width: step - 30, pointerEvents: "none" }}
                aria-hidden={!visible}
                className="absolute h-[175px] will-change-transform lg:h-[205px] xl:h-[225px]"
              >
                <motion.div
                  initial={false}
                  animate={{
                    y: outer ? -90 : slot === 0 ? 22.5 : 5,
                    scale: outer ? 0.9 : 1.25,
                    opacity: visible && hasEnteredView ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="relative h-full w-full"
                >
                  <SlideImage item={item} sizes="25vw" />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          {...panHandlers}
          className="relative mt-5 flex h-[min(85vw,390px)] w-full touch-pan-y cursor-grab items-center justify-center select-none active:cursor-grabbing sm:hidden"
        >
          {items.map((item, index) => (
            <MobileSlide key={item.id} item={item} index={index} count={total} position={position} />
          ))}
        </motion.div>

        {/* Caption and navigation */}
        <div className="relative mx-auto flex max-w-[700px] items-center justify-center px-12 text-center sm:mt-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous ${itemLabel}`}
            className="absolute left-1 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center text-black sm:left-0"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 5 8.5 12l7 7" />
            </svg>
          </button>

          <div className="relative grid min-h-[96px] w-full items-center overflow-hidden">
            {continuous ? items.map((item, index) => (
              <TrackSlot key={item.id} position={position} index={index} count={total} step={step} caption>
                <motion.div
                  initial={false}
                  animate={{ opacity: index === activeIndex ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeInOut" }}
                  aria-hidden={index !== activeIndex}
                  style={{ pointerEvents: index === activeIndex ? "auto" : "none" }}
                  className="flex flex-col items-center justify-center"
                >
                  <Caption item={item} active={index === activeIndex} />
                </motion.div>
              </TrackSlot>
            )) : (
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={activeItem.id}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="col-start-1 row-start-1 flex flex-col items-center justify-center"
              >
                <Caption item={activeItem} active />
              </motion.div>
            </AnimatePresence>
            )}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={`Next ${itemLabel}`}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center text-black sm:right-0"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>
    </MotionConfig>
  );
}
