import products from "./products.json";

export { products };

export const description =
  "Explore Luxonz lab-grown diamond jewelry for everyday wear, from delicate earrings and pendants to necklaces and bracelets. Choose from 14K or 18K gold and platinum, and find a favorite piece to wear on its own, layer with your collection, or give to someone special.";

export const shapes = [
  "Asscher", "Elongated Cushion", "Elongated cushion", "Emerald", "Heart",
  "Marquise", "Oval", "Pear", "Princess", "Radiant", "Round",
];

export const filters = {
  carat: {
    label: "Carat Weight",
    options: ["1", "1.5", "2", "2.5", "3", "3.5", "4", "4.5", "5", "6"],
  },
  metal: {
    label: "Metal Type",
    options: ["Rose", "White", "Yellow"].flatMap((color) =>
      [10, 14, 18].map((karat) => `${karat}K ${color} Gold`)
    ).concat("Platinum"),
  },
  style: {
    label: "Ring Style",
    options: ["Band", "Eternity", "Hidden Halo", "Nature", "Pave", "Side Stone", "Solitaire", "Three Stone", "Vintage"],
  },
  wedding: { label: "Wedding Shape", options: ["Anniversary", "Eternity", "Nature", "Pave", "Prong", "Solid"] },
};

export const sorting = ["Featured", "Price: Low to High", "Price: High to Low", "Newest"];
