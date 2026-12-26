import { ASSETS } from "@/constants/assets";

interface ClientReview {
  id: string;
  author: string;
  date: string;
  avatarInitial?: string;
  avatarBg?: string;
  image: string;
  imageAlt: string;
  quote: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "jordan",
    author: "Jordan",
    date: "Dec 19, 2026",
    avatarInitial: "j",
    avatarBg: "bg-[#6D28D9]",
    image: "/images/journal/engagement-guide.webp",
    imageAlt: "Oval solitaire engagement ring worn on hand",
    quote:
      "This turned out absolutely beautiful and exactly as described. Customer service was wonderful from start to finish.",
  },
  {
    id: "eric",
    author: "Eric",
    date: "Dec 17, 2026",
    image: ASSETS.RINGS.ENGAGEMENT,
    imageAlt: "Engagement ring in gift box",
    quote:
      "Arrived on time (important when planning a proposal!). Ring looks great. She loved it immediately.",
  },
  {
    id: "ashleigh",
    author: "Ashleigh",
    date: "Dec 12, 2026",
    avatarInitial: "A",
    avatarBg: "bg-[#0F766E]",
    image: "/images/products/fine-jewelry/bellave/bestseller-front.webp",
    imageAlt: "Oval diamond ring inside velvet box",
    quote:
      "Absolutely obsessed with the ring! It's perfect and everything that I was looking for in a forever piece.",
  },
  {
    id: "stephanie",
    author: "stephanie",
    date: "Dec 8, 2026",
    image: "/images/products/fine-jewelry/orissia/bestseller-front.webp",
    imageAlt: "Yellow gold diamond ring close-up",
    quote:
      "Beautifully made, craftsmanship and quality are beyond and the custom process felt effortless.",
  },
  {
    id: "gemma",
    author: "Gemma",
    date: "Dec 5, 2026",
    image: "/images/products/fine-jewelry/eveloria/bestseller-front.webp",
    imageAlt: "Round solitaire diamond ring",
    quote: "Amazing thank you ! Would recommend",
  },
  {
    id: "marianny",
    author: "Marianny",
    date: "Dec 1, 2026",
    image: ASSETS.RINGS.WEDDING_02,
    imageAlt: "Alternating diamond eternity wedding band",
    quote:
      "It's absolutely beautiful! I'm beyond happy with my purchase. It arrived earlier than expected.",
  },
  {
    id: "sean",
    author: "Sean",
    date: "Nov 26, 2026",
    image: "/images/journal/lab-vs-natural.webp",
    imageAlt: "Yellow gold oval lab-grown diamond solitaire",
    quote:
      "Ring was super gorgeous was well worth ordering it and I know my girlfriend is gonna be obsessed.",
  },
  {
    id: "jenny",
    author: "Jenny",
    date: "Nov 18, 2026",
    image: "/images/products/fine-jewelry/galissea/bestseller-front.webp",
    imageAlt: "Oval diamond engagement ring on marble",
    quote:
      "I am absolutely in love with this ring. It was a thorough process of research and I'm so glad I chose this.",
  },
];
