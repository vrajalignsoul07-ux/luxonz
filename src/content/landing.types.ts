export type DiamondShapeId =
  | "asscher"
  | "cushion"
  | "emerald"
  | "heart"
  | "marquise"
  | "oval"
  | "pear"
  | "princess"
  | "radiant"
  | "round"
  | "dutch-marquise"
  | "portuguese"
  | "old-mine";

export type MegaMenuKey =
  | "fine-jewelry"
  | "engagement-rings"
  | "wedding-rings"
  | "diamonds"
  | "education";

export type MegaMenuLayout = "symmetric" | "split-editorial" | "catalog";

export interface NavLinkItem {
  label: string;
  href: string;
  swatchColor?: string;
  swatchGradient?: string;
  diamondShape?: DiamondShapeId;
  gemColor?: string;
  subtitle?: string;
}

export interface MegaMenuColumn {
  heading: string;
  headingHref?: string;
  links: NavLinkItem[];
  twoColumns?: boolean;
  threeColumns?: boolean;
}

export interface MegaMenuFeature {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  tone?: "dark" | "cream";
}

export interface MegaMenuSection {
  key: MegaMenuKey;
  label: string;
  layout: MegaMenuLayout;
  columns: MegaMenuColumn[];
  feature: MegaMenuFeature;
}

export interface PrimaryNavItem {
  id: MegaMenuKey | "blogs";
  label: string;
  href?: string;
  hasDropdown: boolean;
}

export interface ContactChannelItem {
  id: "call" | "email" | "whatsapp";
  title: string;
  subtitle: string;
  actionLabel: string;
  href: string;
  external?: boolean;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface HeroContent {
  image?: string;
  imageAlt?: string;
  video: string;
  videoAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface RingCategoryItem {
  number: string;
  label: string;
  badge: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface RingTrustStat {
  value: string;
  label: string;
}

export interface RingCollectionContent {
  eyebrowItems: string[];
  headingTop: string;
  headingAccent: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  trustStats: RingTrustStat[];
  categories: RingCategoryItem[];
}

export interface ResponsibilityBannerContent {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  monogram: string;
}

export interface CollectionSlideItem {
  id: string;
  title: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface CollectionsCarouselContent {
  title: string;
  items: CollectionSlideItem[];
}

export interface StyleSlideItem {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface DiscoverStylesContent {
  title: string;
  items: StyleSlideItem[];
}

export interface DiamondCutItem {
  id: DiamondShapeId;
  name: string;
  description: string;
  facets: string;
  character: string;
  href: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  subtitle: string;
}

export interface DiamondShapesSectionContent {
  eyebrow: string;
  title: string;
  ctaPrefix: string;
  shapes: DiamondCutItem[];
  certifications: CertificationItem[];
}
