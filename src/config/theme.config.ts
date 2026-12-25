export const COLORS = {
  // Core Neutrals, Text & Surfaces
  white: "#FFFFFF",
  black: "#000000",
  inkDeep: "#111111",
  ink: "#121212",
  slateMuted: "#4A5168",
  borderLight: "#F0F0F0",
  surfaceNeutral: "#F3F3F3",
  surfaceFrosted: "#FDFCF98F",

  // Warm Ivories & Creams
  cream: "#FBF8F1",
  cream90: "#FBF8F1E6",
  cream20: "#FBF8F133",
  ivoryWarm: "#FBF3E6",
  ivorySoft: "#F7F1E6",
  ivorySurface: "#F6F3EC",
  ivoryGradientStart: "#FDF9F1",
  ivoryGradientMid: "#F8F2E7",
  ivoryGlass: "#FDF9F1EB",
  ivoryBorder: "#EFE6D2",

  // Primary Deep Navy & Royal Blue Gradients
  dark: "#0B193E",
  navyDeep: "#0A173E",
  navy60: "#0A173E99",
  navy22: "#0B193E38",
  navyRoyal: "#142D70",
  navyGradientA: "#102761",
  navyGradientB: "#112761",

  // Antique, Foil & Champagne Golds
  gold: "#8A6A35",
  goldBronze: "#C89B5A",
  goldWarm: "#D9B172",
  goldDeep: "#C9A24B",
  goldFoil: "#D9B56B",
  goldFoil70: "#D9B56BB3",
  goldFoilSolid: "#D9B66DFC",
  goldLight: "#E8CF94",
  goldPale: "#F3DDB0",
  goldBright: "#F0D28F",
  champagne: "#E5D3AD",
  champagne60: "#E5D3AD99",
  champagne30: "#E5D3AD4D",
  champagne12: "#E5D3AD1F",
  champagne8: "#E5D3AD14",

  // Burgundy & Deep Festive Wine
  burgundy: "#6E1420",
  burgundyDark: "#4E0B14",
  burgundyLight: "#8C1C24",
  wine: "#3A0810",
  wineDeep: "#2A060C",

  // Subtle White Sheen Gradients
  white12: "#FFFFFF1F",
  white35: "#FFFFFF59",

  // WhatsApp Contact Badge
  whatsapp: "#25D366",
  whatsappDark: "#20BA5A",
  whatsappLight: "#2CD96D",
} as const;

export const METAL_SWATCHES = {
  yellowGold: {
    color: "#DFBA5D",
    gradient:
      "linear-gradient(135deg, #F6E2A1 0%, #E3C165 32%, #C99A3B 68%, #F0D68B 100%)",
  },
  whiteGold: {
    color: "#E7E8EA",
    gradient:
      "linear-gradient(135deg, #FFFFFF 0%, #F1F2F4 36%, #D7D9DC 70%, #F7F7F8 100%)",
  },
  roseGold: {
    color: "#D39691",
    gradient:
      "linear-gradient(135deg, #F1C9C5 0%, #DDA39E 34%, #BC7873 68%, #E7B6B2 100%)",
  },
  platinum: {
    color: "#C9CDD2",
    gradient:
      "linear-gradient(135deg, #F5F6F7 0%, #E1E4E7 34%, #B5BBC1 70%, #E8EAED 100%)",
  },
} as const;
