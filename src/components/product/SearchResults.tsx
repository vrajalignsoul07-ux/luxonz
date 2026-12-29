"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { productPath, ROUTES } from "@/constants/routes";
import { filters, metalOptions } from "@/content/fine-jewelry";
import { searchProducts } from "@/lib/search";
import type { CollectionProduct, FilterKey } from "@/types/collection.types";
import { SearchIcon, CloseIcon } from "@/components/layout/HeaderIcons";
import { CardRotation } from "./ProductSpin";
import { rememberProductSource } from "./ProductBreadcrumb";

const labels = { carat: filters.carat, metal: filters.metal, style: filters.style, shape: "Shape", wedding: filters.wedding };
const keys = Object.keys(labels) as FilterKey[];
const pageSize = 24;
const money = (price: number) => "Rs. " + price.toLocaleString("en-IN", { minimumFractionDigits: 2 });

function values(item: CollectionProduct, key: FilterKey) {
  if (key === "metal") return metalOptions.filter(option => item.attributes.metal?.includes(option.finish)).map(option => option.label);
  if (item.id.startsWith("wedding-")) {
    if (key === "wedding") return item.attributes.style ?? [];
    if (key === "shape" || key === "style") return [];
  }
  return item.attributes[key] ?? [];
}

function SearchBox({ query }: { query: string }) {
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [term, setTerm] = useState(query);
  return (
    <form role="search" className="mx-auto mt-8 flex h-[47px] max-w-[740px] items-center border border-black/50 bg-white focus-within:ring-1" onSubmit={event => {
      event.preventDefault();
      router.push(ROUTES.search(term));
    }}>
      <label className="flex min-w-0 flex-1 flex-col pl-5 text-[11px] tracking-wide">
        Search
        <input ref={input} value={term} onChange={event => setTerm(event.target.value)} name="q" className="text-sm outline-none" />
      </label>
      {term && <button type="button" aria-label="Clear search" onClick={() => {setTerm(""); input.current?.focus();}} className="grid size-11 place-items-center"><CloseIcon className="size-[18px] rounded-full border border-gray-300 p-0.5" /></button>}
      <button aria-label="Submit search" className="grid h-6 w-11 place-items-center border-l border-gray-200"><SearchIcon className="size-5" /></button>
    </form>
  );
}

