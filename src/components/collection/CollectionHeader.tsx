import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import type { JewelryCollection } from "@/types/collection.types";

function Breadcrumb({ label, compact }: { label: string; compact: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex gap-2.5 text-[16px] tracking-[0.6px] text-[#56617c] ${compact ? "leading-[27px] max-[750px]:text-[10px]" : "leading-[26px]"}`}>
      <Link href={ROUTES.home} className="text-[#0a173e] underline underline-offset-[3px]">Homepage</Link> <span aria-hidden="true">&rsaquo;</span> {label}
    </nav>
  );
}

export default function CollectionHeader({ collection, children }: {
  collection: JewelryCollection;
  children: React.ReactNode;
}) {
  const { title, description: intro, layout, banner } = collection;
  const compact = layout !== "standard";
  const tabbed = layout === "tabbed";
  return (
    <section className="bg-white font-[family-name:var(--font-afacad)] text-[#0a173e]" data-collection={layout}>
      {banner?.subtitle ? (
        <Link href={banner.href} aria-label={banner.label} className="relative block bg-[#202637] text-[#fbf3e6]">
          <picture>
            <source media="(max-width: 749px)" srcSet={banner.prefix + "phone.jpg"} width={1170} height={690} />
            <Image src={banner.prefix + "desktop.jpg"} alt="" width={2688} height={476}
              className="block h-auto w-full" loading="eager" fetchPriority="high" unoptimized />
          </picture>
          <div className="absolute inset-x-[5.1%] bottom-[4.6vw] min-[750px]:top-1/2 min-[750px]:bottom-auto min-[750px]:left-[8.33%] min-[750px]:-translate-y-1/2">
            <span className="block font-[family-name:var(--font-bodoni)] text-[8.2vw] leading-[1.05] min-[750px]:text-[3.33vw]">{title}</span>
            <p className="mt-[1vw] font-sans text-[max(12px,3.3vw)] leading-[1.4] text-[#ddd6c8] min-[750px]:mt-[0.75vw] min-[750px]:text-[max(12px,0.99vw)]">{banner.subtitle}</p>
          </div>
        </Link>
      ) : banner && (
        <Link className="block w-full leading-none min-[750px]:relative min-[750px]:overflow-hidden min-[750px]:bg-[#efe7da]" href={banner.href} aria-label={banner.label}>
          <div aria-hidden="true" className="absolute -inset-10 hidden bg-cover bg-center opacity-90 blur-[34px] saturate-105 min-[750px]:block" style={{ backgroundImage: "url(" + banner.prefix + "blur.jpg)" }} />
          <picture className="relative block w-full">
            <source media="(max-width: 749px)" srcSet={banner.prefix + "mobile.jpg"} />
            <Image src={banner.prefix + "desktop.jpg"} className="mx-auto block h-auto w-full object-contain min-[750px]:h-[clamp(190px,17vw,280px)] min-[750px]:w-auto" alt={title} width={2400} height={612} unoptimized />
          </picture>
        </Link>
      )}
      <div className={!collection.items.length ? "mx-auto max-w-[1600px] px-2 pt-[15px] pb-10 min-[750px]:px-5 min-[750px]:pt-10" : compact ? "mx-auto max-w-[1600px] px-2 pt-[15px] pb-10 min-[750px]:px-5 min-[750px]:pt-10 min-[750px]:pb-[60px]" : "mx-auto max-w-[1600px] px-5 pt-[26px] pb-10"}>
        {banner?.subtitle ? (
          <div className="font-[family-name:var(--font-albert)] text-[13px] leading-[1.5]">
            <nav aria-label="Breadcrumb" className="flex gap-2.5">
              <Link className="text-[#555b68] hover:underline" href={ROUTES.home}>Homepage</Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span aria-current="page">{collection.breadcrumb}</span>
            </nav>
            <h1 className="my-2.5 text-center font-serif text-[29px] leading-[1.08] font-medium min-[750px]:mt-5 min-[750px]:mb-[15px] min-[750px]:text-[34px]">{title}</h1>
            {intro && <p className="text-center max-[768px]:mb-5">{intro}</p>}
          </div>
        ) : <>
        <Breadcrumb label={collection.breadcrumb} compact={compact} />
        <h1 className={`text-center font-serif text-[32px] font-normal leading-none min-[900px]:text-[42px] ${compact ? "mt-5 mb-[15px] text-[#111] max-[750px]:mt-[13px] max-[750px]:mb-2.5 max-[750px]:text-[27px]" : "mt-5 mb-4 text-black"}`}>{title}</h1>
        {intro && <p className={`text-center text-[16px] leading-[1.6] min-[900px]:text-[18px] ${compact ? "text-[#666] max-[750px]:text-[13px] max-[750px]:leading-[1.5]" : "text-[#54617b] max-[769px]:mb-6"} ${tabbed ? "mb-10 max-[750px]:mb-5" : compact ? "max-[769px]:mb-5" : ""}`}>{intro}</p>}
        </>}
        {children}
      </div>
    </section>
  );
}
