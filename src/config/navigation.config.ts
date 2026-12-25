import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { navigationLabels } from "@/content";
import type {
  MegaMenuKey,
  MegaMenuSection,
  PrimaryNavItem,
} from "@/content/landing.types";

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  {
    id: "fine-jewelry",
    label: navigationLabels.fineJewelry,
    href: ROUTES.category("fine-jewellery"),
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
    href: ROUTES.category("wedding-rings"),
    hasDropdown: true,
  },
  {
    id: "diamonds",
    label: navigationLabels.diamonds,
    href: ROUTES.category("diamonds"),
    hasDropdown: true,
  },
  { id: "education", label: navigationLabels.education, hasDropdown: true },
  {
    id: "blogs",
    label: navigationLabels.customEngagementRings,
    href: ROUTES.virtualAppointment,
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
          { label: "Wedding Bands", href: ROUTES.category("wedding-bands") },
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
      ctaHref: ROUTES.category("fine-jewellery"),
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
        heading: "Shape",
        headingHref: ROUTES.shopRings,
        twoColumns: true,
        links: [
          { label: "Round", href: ROUTES.shopByQuery("diamond_shapes=round"), diamondShape: "round" },
          { label: "Emerald", href: ROUTES.shopByQuery("diamond_shapes=emerald"), diamondShape: "emerald" },
          { label: "Radiant", href: ROUTES.shopByQuery("diamond_shapes=radiant"), diamondShape: "radiant" },
          { label: "Marquise", href: ROUTES.shopByQuery("diamond_shapes=marquise"), diamondShape: "marquise" },
          { label: "Oval", href: ROUTES.shopByQuery("diamond_shapes=oval"), diamondShape: "oval" },
          { label: "Pear", href: ROUTES.shopByQuery("diamond_shapes=pear"), diamondShape: "pear" },
          { label: "Princess", href: ROUTES.shopByQuery("diamond_shapes=princess"), diamondShape: "princess" },
          { label: "Elongated Cushion", href: ROUTES.shopByQuery("diamond_shapes=cushion"), diamondShape: "cushion" },
          { label: "Asscher", href: ROUTES.shopByQuery("diamond_shapes=asscher"), diamondShape: "asscher" },
        ],
      },
      {
        heading: "Build your own",
        links: [
          { label: "Start with a Setting", href: ROUTES.shopByQuery("mode=setting") },
          { label: "Start with a Diamond", href: ROUTES.shopByQuery("mode=diamond") },
          { label: "Shop Preset Ring Collections", href: ROUTES.shopRings },
        ],
      },
      {
        heading: "Style",
        twoColumns: true,
        links: [
          { label: "Solitaire", href: ROUTES.shopByQuery("style=solitaire") },
          { label: "Vintage", href: ROUTES.shopByQuery("style=vintage") },
          { label: "Hidden Halo", href: ROUTES.shopByQuery("style=hidden-halo") },
          { label: "Three Stone", href: ROUTES.shopByQuery("style=three-stone") },
          { label: "Nature", href: ROUTES.shopByQuery("style=nature") },
          { label: "Side Stone", href: ROUTES.shopByQuery("style=side-stone") },
          { label: "Pave", href: ROUTES.shopByQuery("style=pave") },
          { label: "Halo", href: ROUTES.shopByQuery("style=halo") },
        ],
      },
    ],
    feature: {
      eyebrow: "ENGAGEMENT RINGS",
      title: "Designed for Forever.",
      description: "Where a moment becomes forever.",
      ctaLabel: "SHOP RINGS",
      ctaHref: ROUTES.category("engagement-rings"),
      image: ASSETS.MEGA_MENU.ENGAGEMENT,
      imageAlt: "Hands wearing a radiant oval solitaire diamond engagement ring on warm silk",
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
          { label: "Nature", href: ROUTES.shopByQuery("collection=wedding&for=her&style=nature") },
          { label: "Solid", href: ROUTES.shopByQuery("collection=wedding&for=her&style=solid") },
          { label: "Pave", href: ROUTES.shopByQuery("collection=wedding&for=her&style=pave") },
          { label: "Eternity", href: ROUTES.category("eternities") },
          { label: "Anniversary", href: ROUTES.category("anniversary-rings") },
          { label: "Prong", href: ROUTES.shopByQuery("collection=wedding&for=her&style=prong") },
        ],
      },
      {
        heading: "For him",
        links: [
          { label: "Classic", href: ROUTES.shopByQuery("collection=wedding&for=him&style=classic") },
          { label: "Diamonds", href: ROUTES.shopByQuery("collection=wedding&for=him&style=diamonds") },
          { label: "Designer", href: ROUTES.shopByQuery("collection=wedding&for=him&style=designer") },
        ],
      },
    ],
    feature: {
      eyebrow: "WEDDING RINGS",
      title: "Crafted for Forever.",
      description:
        "Paired diamond and precious-metal bands made to stack effortlessly beside your engagement ring.",
      ctaLabel: "SHOP BANDS",
      ctaHref: ROUTES.shopRings,
      image: ASSETS.MEGA_MENU.GIFTING,
      imageAlt: "Luxury cream jewelry gift box with diamond bracelet and pendant necklace",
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
        threeColumns: true,
        links: [
          { label: "Round", href: ROUTES.shopByQuery("diamond_shapes=round"), diamondShape: "round" },
          { label: "Emerald", href: ROUTES.shopByQuery("diamond_shapes=emerald"), diamondShape: "emerald" },
          { label: "Heart", href: ROUTES.shopByQuery("diamond_shapes=heart"), diamondShape: "heart" },
          { label: "Marquise", href: ROUTES.shopByQuery("diamond_shapes=marquise"), diamondShape: "marquise" },
          { label: "Oval", href: ROUTES.shopByQuery("diamond_shapes=oval"), diamondShape: "oval" },
          { label: "Pear", href: ROUTES.shopByQuery("diamond_shapes=pear"), diamondShape: "pear" },
          { label: "Princess", href: ROUTES.shopByQuery("diamond_shapes=princess"), diamondShape: "princess" },
          { label: "Radiant", href: ROUTES.shopByQuery("diamond_shapes=radiant"), diamondShape: "radiant" },
          { label: "E. Cushion", href: ROUTES.shopByQuery("diamond_shapes=cushion"), diamondShape: "cushion" },
          { label: "Asscher", href: ROUTES.shopByQuery("diamond_shapes=asscher"), diamondShape: "asscher" },
          { label: "Dutch Marquise", href: ROUTES.shopByQuery("diamond_shapes=dutch-marquise"), diamondShape: "dutch-marquise" },
          { label: "Portuguese", href: ROUTES.shopByQuery("diamond_shapes=portuguese"), diamondShape: "portuguese" },
          { label: "Old Mine", href: ROUTES.shopByQuery("diamond_shapes=old-mine"), diamondShape: "old-mine" },
        ],
      },
      {
        heading: "Shop by Color",
        twoColumns: true,
        links: [
          { label: "White", href: ROUTES.shopByQuery("color=white"), gemColor: "#EFEFF0" },
          { label: "Pink", href: ROUTES.shopByQuery("color=pink"), gemColor: "#EF71AC" },
          { label: "Blue", href: ROUTES.shopByQuery("color=blue"), gemColor: "#436DE7" },
          { label: "Yellow", href: ROUTES.shopByQuery("color=yellow"), gemColor: "#FFDD00" },
          { label: "Green", href: ROUTES.shopByQuery("color=green"), gemColor: "#1FA91F" },
          { label: "Orange", href: ROUTES.shopByQuery("color=orange"), gemColor: "#FF8800" },
          { label: "Red", href: ROUTES.shopByQuery("color=red"), gemColor: "#DA0000" },
          { label: "Purple", href: ROUTES.shopByQuery("color=purple"), gemColor: "#AD72DE" },
          { label: "Brown", href: ROUTES.shopByQuery("color=brown"), gemColor: "#773F20" },
          { label: "Gray", href: ROUTES.shopByQuery("color=gray"), gemColor: "#777777" },
          { label: "Black", href: ROUTES.shopByQuery("color=black"), gemColor: "#111111" },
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
        links: [
          { label: "4 C's", href: ROUTES.diamondsGuide },
          { label: "Shapes", href: `${ROUTES.diamondsGuide}#shapes` },
          { label: "Diamond Types", href: `${ROUTES.diamondsGuide}#types` },
          { label: "Anatomy", href: `${ROUTES.diamondsGuide}#anatomy` },
          { label: "Sparkle", href: `${ROUTES.diamondsGuide}#sparkle` },
        ],
      },
      {
        heading: "Engagement rings",
        links: [
          { label: "Ring Styles", href: `${ROUTES.diamondsGuide}#ring-styles` },
          { label: "Setting Types", href: `${ROUTES.diamondsGuide}#settings` },
          { label: "Metals", href: `${ROUTES.diamondsGuide}#metals` },
        ],
      },
    ],
    feature: {
      eyebrow: "EDUCATION",
      title: "Speak With a Specialist.",
      description:
        "Reserve a complimentary one-on-one virtual or private session with our diamond experts.",
      ctaLabel: "BOOK APPOINTMENT",
      ctaHref: ROUTES.virtualAppointment,
      image: ASSETS.MEGA_MENU.CONTACT,
      imageAlt: "Private jewelry showroom tray displaying sparkling diamond rings and jeweler loupe",
      tone: "dark",
    },
  },
};
