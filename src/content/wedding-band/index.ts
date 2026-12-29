import products from "./products.json";

const featured = ["florisse", "avenis", "solenthia", "piria"];
export const bands = [
  ...featured.flatMap(id => products.filter(product => product.id === id)),
  ...products.filter(product => !featured.includes(product.id)),
];

export const bandDescription =
  "Explore Luxonz wedding bands for her and him, from classic solid gold bands to sparkling pav\u00e9 and eternity rings. Find lab-grown diamond designs in 14K gold, 18K gold or platinum to pair with your engagement ring or wear on their own.";

export const bandStyles = ["Anniversary", "Eternity", "Nature", "Pave", "Prong", "Solid"];
