import { productCatalog } from "@/content/fine-jewelry/collections";
import { metalOptions } from "@/content/fine-jewelry";

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9.]+/g, " ").trim();
}

const catalog = Array.from(productCatalog.values(), entry => {
  const { item, collection } = entry;
  const { shape, style, wedding, metal, carat } = item.attributes;
  const isBand = item.id.startsWith("wedding-");
  const category = item.id === "tcw" ? "Diamond Earrings" : isBand ? "Wedding Band" : collection.title;
  const fields = [
    item.name, category, ...(shape ?? []), ...(style ?? []), ...(wedding ?? []),
    ...(metal ?? []), ...(carat ?? []).map(value => value + " ct carat"),
    ...metalOptions.filter(option => metal?.includes(option.finish)).map(option => option.label),
    ...(!isBand && shape?.length ? ["diamond cut"] : []),
    ...(category === "Fine Jewelry" ? ["ring"] : []),
  ];
  return { entry, words: normalize(fields.join(" ")).split(" ") };
});

export function searchProducts(query: string) {
  const phrase = normalize(query);
  if (!phrase) return [];
  const terms = phrase.split(" ");
  const seen = new Set<string>();
  return catalog.filter(({ words }) => terms.every((term, index) =>
    words.some(word => index === terms.length - 1 ? word.startsWith(term) : word === term || word === term + "s")
  )).map(({ entry }) => entry).sort((a, b) =>
    Number(normalize(b.item.name).includes(phrase)) - Number(normalize(a.item.name).includes(phrase))
  ).filter(({ item }) => {
    const key = normalize(item.name);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
