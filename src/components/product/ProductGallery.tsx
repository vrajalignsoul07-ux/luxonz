"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ProductSpin from "./ProductSpin";




export default function ProductGallery({ base, front, sequence, name, photos, studio, videoSrc }: {
  base: string; front: string; sequence: string | null; name: string; photos: string[]; studio: boolean; videoSrc?: string;
}) {
  const angles = ["angle.jpg", "profile.jpg", "studio.jpg"];
  const tabs = ["Images", ...(sequence ? ["360°"] : []), ...(studio || videoSrc ? ["Videos"] : [])];
  const [angle, setAngle] = useState(0);
  const [spin, setSpin] = useState(false);
  const [weight, setWeight] = useState(1);
  const [tab, setTab] = useState(0);
  const [slide, setSlide] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const [large, setLarge] = useState(front);

  const imagePath = (file: string) => file.startsWith("/") ? file : base + file;

  function photo(file: string) {
    return <button className="relative block size-full cursor-zoom-in" onClick={() => {
      setLarge(file);
      zoom.current?.showModal();
    }}>
      <Image src={imagePath(file)} alt={name} fill unoptimized className="object-cover" loading={file === front ? "eager" : "lazy"} />
    </button>;
  }

  const rotation = !sequence ? null : spin ? <ProductSpin sequence={sequence} name={name} onClose={() => setSpin(false)} /> :
    <button className="relative size-full cursor-grab" onClick={() => setSpin(true)} onMouseEnter={() => setSpin(true)}>
      <Image src={base + (studio && front === "front.jpg" ? "spin.jpg" : front)} alt="View in 360 degrees" fill unoptimized className="object-cover" />
    </button>;
  const video = (studio || videoSrc) && <video src={videoSrc ?? "/videos/bellarose.mp4"} poster={base + (studio ? "poster.jpg" : front)} autoPlay muted loop playsInline controls className="size-full object-cover" />;
  const comparison = <>
    <Image src={base + "hand.jpg"} alt="Compare carat sizes on a hand" fill unoptimized className="object-cover" />
    <Image src={base + "stone.png"} alt="" width={50} height={60} unoptimized className="absolute top-[50%] left-[50%] -translate-1/2 -rotate-[25deg] transition-[width]" style={{width: 7 * Math.cbrt(weight) + "%"}} />
    <div className="absolute inset-x-0 top-4 text-center text-xl text-white">Diamond Carat Size Guide<p className="text-xs">Setting shown for reference only</p></div>
    <div className="absolute inset-x-[10%] bottom-4 flex rounded-full bg-white/70 p-1 text-xs">
      {Array.from({length: 9}, (_, i) => 1 + i / 2).map(value => <button key={value} onClick={() => setWeight(value)} aria-pressed={weight === value} className="aspect-square flex-1 cursor-pointer rounded-full aria-pressed:bg-white">{value.toFixed(1)}</button>)}
    </div>
  </>;
  const slides = studio ? [front, ...angles, "top.jpg", "detail.jpg"] : [...new Set([front, ...photos])];

  return <div className={studio ? "min-w-0 lg:sticky lg:top-[30px]" : "min-w-0 lg:sticky lg:top-[200px]"}>
    <div className="hidden grid-cols-2 gap-2 overflow-hidden rounded-[30px] lg:grid [&>div]:relative [&>div]:aspect-square [&>div]:overflow-hidden">
      <div className={!rotation && slides.length === 1 ? "col-span-2" : ""}>{photo(front)}</div>
      {rotation && (
        <div>
          {rotation}
          <Image
            src="https://www.luxumoon.com/cdn/shop/t/17/assets/3dscroll.svg?v=6720197659627296351797422868"
            alt=""
            width={220}
            height={32}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-1/2 w-[58%] max-w-[240px] -translate-x-1/2 opacity-90"
          />
          {!spin && <Image src="/icons/360.svg" alt="" width={63} height={37} className="pointer-events-none absolute bottom-3 left-3" />}
        </div>
      )}
      {studio ? <>
      <div>
        {photo(angles[angle])}
        <span className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-white/60 px-3 text-xs">2.5 CT</span>
        {[-1, 1].map(direction => <button key={direction} aria-label={direction === 1 ? "Next angle" : "Previous angle"} onClick={() => setAngle((angle + direction + angles.length) % angles.length)} className={"absolute top-1/2 size-10 -translate-y-1/2 cursor-pointer text-4xl " + (direction === 1 ? "right-0" : "left-0")}>{direction === 1 ? "›" : "‹"}</button>)}
        <div className="absolute bottom-4 flex w-full justify-center gap-2">{angles.map((file,i) => <button key={file} aria-label={"Angle " + (i+1)} aria-pressed={angle === i} onClick={() => setAngle(i)} className="size-2 rounded-full bg-black/25 aria-pressed:bg-black" />)}</div>
      </div>
      <div>{video}</div>
      <div>{photo("top.jpg")}</div>
      <div className="rounded-b-lg">{comparison}</div>
      <div>{photo("detail.jpg")}</div>
      </> : slides.slice(1).map(file => <div key={file}>{photo(file)}</div>)}
    </div>
    <div className="lg:hidden">
      <div className="relative h-[min(80vw,560px)] overflow-hidden">
        {tab === 0 ? <>
          <div className="flex size-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]" onScroll={e => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {slides.map(file => <div key={file} className="w-full shrink-0 snap-center">{photo(file)}</div>)}
          </div>
          <span className="absolute right-3 bottom-3 rounded-full bg-white/80 px-3 py-1 text-[10px]">{slide + 1} / {slides.length}</span>
        </> : tabs[tab] !== "Videos" ? (
          <>
            <ProductSpin sequence={sequence!} name={name} onClose={() => setTab(0)} />
            <Image
              src="https://www.luxumoon.com/cdn/shop/t/17/assets/3dscroll.svg?v=6720197659627296351797422868"
              alt=""
              width={220}
              height={32}
              unoptimized
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-1/2 w-[58%] max-w-[240px] -translate-x-1/2 opacity-90"
            />
          </>
        ) : video}
      </div>
      {tabs.length > 1 && <div className="mx-2.5 flex border-t border-gray-200">{tabs.map((label,i) => <button key={label} aria-label={label} aria-pressed={tab === i} onClick={() => {if (i === tab) return; setSlide(0);setTab(i);setSpin(false);}} className="flex h-8 flex-1 items-center justify-center gap-2 border-b-2 border-transparent text-xs text-gray-500 aria-pressed:border-black aria-pressed:text-black">
        {label.startsWith("360") ? <Image src="/icons/360.svg" width={40} height={24} alt="" unoptimized /> : <>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d={label === "Videos" ? "M3 7h18v14H3zM3 7l-1-3 18-3 1 3zM10 11v6l5-3z" : "M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h2v2h-2z"} />
        </svg>
        {label}</>}</button>)}</div>}
    </div>
    <dialog ref={zoom} className="m-auto max-h-[95dvh] max-w-[95vw] backdrop:bg-black/60" onClick={() => zoom.current?.close()}>
      <Image src={imagePath(large)} alt={name} width={1400} height={1400} unoptimized className="cursor-zoom-out" />
      <button aria-label="Close image" className="absolute top-3 right-3 size-10 rounded-full bg-white text-xl">×</button>
    </dialog>
  </div>;
}
