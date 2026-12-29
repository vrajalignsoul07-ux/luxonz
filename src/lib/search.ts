import { productCatalog } from "@/content/fine-jewelry/collections";
import { metalOptions } from "@/content/fine-jewelry";

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9.]+/g, " ").trim();
}

const bandNames = new Set(Array.from(productCatalog.values())
  .filter(({ item }) => item.id.startsWith("wedding-"))
  .map(({ item }) => item.name));

const catalog = Array.from(productCatalog.values(), entry => {
  const { item, collection } = entry;
  const { shape, style, wedding, metal, carat } = item.attributes;
  const isBand = item.id.startsWith("wedding-");
  const category = item.id === "tcw" ? "Diamond Earrings" : isBand ? "Wedding Band" : collection.title;
  const fields = [
    item.name, category, bandNames.has(item.name) ? "band" : "", ...(shape ?? []), ...(style ?? []), ...(wedding ?? []),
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

export function searchSuggestions(query: string) {
  const prefix = normalize(query);
  if (!prefix) return [];
  const terms = prefix.split(" ");
  const partial = terms.pop()!;
  const completions = new Set<string>();
  for (const { words } of catalog) {
    if (!terms.every(term => words.includes(term))) continue;
    for (const word of words) {
      if (word.startsWith(partial)) completions.add([...terms, word].join(" "));
    }
  }
  const choices = Array.from(completions).sort();
  const first = choices[0];
  if (!first) return [];
  const isShape = catalog.some(({ entry }) => entry.item.attributes.shape?.some(shape => normalize(shape) === first));
  if (isShape) {
    choices.length = 1;
    for (const suffix of ["band", "bezel", "bezel solitaire ring", "bypass solitaire", "solitaire ring", "hidden halo"]) {
      if (!first.split(" ").includes(suffix.split(" ")[0])) choices.push(first + " " + suffix);
    }
  }
  return choices.slice(0, 5).map(full => ({ full, prefix, suffix: full.slice(prefix.length) }));
}
