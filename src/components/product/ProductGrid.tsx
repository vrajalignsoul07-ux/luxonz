import Link from "next/link";
import type { JewelryCollection } from "@/types/collection.types";
import ProductCard from "./ProductCard";

function CollectionEmptyState({ collection }: { collection: JewelryCollection }) {
  const { empty, items } = collection;
  if (items.length) return <p role="status">{empty.noMatches}</p>;
  return (
    <div className="pt-[24.9px] min-[750px]:pt-[53.12px] text-center">
      <h2 className="mb-5 font-serif text-[30px] leading-none font-medium text-[#121212] min-[750px]:text-[64px]">{empty.title}</h2>
      <Link href={empty.href} className="inline-grid min-h-[47px] max-w-full place-items-center bg-black px-[30px] font-[family-name:Jost,Times_New_Roman,serif] text-[12px] leading-none tracking-[0.02em] text-white uppercase min-[750px]:text-[16px]">{empty.action}</Link>
    </div>
  );
}

export default function ProductGrid({ columns, collection, visible, total, onLoadMore, spin, setSpin }: {
  collection: JewelryCollection;
  columns: 1 | 2;
  visible: JewelryCollection["items"];
  total: number;
  onLoadMore: () => void;
  spin: string | null;
  setSpin: (id: string | null) => void;
}) {
  if (!visible.length) return <CollectionEmptyState collection={collection} />;
  return (
    <>
      <div className={`grid min-[769px]:grid-cols-2 min-[769px]:gap-[30px] min-[900px]:grid-cols-3 min-[1200px]:grid-cols-4 ${columns === 2 ? "grid-cols-2 gap-x-1.5 gap-y-4 max-[769px]:[&_article]:text-[13px] max-[769px]:[&_del]:text-xs max-[769px]:[&_p]:text-[15px]" : "grid-cols-1 gap-10"}`}>
        {visible.map((product) => <ProductCard key={product.id} product={product} spinning={spin === product.id} setSpin={setSpin} />)}
      </div>
      {collection.showCount && (
        <div className="mt-[60px] text-center">
          <p role="status" className="text-sm leading-[27px] text-[#666]">
            Showing {visible.length} of {total} products
          </p>
          {visible.length < total && (
            <button type="button" onClick={onLoadMore}
              className="mt-[15px] h-[46px] cursor-pointer rounded-full bg-[#0a173e] px-10 font-[Arial] text-sm font-semibold text-white uppercase transition-colors hover:bg-[#182c60]">
              Load More
            </button>
          )}
        </div>
      )}
    </>
  );
}
