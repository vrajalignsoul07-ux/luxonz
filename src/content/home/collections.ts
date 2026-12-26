import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import type { CollectionsCarouselContent } from "@/content/landing.types";

export const collectionsCarouselContent: CollectionsCarouselContent = {
  title: "Our Collections",
  items: [
    {
      id: "engagement-rings",
      title: "Engagement Rings",
      ctaLabel: "Shop now",
      href: ROUTES.category("engagement-rings"),
      image: ASSETS.COLLECTIONS.ENGAGEMENT_RINGS,
      imageAlt: "Curated arrangement of diamond engagement rings with ivory silk ribbon",
    },
    {
      id: "eternity-band",
      title: "Eternity Band",
      ctaLabel: "Shop now",
      href: ROUTES.category("eternities"),
      image: ASSETS.COLLECTIONS.ETERNITY_BAND,
      imageAlt: "Yellow gold and white gold emerald-cut diamond eternity bands on espresso velvet",
    },
    {
      id: "fine-jewelry",
      title: "Fine Jewelry",
      ctaLabel: "Shop now",
      href: ROUTES.shop,
      image: ASSETS.COLLECTIONS.FINE_JEWELRY,
      imageAlt: "Trio of round, heart, and princess-cut diamond stud earrings on espresso velvet",
    },
    {
      id: "wedding-band",
      title: "Wedding Band",
      ctaLabel: "Shop now",
      href: ROUTES.category("wedding-band"),
      image: ASSETS.COLLECTIONS.WEDDING_BAND,
      imageAlt: "Modern yellow, rose, and white gold wedding bands with cream silk ribbon",
    },
    {
      id: "diamond-bracelets",
      title: "Diamond Bracelets",
      ctaLabel: "Shop now",
      href: ROUTES.category("tennis-bracelets"),
      image: ASSETS.COLLECTIONS.DIAMOND_BRACELETS,
      imageAlt: "Yellow gold and white gold diamond tennis bracelets coiled beside cream ribbon",
    },
  ],
};
