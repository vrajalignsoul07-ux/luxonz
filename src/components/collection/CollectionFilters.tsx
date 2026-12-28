import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FilterKey, JewelryCollection, Selection, SortKey } from "@/types/collection.types";

interface FilterProps {
  collection: JewelryCollection;
  audience?: string;
  onAudience: (value: string) => void;
  selected: Selection;
  onChange: (selection: Selection) => void;
  sort: SortKey;
  onSort: (value: SortKey) => void;
}

function DiamondShapeFilter({ collection, audience, onAudience, selected, toggle }:
  Pick<FilterProps, "collection" | "audience" | "onAudience" | "selected"> & {
    toggle: (value: string) => void;
  }
) {
  const { tabs, shapes, layout } = collection;
  const tab = tabs?.find((item) => item.value === audience);
  const choices = tab ? shapes.filter((name) => tab.choices.includes(name)) : shapes;
  return (
    <>
      {tabs && (
        <div className="mx-auto mb-[25px] flex w-fit rounded-[30px] border border-[#e7e3d8] bg-[#fbf8f1] p-1" role="group" aria-label={collection.title}>
          {tabs.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={value === audience} className="cursor-pointer rounded-[30px] border border-transparent px-[30px] py-2 font-[Arial,sans-serif] text-[13px] leading-none font-medium text-[#6b7080] transition-colors duration-200 aria-pressed:border-[#e7e3d8] aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:text-[#0a173e] aria-pressed:shadow-[0_2px_6px_#0a173e0d]" onClick={() => onAudience(value)}>{label}</button>
          ))}
        </div>
      )}
      {choices.length > 0 && <div className={`flex justify-center-safe gap-3 overflow-x-auto pt-[3px] pb-5 [scrollbar-width:thin] ${tabs ? "" : "min-[769px]:mt-10 min-[769px]:mb-5 border-b border-[#eaeaea]"} ${layout === "standard" ? "min-[769px]:max-[900px]:mt-6" : ""}`} role="group" aria-label={collection.shapeLabel}>
        {choices.map((name) => (
          <button key={name} className="flex size-[88px] flex-none cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-[#e7e3d8] font-[family-name:var(--font-albert)] text-[12px] leading-[1.15] font-normal tracking-[0.6px] transition duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-offset-[-3px] hover:border-[#0a173e] aria-pressed:border-[#0a173e] aria-pressed:bg-[#fbf8f1] aria-pressed:shadow-[inset_0_0_0_1px_#0a173e] min-[900px]:size-24" type="button" aria-pressed={selected.shape?.includes(name) ?? false} onClick={() => toggle(name)}>
            {collection.shapeIcons[name] && <Image src={collection.shapeIcons[name]} alt="" width={50} height={50} className="max-[900px]:w-11" />}
            {name}
          </button>
        ))}
      </div>}
    </>
  );
}

