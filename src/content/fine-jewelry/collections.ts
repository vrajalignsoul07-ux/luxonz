import { ROUTES } from "@/constants/routes";
import type { CollectionProduct, FilterKey, JewelryCollection } from "@/types/collection.types";
import { bands, bandDescription, bandStyles } from "@/content/wedding-band";
import { slug } from "@/lib/collections";
import engagement from "./engagement-rings.json";
import rings from "./anniversary-rings.json";
import earrings from "./diamonds-earrings.json";
import bandMedia from "./band-media.json";
import rotations from "./rotations.json";
import { description, filters, metalOptions, products, shapes, sorting } from "./index";

const bandDetails = new Map(Object.entries(bandMedia));
const featuredRings = ["anniversary-piria", "anniversary-qeora", "anniversary-keova", "anniversary-onela"];
const productsRoot = "/images/products/";
const sequences: Record<string, (string | null)[]> = rotations;
const colors = [
  { label: "Yellow Gold", file: "yellow.jpg" },
  { label: "White Gold / Platinum", file: "white.jpg" },
  { label: "Rose Gold", file: "rose.jpg" },
];

type Source = (typeof engagement | typeof products | typeof rings | typeof earrings | typeof bands)[number];

function productSlug(id: string, prefix = "") {
  return id.slice(prefix.length).normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replaceAll(" ", "-");
}

function product(item: Source, category: string, prefix = ""): CollectionProduct {
  const base = `${productsRoot}${category}/${productSlug(item.id, prefix)}/`;
  const variants = "variants" in item ? item.variants : sequences[item.id] ?? [];
  // A null sequence still has a finish photo, but no interactive rotation.
  const finishes = (!("hasMetal" in item) || item.hasMetal) ? variants.map((sequence, index) => ({
    label: colors[index].label,
    image: base + colors[index].file,
    sequence,
  })) : [];
  const cuts = "shape" in item ? [item.shape] : "shapes" in item ? item.shapes : item.styles;
  return {
    id: category === "wedding-bands" ? "wedding-" + item.id : productSlug(item.id), name: item.name, price: item.price, original: item.original,
    ...("newestRank" in item ? { newestRank: item.newestRank } : { date: item.date }),
    image: base + "yellow.jpg",
    sideImage: "alternate" in item && item.alternate ? base + "side.jpg" : undefined,
    finishes,
    gallery: true,
    ...((category === "anniversary-rings" || category === "wedding-bands") && bandDetails.get(productSlug(item.id, prefix))),
    attributes: {
      shape: cuts.filter(Boolean).map((cut) =>
        shapes.find((name) => slug(name) === slug(cut)) ?? cut
      ),
      carat: item.carats,
      metal: finishes.map(({ label }) => label),
      style: item.styles,
      wedding: "wedding" in item && item.wedding ? [item.wedding] : [],
    },
  };
}

type Definition = Pick<JewelryCollection, "title" | "description" | "items"> &
  Partial<Omit<JewelryCollection, "filters" | "items" | "title" | "description">> & {
    labels?: Partial<Record<Exclude<FilterKey, "shape">, string>>;
    showAllShapes?: boolean;
    filterOptions?: Partial<Record<Exclude<FilterKey, "shape">, string[]>>;
  };

const icons = new Map([
  ...shapes.map((name) => [name, `/icons/diamond-shapes/${slug(name)}.svg`] as const),
  ...metalOptions.map(({ label }) => [label, `/icons/metal-types/${slug(label)}.svg`] as const),
  ...[...bandStyles, "Hidden Halo", "Side Stone", "Solitaire", "Three Stone", "Vintage"].map((name) => [name, `/icons/ring-styles/${slug(name)}.svg`] as const),
]);

function configure({ labels = {}, ...config }: Definition): JewelryCollection {
  const values = (key: FilterKey) => [...new Set(config.items.flatMap((item) => item.attributes[key] ?? []))];
  const available = values("shape");
  const choices = config.showAllShapes
    ? (config.shapes ?? shapes)
    : (config.shapes ?? shapes).filter((name) => available.includes(name));
  const iconMap = (names: string[]) => Object.fromEntries(names.flatMap((name) => {
    const icon = icons.get(name);
    return icon ? [[name, icon]] : [];
  }));
  const options = (key: FilterKey) => values(key).sort((a, b) =>
    key === "carat" ? Number(a) - Number(b) : a.localeCompare(b)
  );
  return {
    breadcrumb: config.title,
    layout: "compact",
    showCount: true,
    pageSize: 25,
    sorting,
    empty: { title: "Coming Soon", action: "Explore our products", href: ROUTES.shop, noMatches: "No matching jewelry" },
    shapeQuery: "diamond_shapes",
    shapeLabel: "Diamond shape",
    ...config,
    shapes: choices,
    shapeIcons: config.shapeIcons ?? iconMap(choices),
    filters: (Object.keys(labels) as (keyof typeof labels)[]).map((key) => {
      const available = config.filterOptions?.[key] ?? options(key);
      const metals = key === "metal" ? metalOptions.filter(({ finish, label }) =>
        available.includes(finish) || available.includes(label)
      ) : [];
      const values = metals.length ? metals.map(({ label }) => label) : available;
      return {
        key, label: labels[key] ?? key, options: values,
        icons: iconMap(values),
        matches: Object.fromEntries(metals.map(({ label, finish }) => [label, finish])),
      };
    }).filter((filter) => filter.options.length > 0),
  };
}

