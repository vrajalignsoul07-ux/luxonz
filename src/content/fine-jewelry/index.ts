import type { JewelryCollection } from "@/types/collection.types";
import products from "./products.json";

export { products };

export const description =
  "Explore Luxonz lab-grown diamond jewelry for everyday wear, from delicate earrings and pendants to necklaces and bracelets. Choose from 14K or 18K gold and platinum, and find a favorite piece to wear on its own, layer with your collection, or give to someone special.";

export const shapes = [
  "Asscher", "Elongated Cushion", "Emerald", "Heart",
  "Marquise", "Oval", "Pear", "Princess", "Radiant", "Round",
];

// The catalog tracks finish photos separately from the metal filter labels.
export const metalOptions = [
  ...["Rose", "White", "Yellow"].flatMap((color) =>
    [10, 14, 18].map((karat) => ({
      label: karat + "K " + color + " Gold",
      finish: color === "White" ? "White Gold / Platinum" : color + " Gold",
    }))
  ),
  { label: "Platinum", finish: "White Gold / Platinum" },
];

export const filters = {
  carat: "Carat Weight",
  metal: "Metal Type",
  style: "Ring Style",
  wedding: "Wedding Shape",
};

export const sorting = [
  { key: "featured", label: "Featured" },
  { key: "low", label: "Price: Low to High" },
  { key: "high", label: "Price: High to Low" },
  { key: "newest", label: "Newest" },
] satisfies JewelryCollection["sorting"];