export default function CollectionFilters({ selected, onChange, sort, onSort, audience, onAudience, collection }: FilterProps) {
  const [open, setOpen] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const active = (Object.keys(selected) as FilterKey[]).flatMap((key) =>
    (selected[key] ?? []).map((value) => ({ key, value }))
  );

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 769px)");
    function close() {
      drawer.current?.close();
      setOpen("");
    }
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !bar.current?.contains(event.target)) setOpen("");
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function toggle(key: FilterKey, value: string) {
    const values = selected[key] ?? [];
    onChange({
      ...selected,
      [key]: values.includes(value) ? values.filter((v) => v !== value) : [...values, value],
    });
  }

  // Sorting shares the same dropdown and keyboard handling as the facets.
  const { sorting } = collection;
  const current = sorting.find((option) => option.key === sort);
  const menus = [
    ...collection.filters,
    ...(current ? [{
      key: "sort" as const, label: current.label,
      options: sorting.map(({ label }) => label), icons: {} as Record<string, string>,
    }] : []),
  ];
  const controls = (
    <>
      <DiamondShapeFilter collection={collection} audience={audience} onAudience={onAudience}
        selected={selected} toggle={(name) => { toggle("shape", name); setOpen(""); }} />
      <div className="min-[769px]:flex min-[769px]:flex-wrap min-[769px]:gap-2.5 min-[769px]:border-t min-[769px]:border-[#eaeaea] min-[769px]:pt-[15px] min-[769px]:pb-[30px]">
        {menus.map(({ key, ...filter }) => (
          <div key={key} className="relative font-[-apple-system,BlinkMacSystemFont,Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11px] leading-[1.2] font-normal last:ml-auto max-[769px]:border-b max-[769px]:border-[#efe9dc]" data-filter={key}>
            <button type="button" className="group flex min-w-[130px] cursor-pointer items-center justify-between gap-2.5 rounded-[30px] font-medium leading-[normal] transition-colors duration-200 max-[769px]:w-full max-[769px]:px-[5px] max-[769px]:py-4 max-[769px]:font-[family-name:var(--font-afacad)] max-[769px]:text-[16px] min-[769px]:border min-[769px]:border-[#e7e3d8] min-[769px]:bg-white min-[769px]:px-4 min-[769px]:py-[9px] min-[769px]:font-[Arial,sans-serif] min-[769px]:text-[13px] min-[769px]:hover:border-[#0a173e] min-[769px]:aria-expanded:border-[#0a173e] min-[769px]:aria-expanded:bg-[#0a173e] min-[769px]:aria-expanded:text-white" aria-expanded={open === key} onClick={() => setOpen(open === key ? "" : key)}>
              {filter.label}
              <svg width="8" height="8" className="opacity-50 transition-transform duration-300 group-aria-expanded:rotate-180 max-[769px]:size-[11px] max-[769px]:text-[#8a6a35] max-[769px]:opacity-80" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className={`grid bg-white max-[769px]:px-0.5 max-[769px]:pb-[18px] max-[769px]:inert:hidden min-[769px]:absolute min-[769px]:top-full min-[769px]:z-[100] min-[769px]:mt-2 min-[769px]:rounded-[14px] min-[769px]:border min-[769px]:border-[#e7e3d8] min-[769px]:shadow-[0_18px_40px_rgba(10,23,62,0.14)] min-[769px]:transition-[opacity,visibility,translate] min-[769px]:duration-300 min-[769px]:ease-[cubic-bezier(0.16,1,0.3,1)] min-[769px]:inert:invisible min-[769px]:inert:-translate-y-2 min-[769px]:inert:opacity-0 ${
              key === "sort" ? "grid-cols-1 right-0 min-[769px]:w-[210px] min-[769px]:p-2" : "gap-2 min-[769px]:w-[300px] min-[769px]:p-[15px]"
            } ${key === "carat" ? "grid-cols-4" : key === "sort" ? "" : "grid-cols-3"} ${key === "wedding" ? "max-[816px]:right-0" : ""}`} role="group" aria-label={filter.label} inert={open !== key}>
              {filter.options.map((value) => (
                <button
                  key={value}
                  className={`flex cursor-pointer flex-col justify-center transition-colors duration-200 hover:bg-[#fbf8f1] aria-pressed:shadow-[inset_0_0_0_1px_#0a173e] ${
                    key === "sort"
                      ? "items-start rounded-[10px] px-3 py-2.5 text-[13.5px] aria-pressed:bg-[#fbf8f1] aria-pressed:font-semibold"
                      : key === "carat" || !filter.icons[value]
                        ? "min-h-10 items-center rounded-full border border-[#e7e3d8] px-1.5 py-2 text-[13px] font-medium hover:border-[#0a173e] aria-pressed:border-[#0a173e] aria-pressed:bg-[#0a173e] aria-pressed:text-white"
                        : "min-h-[70px] items-center rounded-[10px] border border-[#e7e3d8] px-1 py-2.5 hover:border-[#0a173e] aria-pressed:border-[#0a173e] aria-pressed:bg-[#fbf8f1]"
                  }`}
                  type="button"
                  aria-pressed={key === "sort" ? current?.label === value : selected[key]?.includes(value) ?? false}
                  onClick={(event) => {
                    if (key === "sort") {
                      const next = sorting.find((option) => option.label === value);
                      if (next) onSort(next.key);
                    } else toggle(key, value);
                    if (!drawer.current?.open || key === "sort") {
                      event.currentTarget.closest("[data-filter]")?.querySelector("button")?.focus();
                      setOpen("");
                    }
                  }}
                >
                  {filter.icons[value] && (
                    <Image src={filter.icons[value]} alt="" width={34} height={34} className="mb-1.5 h-[34px] object-contain" />
                  )}
                  <span>{value}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div ref={bar} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        (drawer.current?.open ? drawer.current : bar.current)?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")?.focus();
        setOpen("");
      }
    }}>
      <div className={collection.layout === "compact" ? "mt-10 max-[769px]:hidden" : "max-[769px]:hidden"}>{controls}</div>
      <button type="button" className="fixed bottom-[25px] left-1/2 z-40 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-[40px] bg-[#0a173e] px-[18px] py-2.5 text-[11px] font-semibold text-white shadow-[0_8px_25px_#0005] min-[769px]:hidden" onClick={() => drawer.current?.showModal()}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 3v18M12 3v18M20 3v18M1 14h6M9 8h6M17 16h6" />
        </svg>
        Filter {active.length || ""}
      </button>
      <dialog ref={drawer} className="animate-filter-drawer fixed inset-x-0 top-auto bottom-0 m-0 h-[70dvh] w-full max-w-none flex-col rounded-t-[20px] bg-white text-[#0a173e] open:flex backdrop:bg-[#0006]" aria-label="Filters" onClose={() => setOpen("")}
        onClick={(event) => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        <header className="flex items-center justify-between border-b border-[#efe9dc] px-5 py-4 font-serif text-[22px] leading-[normal] font-normal">Filters<button className="cursor-pointer" type="button" aria-label="Close filters" onClick={() => drawer.current?.close()}>&times;</button></header>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-2 pb-5">{controls}</div>
        <footer className="border-t border-[#efe9dc] px-5 pt-[15px] pb-[25px]"><button className="w-full cursor-pointer rounded-full bg-[#0a173e] p-3.5 text-[13px] tracking-[0.08em] text-white" type="button" onClick={() => drawer.current?.close()}>Apply Filters ({active.length})</button></footer>
      </dialog>
      {active.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-5">
          {active.map(({ key, value }) => (
            <button key={key + value} className="cursor-pointer rounded-[30px] border border-[#e7e3d8] bg-[#fbf8f1] px-3 py-1.5 text-[12.5px] hover:bg-[#f2eadb]" type="button" onClick={() => toggle(key, value)}>
              {value}{key === "carat" && " ct"} &times;
            </button>
          ))}
          <button type="button" onClick={() => onChange({})} className="cursor-pointer rounded-[30px] border border-[#e7e3d8] bg-[#fbf8f1] px-3 py-1.5 text-[12.5px] hover:bg-[#f2eadb]">Clear filters</button>
        </div>
      )}
    </div>
  );
}
