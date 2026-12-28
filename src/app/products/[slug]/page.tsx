import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import BellaroseDetail from "@/components/product/BellaroseDetail";
import { productPath } from "@/constants/routes";
import { productCatalog } from "@/content/fine-jewelry/collections";

export const instant = false;

const routes = new Map(Array.from(productCatalog.keys(), id => [productPath(id).slice("/products/".length), id]));

export function generateStaticParams() {
  return Array.from(routes.keys(), slug => ({ slug }));
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const entry = productCatalog.get(routes.get(slug) ?? slug);
  if (!entry) notFound();

  const { item, collection } = entry;
  const similar = collection.items.filter(other => other.id !== item.id && other.name !== item.name)
    .sort((a, b) => Number(b.attributes.shape?.some(shape => item.attributes.shape?.includes(shape))) -
      Number(a.attributes.shape?.some(shape => item.attributes.shape?.includes(shape))))
    .slice(0, 8);
  const props = { product: item, similar };
  return item.id === "bellarose" || item.id === "engagement-bellarose"
    ? <BellaroseDetail key={item.id} {...props} />
    : <ProductDetail key={item.id} {...props} />;
}
