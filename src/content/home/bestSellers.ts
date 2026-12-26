import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";

export interface BestSellerItem {
  id: string;
  title: string;
  price: string;
  href: string;
  images: string[];
  imageAlt: string;
  has360: boolean;
}

export const BEST_SELLER_ITEMS: BestSellerItem[] = [
  {
    id: "the-orlena",
    title: "The Orlena — Oval Cut Diamond Ring",
    price: "$1,048",
    href: ROUTES.category("engagement-rings"),
    images: [
      ASSETS.RINGS.ENGAGEMENT,
      "/images/products/fine-jewelry/orlena/bestseller-side.webp",
    ],
    imageAlt: "The Orlena oval cut diamond engagement ring in 18k yellow gold",
    has360: false,
  },
  {
    id: "the-bellave",
    title: "The Bellavé — Oval Diamond Split Shank",
    price: "$835",
    href: ROUTES.shopByQuery("category=solitaire"),
    images: [
      "/images/products/fine-jewelry/bellave/bestseller-front.webp",
      "/images/products/fine-jewelry/bellave/bestseller-34.webp",
      "/images/products/fine-jewelry/bellave/bestseller-side.webp",
    ],
    imageAlt: "The Bellavé oval diamond split shank ring",
    has360: true,
  },
  {
    id: "the-eveloria",
    title: "The Eveloria — Round Diamond Split Shank",
    price: "$835",
    href: ROUTES.shopByQuery("category=solitaire"),
    images: [
      "/images/products/fine-jewelry/eveloria/bestseller-front.webp",
      "/images/products/fine-jewelry/eveloria/bestseller-34.webp",
      "/images/products/fine-jewelry/eveloria/bestseller-side.webp",
    ],
    imageAlt: "The Eveloria round diamond split shank ring",
    has360: true,
  },
  {
    id: "the-galissea",
    title: "The Galissea — Oval Cut Diamond Solitaire",
    price: "$853",
    href: ROUTES.shopByQuery("category=solitaire"),
    images: [
      "/images/products/fine-jewelry/galissea/bestseller-front.webp",
      "/images/products/fine-jewelry/bellave/bestseller-side.webp",
    ],
    imageAlt: "The Galissea oval cut diamond solitaire ring",
    has360: true,
  },
  {
    id: "the-orissia",
    title: "The Orissia — Oval Diamond Hidden Halo",
    price: "$835",
    href: ROUTES.shopByQuery("category=hidden-halo"),
    images: [
      "/images/products/fine-jewelry/orissia/bestseller-front.webp",
      "/images/products/fine-jewelry/orissia/bestseller-34.webp",
    ],
    imageAlt: "The Orissia oval cut diamond hidden halo ring",
    has360: true,
  },
];