export default function SearchResults() {
  const params = useSearchParams();
  const query = params.get("q")?.trim() ?? "";
  const matches = useMemo(() => searchProducts(query).map(entry => entry.item), [query]);
  const [spin, setSpin] = useState<string | null>(null);
  const [open, setOpen] = useState<FilterKey | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const sort = params.get("sort_by") ?? "relevance";
  const selected = keys.filter(key => params.has(key));
  const items = matches.filter(item => selected.every(key =>
    params.getAll(key).some(value => values(item, key).includes(value))
  ));
  if (sort === "price-ascending") items.sort((a,b) => a.price - b.price);
  if (sort === "price-descending") items.sort((a,b) => b.price - a.price);
  const pages = Math.ceil(items.length / pageSize);
  const page = Math.min(pages || 1, Math.max(1, parseInt(params.get("page") ?? "1", 10) || 1));

  function change(key: FilterKey | "sort_by" | "reset", value = "") {
    const next = new URLSearchParams(params);
    next.delete("page");
    if (key === "reset") keys.forEach(filter => next.delete(filter));
    else if (key === "sort_by") next.set(key, value);
    else if (next.has(key, value)) next.delete(key, value);
    else next.append(key, value);
    window.history.pushState(null, "", "/search?" + next);
  }

  return (
    <section className="min-h-[55vh] bg-white font-[family-name:var(--font-albert)] text-[#0a173e] [&_button]:cursor-pointer">
      <div className="mx-auto max-w-[1600px] px-3.5 pt-9 pb-16 sm:px-[50px] sm:pt-[54px]">
        <h1 className="text-center font-serif text-xl sm:text-2xl font-medium">Search Results</h1>
        <SearchBox key={query} query={query} />
        {matches.length > 0 ? <>
          <div className="mt-8 mb-2 flex sm:mb-9 flex-wrap items-center justify-between gap-5 text-sm sm:mt-14">
            <button
              type="button"
              className="flex min-h-11 items-center gap-2 tracking-widest sm:hidden"
              aria-expanded={showFilters}
              onClick={() => { setOpen(null); setShowFilters(!showFilters); }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M2 6h4m4 0h8M2 14h9m4 0h3" />
                <circle cx="8" cy="6" r="2" /><circle cx="13" cy="14" r="2" />
              </svg>
              Filter and sort
            </button>
            <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 max-sm:order-3 max-sm:w-full lg:gap-x-8 ${showFilters ? "" : "max-sm:hidden"}`}>
              <span className="hidden font-serif sm:inline lg:-mr-3">Filter:</span>
              {keys.map(key => {
                const options = [...new Set(matches.flatMap(item => values(item, key)))].sort((a,b) => a.localeCompare(b, "en", {numeric:true}));
                if (!options.length) return null;
                return (
                  <div key={key} className="relative" onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
                  }} onKeyDown={event => {
                    if (event.key === "Escape") {
                      setOpen(null);
                      event.currentTarget.querySelector("button")?.focus();
                    }
                  }}>
                    <button aria-expanded={open === key} onClick={() => setOpen(open === key ? null : key)} className="flex items-center gap-2 text-[15px] tracking-wide hover:underline aria-expanded:underline">
                      {labels[key]}{params.has(key) && " (" + params.getAll(key).length + ")"}
                      <span className="mb-1 size-1.5 rotate-45 border-r border-b" />
                    </button>
                    {open === key && <div className="absolute top-full left-0 z-20 mt-2 max-h-72 w-64 overflow-y-auto border border-gray-200 bg-white p-4 shadow-lg max-md:fixed max-md:inset-x-4 max-md:top-auto max-md:bottom-5 max-md:w-auto">
                      <button className="mb-2 underline" onClick={() => setOpen(null)}>Done</button>
                      {options.map(value => <label key={value} className="flex cursor-pointer items-center gap-3 py-2">
                        <input type="checkbox" className="size-4 accent-[#0a173e]" checked={params.has(key,value)} onChange={() => change(key,value)} />
                        {value}
                      </label>)}
                    </div>}
                  </div>
                );
              })}
              {!!selected.length && <button className="underline" onClick={() => change("reset")}>Clear all</button>}
            </div>
            <div className="max-sm:contents sm:flex sm:flex-wrap sm:items-center sm:gap-5">
              <label className={`flex items-center gap-4 max-sm:order-4 max-sm:w-full ${showFilters ? "" : "max-sm:hidden"}`}><span className="font-serif">Sort by:</span>
                <select className="w-[125px] cursor-pointer bg-transparent text-[13px]" value={sort} onChange={event => change("sort_by", event.target.value)}>
                  <option value="relevance">Relevance</option>
                  <option value="price-ascending">Price, low to high</option>
                  <option value="price-descending">Price, high to low</option>
                </select>
              </label>
              <span aria-live="polite" className="font-serif text-xs text-[#666] sm:text-sm">{items.length} {items.length === 1 ? "result" : "results"}</span>
            </div>
          </div>
          {!items.length && <p className="text-center">No products match these filters. <button className="underline" onClick={() => change("reset")}>Clear filters</button></p>}
          <div className="grid grid-cols-2 gap-x-1.5 gap-y-4 sm:gap-x-3 sm:gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {items.slice((page - 1) * pageSize, page * pageSize).map(item => {
              const href = productPath(item.id);
              const sale = item.original && item.original > item.price;
              const description = [item.attributes.shape?.join(" / "), item.attributes.style?.join(" / "), item.id.startsWith("diamonds-") ? "Earrings" : item.id.startsWith("wedding-") ? "Wedding Band" : "Ring"];
              return (
                <article key={item.id} className="relative">
                <Link href={href} onNavigate={() => rememberProductSource(href)} className="group">
                  <div className="relative aspect-square overflow-hidden rounded-[10px] bg-[#fafafa]">
                    <Image src={item.image} alt={item.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                    {item.sideImage && <Image src={item.sideImage} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
                    {sale && <span className="absolute top-2.5 left-2.5 rounded-full bg-[#111] px-3 py-1 text-xs text-white">Sale</span>}
                  </div>
                  <h2 className="mt-3 text-[12px] leading-6 tracking-wide sm:text-sm group-hover:underline">{item.name}{item.id !== "tcw" && " — " + [...new Set(description.filter(Boolean))].join(" ")}</h2>
                  <p className="mt-1 flex flex-wrap gap-x-3 font-serif text-xs sm:mt-2 sm:gap-2 sm:text-sm">{sale && item.original && <del className="text-gray-500">{money(item.original)}</del>}{money(item.price)}</p>
                </Link>
                {item.finishes[0]?.sequence && (
                  <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square overflow-hidden rounded-[10px] [&_button]:pointer-events-auto [&_canvas]:pointer-events-auto">
                    <CardRotation name={item.name} sequence={item.finishes[0].sequence} active={spin === item.id}
                      onToggle={active => setSpin(active ? item.id : null)} />
                  </div>
                )}
                </article>
              );
            })}
          </div>
          {pages > 1 && <nav aria-label="Search pages" className="mt-10 flex flex-wrap justify-center">
            {Array.from({length:pages}, (_,i) => {
              const next = new URLSearchParams(params);
              next.set("page",String(i+1));
              return <Link key={i} href={"/search?" + next} aria-current={page === i+1 ? "page" : undefined} className="grid size-11 place-items-center underline-offset-4 hover:underline aria-current:underline">{i+1}</Link>;
            })}
          </nav>}
        </> : <p className="mt-12 text-center">{query ? "No results found for “" + query + "”. Try another product name, shape or style." : "Enter a search term to find jewelry."}</p>}
      </div>
    </section>
  );
}
