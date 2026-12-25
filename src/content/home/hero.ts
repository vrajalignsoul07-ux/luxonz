import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import type { HeroContent } from "@/content/landing.types";

export const heroContent: HeroContent = {
  image: ASSETS.HERO.IMAGE,
  imageAlt: "Luxonz festive diamond jewelry hero campaign",
  video: ASSETS.HERO.VIDEO,
  videoAlt:
    "Woman wearing pear diamond drop earrings, a diamond tennis necklace, and an oval solitaire diamond ring",
  eyebrow: "Christmas 2026",
  title: "The Christmas Sale",
  description:
    "Lab-grown diamond engagement rings and fine jewelry, made to be unwrapped.",
  primaryCta: {
    label: "Shop Christmas sale",
    href: ROUTES.shopRings,
  },
  secondaryCta: {
    label: "BOOK APPOINTMENT",
    href: ROUTES.virtualAppointment,
  },
};
