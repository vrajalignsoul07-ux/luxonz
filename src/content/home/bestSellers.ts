import { ASSETS } from "@/constants/assets";
import { productPath } from "@/constants/routes";

export interface BestSellerItem {
  id: string;
  title: string;
  price: string;
  priceInr: number;
  originalInr: number;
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

const SPIN_BASE = "https://cdn.shopify.com/s/files/1/0716/8635/7183/files/";

const spinFrame = (prefix: string, frame: number) =>
  `${SPIN_BASE}${prefix}${frame}.jpg?width=800`;

export const BEST_SELLER_ITEMS: BestSellerItem[] = [
  {
    id: "the-orlena",
    title: "The Orlena — Oval Cut Diamond Ring",
    price: "Rs. 78,000",
    priceInr: 78000,
    originalInr: 173300,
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
      white: [
        "/images/products/fine-jewelry/orlena/white.jpg",
        "/images/products/fine-jewelry/orlena/side.jpg",
      ],
      rose: [
        "/images/products/fine-jewelry/orlena/rose.jpg",
        "/images/products/fine-jewelry/orlena/side.jpg",
      ],
    },
    imageAlt: "The Orlena oval cut diamond engagement ring in 18k yellow gold",
    has360: false,
  },
  {
    id: "the-bellave",
    title: "The Bellavé — Oval Diamond Split Shank",
    price: "Rs. 57,500",
    priceInr: 57500,
    originalInr: 127800,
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
      white: [
        "/images/products/fine-jewelry/bellave/white.jpg",
        spinFrame("WL147.6566_", 15),
        spinFrame("WL147.6566_", 26),
      ],
      rose: [
        "/images/products/fine-jewelry/bellave/rose.jpg",
        spinFrame("RL147.6566_", 15),
        spinFrame("RL147.6566_", 26),
      ],
    },
    imageAlt: "The Bellavé oval diamond split shank ring",
    has360: true,
  },
  {
    id: "the-eveloria",
    title: "The Eveloria — Round Diamond Split Shank",
    price: "Rs. 57,500",
    priceInr: 57500,
    originalInr: 127800,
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
      white: [
        "/images/products/fine-jewelry/eveloria/white.jpg",
        spinFrame("WL150.6569_", 15),
        spinFrame("WL150.6569_", 26),
      ],
      rose: [
        "/images/products/fine-jewelry/eveloria/rose.jpg",
        spinFrame("RL150.6569_", 15),
        spinFrame("RL150.6569_", 26),
      ],
    },
    imageAlt: "The Eveloria round diamond split shank ring",
    has360: true,
  },
  {
    id: "the-galissea",
    title: "The Galissea — Oval Cut Diamond Solitaire",
    price: "Rs. 65,500",
    priceInr: 65500,
    originalInr: 145400,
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
      white: [
        "/images/products/fine-jewelry/galissea/white.jpg",
        spinFrame("WL148.6567_", 15),
        spinFrame("WL148.6567_", 26),
      ],
      rose: [
        "/images/products/fine-jewelry/galissea/rose.jpg",
        spinFrame("RL148.6567_", 15),
        spinFrame("RL148.6567_", 26),
      ],
    },
    imageAlt: "The Galissea oval cut diamond solitaire ring",
    has360: true,
  },
  {
    id: "the-orissia",
    title: "The Orissia — Oval Diamond Hidden Halo",
    price: "Rs. 57,500",
    priceInr: 57500,
    originalInr: 127800,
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
      white: [
        "/images/products/fine-jewelry/orissia/white.jpg",
        spinFrame("WL80.6506_", 15),
        spinFrame("WL80.6506_", 26),
      ],
      rose: [
        "/images/products/fine-jewelry/orissia/rose.jpg",
        spinFrame("RL80.6506_", 15),
        spinFrame("RL80.6506_", 26),
      ],
    },
    imageAlt: "The Orissia oval cut diamond hidden halo ring",
    has360: true,
  },
];
