"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { description, filters, products, shapes, sorting } from "@/content/fine-jewelry";
import { ROUTES } from "@/constants/routes";
import styles from "./FineJewelry.module.css";

type Product = (typeof products)[number];
const folder = "/images/fine-jewelry";
const price = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});
const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);
  const [side, setSide] = useState(false);
  const preview = useRef<HTMLDialogElement>(null);
  const photo = `${folder}/${product.id}${side ? "-side" : ""}.jpg`;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <button type="button" aria-label={`Preview ${product.name}`} onClick={() => preview.current?.showModal()}>
          <Image src={photo} alt={product.name} width={700} height={700} sizes="(max-width: 599px) 95vw, (max-width: 899px) 50vw, (max-width: 1199px) 33vw, 25vw" />
          {product.original && <span className={styles.sale}>55% OFF</span>}
        </button>
        <button type="button" className={styles.heart} aria-pressed={liked} aria-label={`Favorite ${product.name}`} onClick={() => setLiked(!liked)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? "#ce303c" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 21 3.5 12.5C-2 6.5 6 0 12 6c6-6 14 0.5 8.5 6.5Z" />
          </svg>
        </button>
        {product.alternate && (
          <button type="button" className={styles.angle} onClick={() => setSide(!side)} aria-label={`Change view of ${product.name}`} aria-pressed={side}>
            <svg width="28" height="16" viewBox="0 0 28 16" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M8 5C-4 7 1 13 14 13S32 7 20 5M11 10l3 3-3 3M9 5l3-4h4l3 4-5 5Z" />
            </svg>
          </button>
        )}
      </div>
      <button type="button" onClick={() => preview.current?.showModal()}>{product.name}</button>
      <p>{price.format(product.price)} {product.original && <del>{price.format(product.original)}</del>}</p>
      <dialog ref={preview} aria-label={product.name}>
        <button type="button" className={styles.heart} aria-label="Close preview" onClick={() => preview.current?.close()}>&times;</button>
        <Image src={photo} alt={product.name} width={700} height={700} />
        <p>{product.name} &middot; {price.format(product.price)}</p>
        {product.alternate && <button type="button" onClick={() => setSide(!side)}>Change view</button>}
      </dialog>
    </article>
  );
}

type Selection = Record<string, string[]>;

function FilterBar({ selected, onChange, sort, onSort }: {
  selected: Selection;
  onChange: (selection: Selection) => void;
  sort: string;
  onSort: (value: string) => void;
}) {
  const [open, setOpen] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const active = Object.entries(selected).flatMap(([key, values]) =>
    values.map((value) => ({ key, value }))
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

  function toggle(key: string, value: string) {
    const values = selected[key] ?? [];
    onChange({
      ...selected,
      [key]: values.includes(value) ? values.filter((v) => v !== value) : [...values, value],
    });
  }

  const controls = (
    <>
      <div className={styles.shapes} role="group" aria-label="Diamond shape">
        {shapes.map((name) => (
          <button key={name} type="button" aria-pressed={selected.shape?.includes(name) ?? false} onClick={() => { toggle("shape", name); setOpen(""); }}>
            <Image src={`${folder}/${slug(name)}.svg`} alt="" width={50} height={50} />
            {name}
          </button>
        ))}
      </div>
      <div className={styles.filters}>
        {Object.entries({ ...filters, sort: { label: sort, options: sorting } }).map(([key, filter]) => (
          <div key={key} className={styles.group} data-filter={key}>
            <button type="button" className={styles.trigger} aria-expanded={open === key} onClick={() => setOpen(open === key ? "" : key)}>
              {filter.label}
              <svg width="8" height="8" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className={styles.panel} role="group" aria-label={filter.label} inert={open !== key}>
              {filter.options.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={key === "sort" ? sort === value : selected[key]?.includes(value) ?? false}
                  onClick={(event) => {
                    if (key === "sort") onSort(value);
                    else toggle(key, value);
                    if (!drawer.current?.open || key === "sort") {
                      event.currentTarget.closest("[data-filter]")?.querySelector("button")?.focus();
                      setOpen("");
                    }
                  }}
                >
                  {key !== "sort" && key !== "carat" && value !== "Band" && (
                    <Image src={`${folder}/${slug(value)}.svg`} alt="" width={34} height={34} />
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
      <div className={styles.desktop}>{controls}</div>
      <button type="button" className={styles.mobileFilter} onClick={() => drawer.current?.showModal()}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 3v18M12 3v18M20 3v18M1 14h6M9 8h6M17 16h6" />
        </svg>
        Filter {active.length || ""}
      </button>
      <dialog ref={drawer} className={styles.drawer} aria-label="Filters" onClose={() => setOpen("")}
        onClick={(event) => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        <header>Filters<button type="button" aria-label="Close filters" onClick={() => drawer.current?.close()}>&times;</button></header>
        <div className={styles.scroll}>{controls}</div>
        <footer><button type="button" onClick={() => drawer.current?.close()}>Apply Filters ({active.length})</button></footer>
      </dialog>
      {active.length > 0 && (
        <div className={styles.results}>
          {active.map(({ key, value }) => (
            <button key={key + value} type="button" onClick={() => toggle(key, value)}>
              {value}{key === "carat" && " ct"} &times;
            </button>
          ))}
          <button type="button" onClick={() => onChange({})}>Clear filters</button>
        </div>
      )}
    </div>
  );
}


export default function FineJewelry() {
  const params = useSearchParams();
  const requested = params.get("diamond_shapes");
  const initial = shapes.find((name) => slug(name) === requested || (requested === "cushion" && name === "Elongated Cushion"));
  const [selected, setSelected] = useState<Selection>(initial ? { shape: [initial] } : {});
  const [sort, setSort] = useState(sorting[0]);
  const visible = products.filter((item) =>
    (!selected.shape?.length || selected.shape.some((name) => slug(item.shape) === slug(name))) &&
    (!selected.carat?.length || item.carats.some((value) => selected.carat.includes(value))) &&
    (!selected.metal?.length || item.hasMetal) &&
    (!selected.style?.length || item.styles.some((value) => selected.style.includes(value))) &&
    (!selected.wedding?.length || selected.wedding.includes(item.wedding))
  );
  if (sort === sorting[1]) visible.sort((a, b) => a.price - b.price);
  if (sort === sorting[2]) visible.sort((a, b) => b.price - a.price);
  if (sort === sorting[3]) visible.sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className={styles.collection}>
      <div className={styles.container}>
        <nav aria-label="Breadcrumb">
          <Link href={ROUTES.home}>Homepage</Link> <span aria-hidden="true">&rsaquo;</span> Fine Jewelry
        </nav>
        <h1>Fine Jewelry</h1>
        <p className={styles.description}>{description}</p>
        <FilterBar selected={selected} onChange={setSelected} sort={sort} onSort={setSort} />
        {!visible.length && <p role="status">No matching jewelry</p>}
        <div className={styles.grid}>
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
