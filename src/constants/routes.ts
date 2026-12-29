const labDiamonds = "/collections/lab-diamonds?view=lab-diamonds&mode=diamond";

export const LANDING_ROUTES = {
  home: "/",
  cart: "/cart",
  checkout: "/checkout",
  search: (query: string) => "/search?" + new URLSearchParams({ q: query.trim(), "options[prefix]": "last" }),
  customEngagementRings: "/pages/custom-engagement-rings",
  virtualAppointment: "https://calendly.com/luxumoonjewels1/30min",
  contact: "/contact-us",
  faq: "/faq",
  blog: "/blog",
  wishlist: "/wishlist",
  education: "/blogs/diamonds-education",
  ringEducation: "/blogs/engagement-rings-education",
  diamondsGuide: "/diamonds-guide",
  ourStory: "/our-story",
  ourDiamonds: "/our-diamonds",
  shop: "/collections/fine-jewelry",
  shopRings: "/collections/rings",
  shopEarrings: "/collections/earrings",
  shopNecklaces: "/collections/necklaces",
  shopBracelets: "/collections/bracelets",
  shopForHer: "/collections/for-her",
  shopForHim: "/collections/for-him",
  labDiamonds,
  diamondFilter: (key: "shape" | "color", value: string) =>
    labDiamonds + "&" + new URLSearchParams({ [key]: value }).toString(),
  weddingFilter: (style: string) =>
    "/collections/wedding-band?sort_by=best-selling&filter.p.m.custom.wedding_shape=" + encodeURIComponent(style),
  engagementFilter: (key: "shape" | "ring_style", value: string) =>
    "/collections/engagement-rings?sort_by=manual&filter.p.m.custom." + key + "=" + encodeURIComponent(value),
  shopByQuery: (query: string) => `/collections/fine-jewelry?${query}`,
  category: (slug: string) => `/collections/${slug}`,
  policy: (slug: string) => `/policies/${slug}`,
} as const;

export const ROUTES = LANDING_ROUTES;

export const bellaroseSlug = "the-bellarose-3-ct-oval-diamond-hidden-halo-engagement-ring";

export function productPath(id: string) {
  if (id === "bellarose") return "/products/" + bellaroseSlug;
  if (id === "delorenth") return "/products/the-delorenth-3-ct-elongated-cushion-hidden-halo-thick-band-solitaire-ring";
  return "/products/" + id;
}
