import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import type {
  ResponsibilityBannerContent,
  RingCollectionContent,
} from "@/content/landing.types";

export const ringCollectionContent: RingCollectionContent = {
  eyebrowItems: ["LAB-GROWN DIAMONDS", "IGI CERTIFIED", "FREE SHIPPING"],
  headingTop: "LOVE, MADE",
  headingAccent: "LAST",
  description:
    "Engagement rings and wedding bands set with certified lab-grown diamonds, handcrafted in yellow, white and rose gold.",
  primaryCta: {
    label: "Shop Engagement Rings",
    href: ROUTES.category("engagement-rings"),
  },
  secondaryCta: {
    label: "Shop Wedding Bands",
    href: ROUTES.category("wedding-bands"),
  },
  trustStats: [
    { value: "IGI", label: "CERTIFIED DIAMONDS" },
    { value: "30 Days", label: "FREE RETURNS" },
    { value: "Lifetime", label: "WARRANTY*" },
  ],
  categories: [
    {
      number: "01",
      label: "ENGAGEMENT RINGS",
      badge: "GIFT IDEA",
      href: ROUTES.category("engagement-rings"),
      image: ASSETS.RINGS.ENGAGEMENT,
      imageAlt: "18k yellow gold solitaire engagement ring paired with a diamond band",
    },
    {
      number: "02",
      label: "WEDDING BANDS",
      badge: "GIFT IDEA",
      href: ROUTES.category("wedding-bands"),
      image: ASSETS.RINGS.WEDDING_02,
      imageAlt: "18k yellow gold diamond wedding band",
    },
  ],
};

export const responsibilityBannerContent: ResponsibilityBannerContent = {
  eyebrow: "OUR PROMISE",
  title: "Refined Beauty, Redefined Responsibility",
  description:
    "Each Luxonz creation is born from a belief that true luxury should leave a positive legacy. Our diamonds embody brilliance, purity and purpose.",
  ctaLabel: "EXPLORE OUR STORY",
  ctaHref: ROUTES.ourStory,
  monogram: "LV",
};
