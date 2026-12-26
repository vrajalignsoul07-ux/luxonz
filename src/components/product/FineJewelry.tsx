"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { JewelryCollection, Selection, SortKey } from "@/content/collection.types";
import { initialSelection, visibleProducts } from "@/lib/collections";
import NewsletterSection from "@/components/home/NewsletterSection";
import CollectionHeader from "./CollectionHeader";
import CollectionFilters from "./CollectionFilters";
import ProductGrid from "./ProductGrid";

interface CollectionProps {
  collection: JewelryCollection;
}

export default function CollectionPage({ collection }: CollectionProps) {
  const params = useSearchParams();
  return <CollectionGrid key={collection.title + params.toString()} collection={collection} />;
}

function CollectionGrid({ collection }: CollectionProps) {
  const params = useSearchParams();
  const [spin, setSpin] = useState<string | null>(null);
  const [audience, setAudience] = useState(() =>
    collection.tabs?.find((tab) => tab.value === params.get("for")) ?? collection.tabs?.[0]
  );
  const [selected, setSelected] = useState<Selection>(() =>
    initialSelection(collection, params, audience?.choices ?? collection.shapes)
  );
  const [sort, setSort] = useState<SortKey>(collection.sorting[0]?.key ?? "featured");
  const pendingStyle = selected.style?.some((style) => collection.comingSoonStyles?.includes(style));
  const page = pendingStyle ? { ...collection, items: [] } : collection;
  const visible = visibleProducts(page, selected, sort);

  function changeFilters(values: Selection) {
    setSpin(null);
    setSelected(values);
  }

  function changeAudience(value: string) {
    const tab = collection.tabs?.find((item) => item.value === value);
    if (!tab) return;
    setAudience(tab);
    changeFilters({ ...selected, shape: selected.shape?.filter((name) => tab.choices.includes(name)) ?? [] });
  }

  return (
    <>
      <CollectionHeader collection={page}>
        {!!collection.items.length && (
          <CollectionFilters collection={collection} audience={audience?.value} onAudience={changeAudience}
            selected={pendingStyle ? {} : selected} onChange={changeFilters} sort={sort} onSort={setSort} />
        )}
        <ProductGrid collection={page} visible={visible} spin={spin} setSpin={setSpin} />
      </CollectionHeader>
      {!page.items.length && <NewsletterSection collection />}
    </>
  );
}
