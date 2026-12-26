import Link from "next/link";
import type { JewelryCollection } from "@/content/collection.types";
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

export default function ProductGrid({ collection, visible, spin, setSpin }: {
  collection: JewelryCollection;
  visible: JewelryCollection["items"];
  spin: string | null;
  setSpin: (id: string | null) => void;
}) {
  if (!visible.length) return <CollectionEmptyState collection={collection} />;
  return (
    <>
      <div className="grid grid-cols-1 gap-[30px] min-[600px]:grid-cols-2 min-[900px]:grid-cols-3 min-[1200px]:grid-cols-4">
        {visible.map((product) => <ProductCard key={product.id} product={product} spinning={spin === product.id} setSpin={setSpin} />)}
      </div>
      {collection.showCount && (
        <p className="pt-[53px] text-center">Showing {visible.length} of {collection.items.length} products</p>
      )}
    </>
  );
}
