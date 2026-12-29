import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import type { CollectionsCarouselContent } from "@/types/landing.types";

export const collectionsCarouselContent: CollectionsCarouselContent = {
  title: "Our Collections",
  items: [
    {
      id: "engagement-rings",
      title: "Engagement Rings",
      ctaLabel: "Shop now",
      href: ROUTES.category("engagement-rings"),
      image: "/images/collections/navy-1.jpeg",
      imageAlt: "Diamond engagement ring on a navy background",
    },
    {
      id: "eternity-band",
      title: "Eternity Band",
      ctaLabel: "Shop now",
      href: ROUTES.weddingFilter("Eternity"),
      image: "/images/collections/navy-2.jpeg",
      imageAlt: "Diamond eternity bands on a navy background",
    },
    {
      id: "fine-jewelry",
      title: "Fine Jewelry",
      ctaLabel: "Shop now",
      href: ROUTES.shop,
      image: "/images/collections/navy-3.jpeg",
      imageAlt: "Fine diamond jewelry on a navy background",
    },
    {
      id: "wedding-band",
      title: "Wedding Band",
      ctaLabel: "Shop now",
      href: ROUTES.category("wedding-band"),
      image: "/images/collections/navy-4.jpeg",
      imageAlt: "Wedding bands on a navy background",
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
