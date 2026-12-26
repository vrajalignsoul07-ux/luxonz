import type { FilterKey, JewelryCollection, Selection, SortKey } from "@/content/collection.types";

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export function initialSelection(collection: JewelryCollection, params: URLSearchParams, choices: string[]) {
  const selected: Selection = {};
  function select(key: FilterKey, query: string, options: string[]) {
    const value = params.get(query);
    if (!value) return;
    const requested = value === "cushion" ? "elongated-cushion" : slug(value);
    const match = options.find((option) => slug(option) === requested);
    if (match) selected[key] = [match];
    else if (key === "style" && collection.comingSoonStyles?.includes(value)) selected[key] = [value];
  }
  select("shape", "filter.p.m.custom.shape", choices);
  select("style", "filter.p.m.custom.ring_style", collection.filters.find((filter) => filter.key === "style")?.options ?? []);
  if (collection.tabs) select("shape", "style", choices);
  select("shape", collection.shapeQuery, choices);
  const requestedStyle = params.get(collection.shapeQuery);
  if (requestedStyle && collection.comingSoonStyles?.includes(requestedStyle)) {
    selected.style = [requestedStyle];
  }
  for (const filter of collection.filters) select(filter.key, filter.key, filter.options);
  return selected;
}

export function visibleProducts({ items, filters }: JewelryCollection, selection: Selection, sort: SortKey) {
  const keys = Object.keys(selection) as FilterKey[];
  // Prefer exact product attributes when available. Legacy items only record finish.
  const matches = new Map(filters.map((filter) => [filter.key, filter.matches]));
  const visible = items.filter(({ attributes }) => keys.every((key) =>
    !selection[key]?.length || selection[key].some((value) =>
      attributes[key]?.includes(value) || attributes[key]?.includes(matches.get(key)?.[value] ?? value)
    )
  ));
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  if (sort === "newest") visible.sort((a, b) => a.newestRank !== undefined && b.newestRank !== undefined
    ? a.newestRank - b.newestRank
    : (b.date ?? "").localeCompare(a.date ?? ""));
  return visible;
}
