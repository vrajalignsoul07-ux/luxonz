import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { navigationLabels } from "@/content";
import type {
  MegaMenuKey,
  MegaMenuSection,
  PrimaryNavItem,
} from "@/types/landing.types";

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  {
    id: "fine-jewelry",
    label: navigationLabels.fineJewelry,
    href: ROUTES.shop,
    hasDropdown: true,
  },
  {
    id: "engagement-rings",
    label: navigationLabels.engagementRings,
    href: ROUTES.category("engagement-rings"),
    hasDropdown: true,
  },
  {
    id: "wedding-rings",
    label: navigationLabels.weddingRings,
    href: ROUTES.category("wedding-band"),
    hasDropdown: true,
  },
  {
    id: "diamonds",
    label: navigationLabels.diamonds,
    href: ROUTES.labDiamonds,
    hasDropdown: true,
  },
  { id: "education", label: navigationLabels.education, href: ROUTES.education, hasDropdown: true },
  {
    id: "blogs",
    label: navigationLabels.customEngagementRings,
    href: ROUTES.customEngagementRings,
    hasDropdown: false,
  },
];

export const MEGA_MENUS: Record<MegaMenuKey, MegaMenuSection> = {
  "fine-jewelry": {
    key: "fine-jewelry",
    label: navigationLabels.fineJewelry,
    layout: "split-editorial",
    columns: [
      {
        heading: "Rings",
        links: [
          { label: "Wedding Bands", href: ROUTES.category("wedding-band") },
          { label: "Anniversary Rings", href: ROUTES.category("anniversary-rings") },
        ],
      },
      {
        heading: "Earrings",
        links: [
          { label: "Diamonds Earrings", href: ROUTES.category("diamonds-earrings") },
          { label: "Drop & Dangle", href: ROUTES.category("drop-dangle") },
          { label: "Huggies & Hoops", href: ROUTES.category("huggies-hoops") },
          { label: "Crawler", href: ROUTES.category("crawler") },
        ],
      },
      {
        heading: "Necklaces",
        links: [
          { label: "Diamond Pendants", href: ROUTES.category("diamond-pendants") },
          { label: "Necklaces", href: ROUTES.shopNecklaces },
        ],
      },
    ],
    feature: {
      eyebrow: "FINE JEWELRY",
      title: "Your Story, Set In Stone.",
      description:
        "Discover handcrafted jewelry designed to celebrate every chapter of love — refined, radiant, and uniquely yours.",
      ctaLabel: "SHOP NOW",
      ctaHref: ROUTES.shop,
      image: ASSETS.MEGA_MENU.JEWELLERY,
      imageAlt: "Close-up editorial portrait featuring sparkling diamond earrings and ring",
      tone: "dark",
    },
  },
  "engagement-rings": {
    key: "engagement-rings",
    label: navigationLabels.engagementRings,
    layout: "symmetric",
    columns: [
      {
        heading: "Preset Engagement Rings",
        headingHref: ROUTES.category("engagement-rings"),
        twoColumns: true,
        links: [
          { label: "Round", href: ROUTES.engagementFilter("shape", "Round"), diamondShape: "round" },
          { label: "Emerald", href: ROUTES.engagementFilter("shape", "Emerald"), diamondShape: "emerald" },
          { label: "Radiant", href: ROUTES.engagementFilter("shape", "Radiant"), diamondShape: "radiant" },
          { label: "Marquise", href: ROUTES.engagementFilter("shape", "Marquise"), diamondShape: "marquise" },
          { label: "Oval", href: ROUTES.engagementFilter("shape", "Oval"), diamondShape: "oval" },
          { label: "Pear", href: ROUTES.engagementFilter("shape", "Pear"), diamondShape: "pear" },
          { label: "Princess", href: ROUTES.engagementFilter("shape", "Princess"), diamondShape: "princess" },
          { label: "Elongated Cushion", href: ROUTES.engagementFilter("shape", "Elongated Cushion"), diamondShape: "cushion" },
          { label: "Asscher", href: ROUTES.engagementFilter("shape", "Asscher"), diamondShape: "asscher" },
        ],
      },
      {
        heading: "Shop by Style",
        twoColumns: true,
        links: [
          { label: "Solitaire", href: ROUTES.engagementFilter("ring_style", "Solitaire") },
          { label: "Vintage", href: ROUTES.engagementFilter("ring_style", "Vintage") },
          { label: "Hidden Halo", href: ROUTES.engagementFilter("ring_style", "Hidden Halo") },
          { label: "Three Stone", href: ROUTES.engagementFilter("ring_style", "Three Stone") },
          { label: "Nature", href: ROUTES.engagementFilter("ring_style", "Nature") },
          { label: "Side Stone", href: ROUTES.engagementFilter("ring_style", "Side Stone") },
          { label: "Pave", href: ROUTES.engagementFilter("ring_style", "Pave") },
          { label: "Halo", href: ROUTES.engagementFilter("ring_style", "Halo") },
        ],
      },
    ],
    feature: {
      eyebrow: "ENGAGEMENT RINGS",
      title: "Designed for Forever.",
      description: "Where a moment becomes forever.",
      ctaLabel: "SHOP RINGS",
      ctaHref: ROUTES.category("engagement-rings"),
      image: "/images/megamenu/engagement-preset.jpg",
      imageAlt: "Engagement rings",
      tone: "dark",
    },
  },
  "wedding-rings": {
    key: "wedding-rings",
    label: navigationLabels.weddingRings,
    layout: "split-editorial",
    columns: [
      {
        heading: "For her",
        links: [
          { label: "Nature", href: ROUTES.weddingFilter("Nature") },
          { label: "Solid", href: ROUTES.weddingFilter("Solid") },
          { label: "Pave", href: ROUTES.weddingFilter("Pave") },
          { label: "Eternity", href: ROUTES.weddingFilter("Eternity") },
          { label: "Anniversary", href: ROUTES.weddingFilter("Anniversary") },
          { label: "Prong", href: ROUTES.weddingFilter("Prong") },
        ],
      },
      {
        heading: "For him",
        links: [
          { label: "Classic", href: ROUTES.weddingFilter("Classic") },
          { label: "Diamonds", href: ROUTES.weddingFilter("Diamonds") },
          { label: "Designer", href: ROUTES.weddingFilter("Designer") },
        ],
      },
    ],
    feature: {
      eyebrow: "WEDDING RINGS",
      title: "Crafted for Forever.",
      description:
        "Paired diamond and precious-metal bands made to stack effortlessly beside your engagement ring.",
      ctaLabel: "SHOP BANDS",
      ctaHref: ROUTES.category("wedding-band"),
      image: "/images/megamenu/wedding-rings.jpg",
      imageAlt: "Wedding rings",
      tone: "dark",
    },
  },
  diamonds: {
    key: "diamonds",
    label: navigationLabels.diamonds,
    layout: "catalog",
    columns: [
      {
        heading: "Shop by Shape",
        headingHref: ROUTES.labDiamonds,
        threeColumns: true,
        links: [
          { label: "Round", href: ROUTES.diamondFilter("shape", "Round"), diamondShape: "round" },
          { label: "Emerald", href: ROUTES.diamondFilter("shape", "Emerald"), diamondShape: "emerald" },
          { label: "Heart", href: ROUTES.diamondFilter("shape", "Heart"), diamondShape: "heart" },
          { label: "Marquise", href: ROUTES.diamondFilter("shape", "Marquise"), diamondShape: "marquise" },
          { label: "Oval", href: ROUTES.diamondFilter("shape", "Oval"), diamondShape: "oval" },
          { label: "Pear", href: ROUTES.diamondFilter("shape", "Pear"), diamondShape: "pear" },
          { label: "Princess", href: ROUTES.diamondFilter("shape", "Princess"), diamondShape: "princess" },
          { label: "Radiant", href: ROUTES.diamondFilter("shape", "Radiant"), diamondShape: "radiant" },
          { label: "E. Cushion", href: ROUTES.diamondFilter("shape", "E. Cushion"), diamondShape: "cushion" },
          { label: "Asscher", href: ROUTES.diamondFilter("shape", "Asscher"), diamondShape: "asscher" },
          { label: "Dutch Marquise", href: ROUTES.diamondFilter("shape", "Dutch Marquise"), diamondShape: "dutch-marquise" },
          { label: "Portuguese", href: ROUTES.diamondFilter("shape", "Portuguese"), diamondShape: "portuguese" },
          { label: "Old Mine", href: ROUTES.diamondFilter("shape", "Old Mine"), diamondShape: "old-mine" },
        ],
      },
      {
        heading: "Shop by Color",
        headingHref: ROUTES.labDiamonds,
        twoColumns: true,
        links: [
          { label: "White", href: ROUTES.labDiamonds, gemColor: "#F4F6FA" },
          { label: "Pink", href: ROUTES.diamondFilter("color", "Pink"), gemColor: "#F076B3" },
          { label: "Blue", href: ROUTES.diamondFilter("color", "Blue"), gemColor: "#4770EB" },
          { label: "Yellow", href: ROUTES.diamondFilter("color", "Yellow"), gemColor: "#FFD600" },
          { label: "Green", href: ROUTES.diamondFilter("color", "Green"), gemColor: "#1FAD1F" },
          { label: "Orange", href: ROUTES.diamondFilter("color", "Orange"), gemColor: "#FF8000" },
          { label: "Red", href: ROUTES.diamondFilter("color", "Red"), gemColor: "#CC0000" },
          { label: "Purple", href: ROUTES.diamondFilter("color", "Purple"), gemColor: "#B375F0" },
          { label: "Brown", href: ROUTES.diamondFilter("color", "Brown"), gemColor: "#7A3D1F" },
          { label: "Gray", href: ROUTES.diamondFilter("color", "Gray"), gemColor: "#808080" },
          { label: "Black", href: ROUTES.diamondFilter("color", "Black"), gemColor: "#000000" },
        ],
      },
    ],
    feature: {
      eyebrow: "DIAMONDS",
      title: "Pure Brilliance.",
      description:
        "GIA & IGI certified diamonds selected for exceptional cut, clarity, and timeless sparkle.",
      ctaLabel: "EXPLORE DIAMONDS",
      ctaHref: ROUTES.ourDiamonds,
      image: ASSETS.MEGA_MENU.ENGAGEMENT,
      imageAlt: "Radiant oval solitaire diamond engagement ring",
      tone: "dark",
    },
  },
  education: {
    key: "education",
    label: navigationLabels.education,
    layout: "split-editorial",
    columns: [
      {
        heading: "Diamonds",
        headingHref: ROUTES.education + "/4cs",
        links: [
          { label: "4 C\u2019S", href: ROUTES.education + "/4cs" },
          { label: "Shapes", href: ROUTES.education + "/shapes" },
          { label: "Diamond Types", href: ROUTES.education + "/diamonds-types" },
          { label: "Anatomy", href: ROUTES.education + "/anatomy" },
          { label: "Sparkle", href: ROUTES.education + "/sparkle" },
          { label: "Symmetry", href: ROUTES.education + "/symmetry" },
        ],
      },
      {
        heading: "Engagement Rings",
        headingHref: ROUTES.ringEducation + "/ring-styles",
        links: [
          { label: "Ring Styles", href: ROUTES.ringEducation + "/ring-styles" },
          { label: "Setting Types", href: ROUTES.ringEducation + "/setting-types" },
          { label: "Metals", href: ROUTES.ringEducation + "/metals" },
        ],
      },
    ],
    feature: {
      eyebrow: "EDUCATION",
      title: "Education Center",
      description: "",
      ctaLabel: "Education Center",
      ctaHref: ROUTES.education,
      image: ASSETS.MEGA_MENU.EDUCATION,
      imageAlt: "Education - a diamond engagement ring held between two fingers",
      tone: "dark",
    },
  },
};
