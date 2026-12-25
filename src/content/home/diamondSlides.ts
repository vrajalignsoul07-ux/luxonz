import { ROUTES } from "@/constants/routes";
import type { StyleSlideItem } from "@/content/landing.types";

export const diamondSlides: (StyleSlideItem & { reflectionAt: string })[] = [
  {
    id: "emerald",
    reflectionAt: "83%",
    title: "Emerald",
    imageAlt: "Emerald cut diamond",
    description:
      "Architectural step-cut facets crafted for quiet, mirror-like clarity.",
    image: "/images/diamonds/emerald.jpg",
    href: ROUTES.shopByQuery("diamond_shapes=emerald"),
  },
  {
    id: "round",
    reflectionAt: "81%",
    title: "Round",
    imageAlt: "Round cut diamond",
    description:
      "A timeless silhouette brought to life with a 58-facet sparkle.",
    image: "/images/diamonds/round.jpg",
    href: ROUTES.shopByQuery("diamond_shapes=round"),
  },
  {
    id: "elongated-cushion",
    reflectionAt: "86%",
    title: "Elongated Cushion",
    imageAlt: "Elongated Cushion cut diamond",
    description:
      "Radiant diamonds, fine craftsmanship and timeless allure",
    image: "/images/diamonds/elongated-cushion.jpg",
    href: ROUTES.shopByQuery("diamond_shapes=cushion"),
  },
  {
    id: "radiant",
    reflectionAt: "84.5%",
    title: "Radiant",
    imageAlt: "Radiant cut diamond",
    description:
      "Cropped corners energized by dazzling brilliant-cut fire throughout.",
    image: "/images/diamonds/radiant.jpg",
    href: ROUTES.shopByQuery("diamond_shapes=radiant"),
  },
  {
    id: "marquise",
    reflectionAt: "77%",
    title: "Marquise",
    imageAlt: "Marquise cut diamond",
    description:
      "A slim, elongated shape that delivers a bold burst of sparkle.",
    image: "/images/diamonds/marquise.jpg",
    href: ROUTES.shopByQuery("diamond_shapes=marquise"),
  },
];
