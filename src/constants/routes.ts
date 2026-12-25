export const LANDING_ROUTES = {
  home: "/",
  virtualAppointment: "/virtual-appointment",
  contact: "/contact-us",
  faq: "/faq",
  blog: "/blog",
  wishlist: "/wishlist",
  diamondsGuide: "/diamonds-guide",
  ourStory: "/our-story",
  ourDiamonds: "/our-diamonds",
  shop: "/collections/fine-jewellery",
  shopRings: "/collections/rings",
  shopEarrings: "/collections/earrings",
  shopNecklaces: "/collections/necklaces",
  shopBracelets: "/collections/bracelets",
  shopForHer: "/collections/for-her",
  shopForHim: "/collections/for-him",
  shopByQuery: (query: string) => `/collections/fine-jewellery?${query}`,
  category: (slug: string) => `/collections/${slug}`,
} as const;

export const ROUTES = LANDING_ROUTES;
