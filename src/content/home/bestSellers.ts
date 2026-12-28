import { ASSETS } from "@/constants/assets";
import { productPath } from "@/constants/routes";

export interface BestSellerItem {
  id: string;
  title: string;
  price: string;
  href: string;
  images: string[];
  metalImages: {
    yellow: string[];
    white: string[];
    rose: string[];
  };
  imageAlt: string;
  has360: boolean;
}

export const BEST_SELLER_ITEMS: BestSellerItem[] = [
  {
    id: "the-orlena",
    title: "The Orlena — Oval Cut Diamond Ring",
    price: "$1,048",
    href: productPath("orlena"),
    images: [
      ASSETS.RINGS.ENGAGEMENT,
      "/images/products/fine-jewelry/orlena/bestseller-side.webp",
    ],
    metalImages: {
      yellow: [
        ASSETS.RINGS.ENGAGEMENT,
        "/images/products/fine-jewelry/orlena/bestseller-side.webp",
      ],
      white: ["/images/products/fine-jewelry/orlena/white.jpg"],
      rose: ["/images/products/fine-jewelry/orlena/rose.jpg"],
    },
    imageAlt: "The Orlena oval cut diamond engagement ring in 18k yellow gold",
    has360: false,
  },
  {
    id: "the-bellave",
    title: "The Bellavé — Oval Diamond Split Shank",
    price: "$835",
    href: productPath("bellave"),
    images: [
      "/images/products/fine-jewelry/bellave/bestseller-front.webp",
      "/images/products/fine-jewelry/bellave/bestseller-34.webp",
      "/images/products/fine-jewelry/bellave/bestseller-side.webp",
    ],
    metalImages: {
      yellow: [
        "/images/products/fine-jewelry/bellave/bestseller-front.webp",
        "/images/products/fine-jewelry/bellave/bestseller-34.webp",
        "/images/products/fine-jewelry/bellave/bestseller-side.webp",
      ],
      white: ["/images/products/fine-jewelry/bellave/white.jpg"],
      rose: ["/images/products/fine-jewelry/bellave/rose.jpg"],
    },
    imageAlt: "The Bellavé oval diamond split shank ring",
    has360: true,
  },
  {
    id: "the-eveloria",
    title: "The Eveloria — Round Diamond Split Shank",
    price: "$835",
    href: productPath("eveloria"),
    images: [
      "/images/products/fine-jewelry/eveloria/bestseller-front.webp",
      "/images/products/fine-jewelry/eveloria/bestseller-34.webp",
      "/images/products/fine-jewelry/eveloria/bestseller-side.webp",
    ],
    metalImages: {
      yellow: [
        "/images/products/fine-jewelry/eveloria/bestseller-front.webp",
        "/images/products/fine-jewelry/eveloria/bestseller-34.webp",
        "/images/products/fine-jewelry/eveloria/bestseller-side.webp",
      ],
      white: ["/images/products/fine-jewelry/eveloria/white.jpg"],
      rose: ["/images/products/fine-jewelry/eveloria/rose.jpg"],
    },
    imageAlt: "The Eveloria round diamond split shank ring",
    has360: true,
  },
  {
    id: "the-galissea",
    title: "The Galissea — Oval Cut Diamond Solitaire",
    price: "$853",
    href: productPath("galissea"),
    images: [
      "/images/products/fine-jewelry/galissea/bestseller-front.webp",
      "/images/products/fine-jewelry/bellave/bestseller-side.webp",
    ],
    metalImages: {
      yellow: [
        "/images/products/fine-jewelry/galissea/bestseller-front.webp",
        "/images/products/fine-jewelry/bellave/bestseller-side.webp",
      ],
      white: ["/images/products/fine-jewelry/galissea/white.jpg"],
      rose: ["/images/products/fine-jewelry/galissea/rose.jpg"],
    },
    imageAlt: "The Galissea oval cut diamond solitaire ring",
    has360: true,
  },
  {
    id: "the-orissia",
    title: "The Orissia — Oval Diamond Hidden Halo",
    price: "$835",
    href: productPath("orissia"),
    images: [
      "/images/products/fine-jewelry/orissia/bestseller-front.webp",
      "/images/products/fine-jewelry/orissia/bestseller-34.webp",
    ],
    metalImages: {
      yellow: [
        "/images/products/fine-jewelry/orissia/bestseller-front.webp",
        "/images/products/fine-jewelry/orissia/bestseller-34.webp",
      ],
      white: ["/images/products/fine-jewelry/orissia/white.jpg"],
      rose: ["/images/products/fine-jewelry/orissia/rose.jpg"],
    },
    imageAlt: "The Orissia oval cut diamond hidden halo ring",
    has360: true,
  },
];
