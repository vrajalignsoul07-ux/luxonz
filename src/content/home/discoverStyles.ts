import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import type { DiscoverStylesContent } from "@/content/landing.types";

export const discoverStylesContent: DiscoverStylesContent = {
  title: "DISCOVER STYLES",
  items: [
    {
      id: "hidden-halo",
      title: "Hidden halo",
      description:
        "A hidden halo that adds a touch of captivating, unexpected sparkle",
      href: ROUTES.shopByQuery("category=hidden-halo"),
      image: ASSETS.RINGS.CUTOUT_3,
      imageAlt: "Rose gold twisting diamond engagement ring cutout",
    },
    {
      id: "solitaire",
      title: "Solitaire",
      description:
        "A single diamond glowing with timeless, captivating beauty",
      href: ROUTES.shopByQuery("category=solitaire"),
      image: ASSETS.RINGS.CUTOUT_1,
      imageAlt: "Twisted 18k yellow gold solitaire diamond ring cutout",
    },
    {
      id: "side-stones",
      title: "Side Stones",
      description:
        "Radiant diamonds, fine craftsmanship and timeless allure",
      href: ROUTES.shopByQuery("category=side-stones"),
      image: ASSETS.RINGS.CUTOUT_2,
      imageAlt: "18k yellow gold diamond eternity ring cutout",
    },
    {
      id: "pave",
      title: "Pave",
      description:
        "Sparkling diamonds with refined detailing for endless enchantment",
      href: ROUTES.shopByQuery("category=pave"),
      image: ASSETS.RINGS.CUTOUT_4,
      imageAlt: "18k yellow gold pavé diamond row ring cutout",
    },
  ],
};
