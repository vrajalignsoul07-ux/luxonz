import { WORLD_CURRENCIES } from "@/config/currencies.config";
import type { ContactChannelItem, SelectOption } from "@/types/landing.types";

export const siteMetadata = {
  title: "Lab Grown Diamond Jewellery & Engagement Rings | Luxonz",
  description:
    "Discover ethically crafted lab-grown diamond engagement rings, fine jewellery, and bespoke gifting from Luxonz.",
} as const;

export const navigationLabels = {
  fineJewelry: "FINE JEWELRY",
  engagementRings: "ENGAGEMENT RINGS",
  weddingRings: "WEDDING RINGS",
  diamonds: "DIAMONDS",
  education: "EDUCATION",
  customEngagementRings: "CUSTOM ENGAGEMENT RINGS",
} as const;

export const headerContent = {
  brand: "LUXONZ",
  navigation: "Primary Navigation",
  defaultCurrency: "INR",
  defaultLanguage: "English",
  virtualAppointment: "Virtual Appointment",
  contactUs: "CONTACT US",
  contactTitle: "Contact Us",
  search: "Search",
  searchPlaceholder: "Search rings, shapes, styles",
  close: "Close",
  wishlist: "Wishlist",
  cart: "Cart",
  profile: "Profile",
  openMenu: "Open mobile menu",
  closeMenu: "Close mobile menu",
} as const;

export const announcementBarContent = [
  { text: "Free 1 TCW diamond studs on purchases over CAD $3,000", icon: "gift" },
  { text: "Complimentary gift valued at $800", icon: "gift" },
  { text: "Christmas sale is live: 55% off sitewide", icon: "star" },
  { text: "30 days free returns", icon: "none" },
  { text: "Free shipping", icon: "none" },
  { text: "Lifetime warranty*", icon: "none" },
  { text: "Designed for your heart", icon: "tree" },
] as const;

export const contactPopoverContent = {
  title: "Contact Us",
  footerPrefix: "See all ways to reach us on our ",
  footerLinkLabel: "Contact Us",
  channels: [
    {
      id: "call",
      title: "Give us a Call",
      subtitle: "Talk with our experts",
      actionLabel: "Call +971 50 956 9431",
      href: "tel:+971509569431",
    },
    {
      id: "email",
      title: "Have a specific question?",
      subtitle: "Feel free to Email us at any time",
      actionLabel: "contact@lumivaradiamonds.com",
      href: "mailto:contact@lumivaradiamonds.com",
    },
    {
      id: "whatsapp",
      title: "Message us on WhatsApp",
      subtitle: "Chat with our experts",
      actionLabel: "WhatsApp",
      href: "https://wa.me/971509569431",
      external: true,
    },
  ] satisfies ContactChannelItem[],
} as const;

export const mobileDrawerContent = {
  consultationModes: ["Virtual", "In-Person"],
  consultationTitle: "Meet With Our Consultant",
  consultationDescription:
    "Book a personalized consultation with one of our jewelry experts, in person or in a one-on-one video call.",
  consultationCta: "BOOK APPOINTMENT",
  supportHeading: "Have a Question?",
} as const;

export const regionModalContent = {
  eyebrow: "LUXONZ ATELIER",
  title: "Select your country & language",
  subtitle: "Choose your preferred shipping destination and language for a tailored experience.",
  countryLabel: "Country",
  languageLabel: "Language",
  continueLabel: "CONTINUE",
  countries: WORLD_CURRENCIES.map((item) => ({
    value: item.value,
    label: item.label,
  })) satisfies SelectOption[],
  currencyByCountry: Object.fromEntries(
    WORLD_CURRENCIES.map((item) => [item.value, item.currency])
  ) as Record<string, string>,
  languages: [
    { value: "en", label: "English" },
    { value: "fr", label: "Français" },
    { value: "es", label: "Español" },
    { value: "de", label: "Deutsch" },
    { value: "ar", label: "العربية" },
  ] satisfies SelectOption[],
  languageLabelByValue: {
    en: "English",
    fr: "Français",
    es: "Español",
    de: "Deutsch",
    ar: "العربية",
  } as Record<string, string>,
} as const;