function comingSoon(title: string, description: string): Definition {
  return { title, description, items: [] };
}

const banner = (prefix: string) => ({ prefix, href: ROUTES.category("engagement-rings"), label: "Shop engagement rings" });
const { metal, carat } = filters;
const earringFilters = { carat, metal, style: "Earring Style" };
const earringProducts = earrings.map((item) => product(item, "fine-jewelry", "diamonds-"));
const pendingBandStyles = ["Classic", "Diamonds", "Designer"];
const definitions: [string, Definition][] = [
  ["engagement-rings", {
    title: "Engagement Rings",
    comingSoonStyles: ["Halo"],
    description: "Explore Luxonz lab-grown diamond engagement rings in 14k or 18k gold and platinum. Discover classic solitaires, hidden halos and pavé settings. Choose a diamond shape or browse by ring style to find your favorite design.",
    items: engagement.map((item) => product(item, "engagement-rings", "engagement-")),
    banner: { ...banner("/images/banners/engagement-wide-"), subtitle: "Choose the stone, then the setting" },
    labels: { carat, metal, style: filters.style },
  }],
  ["fine-jewelry", {
    title: "Fine Jewelry", description, items: products.map((item) => product(item, "fine-jewelry")), labels: filters,
    layout: "standard", pageSize: 25, showAllShapes: true,
    filterOptions: {
      style: ["Band", "Eternity", "Hidden Halo", "Nature", "Pave", "Side Stone", "Solitaire", "Three Stone", "Vintage"],
      wedding: bandStyles,
    },
  }],
  ["wedding-band", {
    title: "Wedding Band", description: bandDescription, items: bands.map((item) => ({
      ...product(item, "wedding-bands"), gallery: true,
      ...(item.galleryImages && { galleryImages: item.galleryImages, video: item.video, subtitle: item.subtitle, description: item.description }),
    })),
    layout: "tabbed", showCount: true,
    banner: { prefix: "/images/banners/wedding-band-", href: ROUTES.category("wedding-band"), label: "Shop wedding bands" },
    comingSoonStyles: pendingBandStyles,
    shapeQuery: "filter.p.m.custom.wedding_shape", shapeLabel: "Band style", shapes: bandStyles,
    labels: { carat, metal },
    tabs: [
      { value: "her", label: "For Her", choices: bandStyles },
      { value: "him", label: "For Him", choices: ["Solid"], pendingStyles: pendingBandStyles },
    ],
  }],
  ["anniversary-rings", {
    title: "Anniversary Rings",
    description: "Mark an anniversary with a Luxonz lab-grown diamond ring. Choose a delicate band to stack beside your wedding ring, a five-stone design to celebrate a milestone, or an eternity ring with diamonds all the way around. Explore round, oval, emerald and marquise cuts in gold and platinum.",
    items: [
      ...featuredRings.flatMap(id => rings.filter(item => item.id === id)),
      ...rings.filter(item => !featuredRings.includes(item.id)),
    ].map((item) => product(item, "anniversary-rings", "anniversary-")),
    labels: { carat, metal, style: filters.style },
  }],
  ["diamonds-earrings", {
    title: "Diamonds Earrings",
    description: "",
    banner: banner("/images/banners/earrings-"),
    items: earringProducts,
    labels: earringFilters,
  }],
  ["drop-dangle", {
    title: "Drop & Dangle",
    description: "Discover Luxonz drop and dangle earrings with lab-grown diamonds that catch the light as you move. Explore the contrast between a delicate stud and a suspended diamond, and choose the gold or platinum finish that suits your style.",
    items: earringProducts.filter((item) => item.id === "diamonds-haira"),
    labels: earringFilters,
  }],
  ["huggies-hoops", comingSoon("Huggies & Hoops", "Explore lab-grown diamond huggies and hoops from Luxonz. Small huggies sit close to the ear for an understated look, while larger hoops frame the face. Wear a pair on its own or combine it with studs to create an earring stack.")],
  ["crawler", comingSoon("Crawler", "Discover Luxonz diamond crawler earrings. A row of lab-grown diamonds follows the curve of the ear, giving the look of several studs in a single piece. Pair a crawler with a simple hoop or wear it alone.")],
  ["diamond-pendants", comingSoon("Diamond Pendants", "Explore Luxonz lab-grown diamond pendants in gold and platinum. Choose a solitaire to highlight a favorite diamond cut or a more intricate setting to mark a special occasion. Wear it on a single chain or layer it with other necklaces.")],
  ["necklaces", comingSoon("Necklaces", "Discover Luxonz necklaces with lab-grown diamonds. From a fine chain with a single diamond to a continuous line of stones, explore designs that sit close to the collarbone or layer at different lengths.")],
];

const registry = new Map(definitions.map(([key, definition]) => [key, configure(definition)]));
const aliases = new Map([
  ["fine-jewellery", "fine-jewelry"], ["wedding-bands", "wedding-band"],
  ["wedding-rings", "wedding-band"], ["diamond-earrings", "diamonds-earrings"],
]);

export function getCollection(slug: string) {
  return registry.get(aliases.get(slug) ?? slug);
}

// Existing links outside the Fine Jewelry catalog use the original generic template.
export const otherCollections = new Set([
  "rings", "earrings", "bracelets", "for-her", "for-him",
  "eternities", "stud-earrings", "tennis-bracelets",
]);

export const productCatalog = new Map(
  Array.from(registry.values()).flatMap(collection =>
    collection.items.map(item => [item.id, { item, collection }] as const)
  )
);
