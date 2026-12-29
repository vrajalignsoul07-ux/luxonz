"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { JewelryCollection, Selection, SortKey } from "@/types/collection.types";
import { initialSelection, visibleProducts } from "@/lib/collections";
import CollectionHeader from "@/components/collection/CollectionHeader";
import CollectionFilters from "@/components/collection/CollectionFilters";
import ProductGrid from "@/components/product/ProductGrid";

interface CollectionProps {
  collection: JewelryCollection;
}

export default function CollectionPage({ collection }: CollectionProps) {
  const params = useSearchParams();
  return <CollectionGrid key={collection.title + params.toString()} collection={collection} />;
}

function CollectionGrid({ collection }: CollectionProps) {
  const params = useSearchParams();
  const [limit, setLimit] = useState(collection.pageSize);
  const [spin, setSpin] = useState<string | null>(null);
  const [audience, setAudience] = useState(() => {
    const style = params.get(collection.shapeQuery) ?? "";
    return collection.tabs?.find((tab) =>
      tab.value === params.get("for") || tab.pendingStyles?.includes(style)
    ) ?? collection.tabs?.[0];
  });
  const [selected, setSelected] = useState<Selection>(() =>
    initialSelection(collection, params, audience?.choices ?? collection.shapes)
  );
  const [columns, setColumns] = useState<1 | 2>(collection.layout === "tabbed" ? 1 : 2);
  const [sort, setSort] = useState<SortKey>(collection.sorting[0]?.key ?? "featured");
  const pendingStyle = selected.style?.some((style) => collection.comingSoonStyles?.includes(style));
  const page = pendingStyle ? { ...collection, items: [] } : collection;
  const visible = visibleProducts(page, selected, sort);

  function changeFilters(values: Selection) {
    setLimit(collection.pageSize);
    setSpin(null);
    setSelected(values);
  }

  function changeAudience(value: string) {
    const tab = collection.tabs?.find((item) => item.value === value);
    if (!tab) return;
    setAudience(tab);
    changeFilters({ ...(pendingStyle ? {} : selected), shape: selected.shape?.filter((name) => tab.choices.includes(name)) ?? [] });
  }

  return (
    <CollectionHeader collection={page}>
      {!!collection.items.length && (
        <CollectionFilters columns={columns} onColumns={setColumns} collection={collection} audience={audience?.value} onAudience={changeAudience}
          selected={pendingStyle ? {} : selected} onChange={changeFilters} sort={sort} onSort={(value) => {
            setSpin(null);
            setLimit(collection.pageSize);
            setSort(value);
          }} />
      )}
      <ProductGrid columns={columns} collection={page} visible={visible.slice(0, limit)} total={visible.length}
        onLoadMore={() => setLimit((count) => count && collection.pageSize ? count + collection.pageSize : count)}
        spin={spin} setSpin={setSpin} />
    </CollectionHeader>
  );
}
