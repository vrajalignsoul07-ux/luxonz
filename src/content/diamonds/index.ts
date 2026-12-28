
import type { DiamondShapeId } from "@/types/landing.types";
import type {
  ClarityGrade,
  ColorIntensity,
  ColorlessGrade,
  CutGrade,
  DiamondCert,
  DiamondFilterState,
  DiamondItem,
  DiamondSortKey,
  FancyColorKey,
} from "@/types/diamond.types";

export const DIAMOND_SHAPES: { id: DiamondShapeId; label: string; title: string }[] = [
  { id: "round", label: "Round", title: "Round Cut" },
  { id: "emerald", label: "Emerald", title: "Emerald Cut" },
  { id: "heart", label: "Heart", title: "Heart Cut" },
  { id: "marquise", label: "Marquise", title: "Marquise Cut" },
  { id: "oval", label: "Oval", title: "Oval Cut" },
  { id: "pear", label: "Pear", title: "Pear Cut" },
  { id: "princess", label: "Princess", title: "Princess Cut" },
  { id: "radiant", label: "Radiant", title: "Radiant Cut" },
  { id: "cushion", label: "E. Cushion", title: "Elongated Cushion" },
  { id: "asscher", label: "Asscher", title: "Asscher Cut" },
  { id: "dutch-marquise", label: "Dutch Marquise", title: "Dutch Marquise" },
  { id: "portuguese", label: "Portuguese", title: "Portuguese Cut" },
  { id: "old-mine", label: "Old Mine", title: "Old Mine Cut" },
];

export const COLORLESS_GRADES: ColorlessGrade[] = ["J", "I", "H", "G", "F", "E", "D"];

export const COLORLESS_TINT_SWATCHES: Record<ColorlessGrade, string> = {
  J: "#EFE8CE",
  I: "#F2ECD7",
  H: "#F5F1E2",
  G: "#F8F6EE",
  F: "#FBFAF6",
  E: "#FDFDFC",
  D: "#FFFFFF",
};

export const FANCY_COLORS: { id: FancyColorKey; label: string; hex: string }[] = [
  { id: "black", label: "Black", hex: "#141414" },
  { id: "gray", label: "Gray", hex: "#777777" },
  { id: "brown", label: "Brown", hex: "#773F20" },
  { id: "red", label: "Red", hex: "#C8001A" },
  { id: "orange", label: "Orange", hex: "#F5820D" },
  { id: "yellow", label: "Yellow", hex: "#F5D000" },
  { id: "green", label: "Green", hex: "#1B9E24" },
  { id: "blue", label: "Blue", hex: "#3B66E0" },
  { id: "purple", label: "Purple", hex: "#9E63D4" },
  { id: "pink", label: "Pink", hex: "#EC68A6" },
];

export const COLOR_INTENSITIES: { id: ColorIntensity; label: string; swatch: string }[] = [
  { id: "LIGHT", label: "LIGHT", swatch: "#FADCE8" },
  { id: "FANCY", label: "FANCY", swatch: "#F6A7C7" },
  { id: "INTENSE", label: "INTENSE", swatch: "#EC699F" },
  { id: "VIVID", label: "VIVID", swatch: "#E12E79" },
];

export const CLARITY_GRADES: ClarityGrade[] = ["SI1", "VS2", "VS1", "VVS2", "VVS1", "IF", "FL"];

export const CUT_GRADES: CutGrade[] = ["GOOD", "VERY GOOD", "EXCELLENT"];

export const CERT_OPTIONS: DiamondCert[] = ["IGI", "GIA"];

export const SORT_OPTIONS: { key: DiamondSortKey; label: string }[] = [
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "carat-asc", label: "Carat: Low to High" },
  { key: "carat-desc", label: "Carat: High to Low" },
];

export const DEFAULT_COLORLESS_FILTERS: DiamondFilterState = {
  mode: "colorless",
  shapes: [],
  colorlessGrades: ["F", "E", "D"],
  fancyColors: [],
  intensities: ["LIGHT", "FANCY", "INTENSE", "VIVID"],
  clarities: ["VS1", "VVS2", "VVS1", "IF", "FL"],
  caratMin: 2,
  caratMax: 20,
  cuts: [],
  budgetMin: 0,
  budgetMax: 1000000,
  symmetries: [],
  polishes: [],
  ratioMin: 1,
  ratioMax: 2.75,
  certs: [],
  sort: "price-asc",
};

export const DEFAULT_COLORED_FILTERS: DiamondFilterState = {
  ...DEFAULT_COLORLESS_FILTERS,
  mode: "colored",
  clarities: ["SI1", "VS2", "VS1", "VVS2", "VVS1", "IF", "FL"],
  caratMin: 2,
  caratMax: 20,
};

export const INITIAL_PAGE_SIZE = 24;

// Curated real catalog sample matching Luxumoon's live Lab Diamonds inventory
const COLORLESS_SAMPLES: DiamondItem[] = [
  {
    id: "ld-930141322",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.0,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 161556,
    salePrice: 72700,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141322/838614887_RI_1890baea-54f8-4c0a-9c37-a46e70e52cb8.jpg",
    has360: true,
    measurements: "6.98 × 6.95 × 4.92 mm",
    tablePercent: 71,
    depthPercent: 70.8,
    fluorescence: "None",
  },
  {
    id: "ld-930141982",
    mode: "colorless",
    shape: "emerald",
    title: "Emerald Cut",
    carat: 2.05,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.48,
    cert: "IGI",
    originalPrice: 161556,
    salePrice: 72700,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141982/838614933_RI_c6dad819-5a72-4b54-84c5-162d1a3cb213.jpg",
    has360: true,
    measurements: "8.92 × 6.03 × 4.02 mm",
    tablePercent: 64,
    depthPercent: 66.7,
    fluorescence: "None",
  },
  {
    id: "ld-930141155",
    mode: "colorless",
    shape: "emerald",
    title: "Emerald Cut",
    carat: 2.08,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.47,
    cert: "IGI",
    originalPrice: 162445,
    salePrice: 73100,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141155/838614936_RI_16e7abfb-dba2-474a-b5d9-7f0aa0014b3e.jpg",
    has360: true,
    measurements: "8.88 × 6.04 × 4.01 mm",
    tablePercent: 65,
    depthPercent: 66.4,
    fluorescence: "None",
  },
  {
    id: "ld-930141235",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.01,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "VERY GOOD",
    polish: "EXCELLENT",
    ratio: 1.01,
    cert: "IGI",
    originalPrice: 162445,
    salePrice: 73100,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141235/838614926_RI_acb921dd-336d-4b85-a227-c59915264196.jpg",
    has360: true,
    measurements: "7.01 × 6.94 × 4.95 mm",
    tablePercent: 72,
    depthPercent: 71.3,
    fluorescence: "None",
  },
  {
    id: "ld-930141303",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.01,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 162445,
    salePrice: 73100,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141303/838614912_RI_f34cac44-a4e9-447f-b074-7f24a7d39b99.jpg",
    has360: true,
    measurements: "6.99 × 6.98 × 4.94 mm",
    tablePercent: 70,
    depthPercent: 70.8,
    fluorescence: "None",
  },
  {
    id: "ld-930141327",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.01,
    color: "E",
    clarity: "VS1",
    cut: "VERY GOOD",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 162445,
    salePrice: 73100,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141327/838614797_RI_56118abe-fdf5-4ded-9c5b-57947a587f73.jpg",
    has360: true,
    measurements: "6.97 × 6.96 × 4.91 mm",
    tablePercent: 71,
    depthPercent: 70.5,
    fluorescence: "None",
  },
  {
    id: "ld-930141317",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.02,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.01,
    cert: "IGI",
    originalPrice: 163112,
    salePrice: 73400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141317/838614884_RI_7d6ab95b-4cfa-421e-a70d-672b4c7f1fdf.jpg",
    has360: true,
    measurements: "7.02 × 6.95 × 4.93 mm",
    tablePercent: 70,
    depthPercent: 70.9,
    fluorescence: "None",
  },
  {
    id: "ld-930141330",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.02,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.01,
    cert: "GIA",
    originalPrice: 163112,
    salePrice: 73400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141330/838614791_RI_b058bbb3-2874-4d06-af21-7d3dc6fa77ce.jpg",
    has360: true,
    measurements: "7.00 × 6.93 × 4.96 mm",
    tablePercent: 71,
    depthPercent: 71.6,
    fluorescence: "None",
  },
  {
    id: "ld-930141147",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.05,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 165334,
    salePrice: 74400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141147/838614888_RI_8ee792b3-11ae-422d-9722-153d32cab2ce.jpg",
    has360: true,
    measurements: "7.05 × 7.04 × 4.99 mm",
    tablePercent: 70,
    depthPercent: 70.9,
    fluorescence: "None",
  },
  {
    id: "ld-930141153",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.05,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "VERY GOOD",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 165334,
    salePrice: 74400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141153/838614897_RI_d5031cec-e3d1-4732-8526-e9d3c2147b77.jpg",
    has360: true,
    measurements: "7.04 × 7.03 × 5.01 mm",
    tablePercent: 71,
    depthPercent: 71.2,
    fluorescence: "None",
  },
  {
    id: "ld-930141296",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.07,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 167556,
    salePrice: 75400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141296/838614941_RI_cabae674-616a-4e5a-abe9-39119002c03c.jpg",
    has360: true,
    measurements: "7.09 × 7.08 × 5.02 mm",
    tablePercent: 70,
    depthPercent: 70.9,
    fluorescence: "None",
  },
  {
    id: "ld-930141304",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.07,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.01,
    cert: "GIA",
    originalPrice: 167556,
    salePrice: 75400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141304/838614808_RI_dc4e35ab-437b-4c8a-8ab7-07bec0423f58.jpg",
    has360: true,
    measurements: "7.10 × 7.03 × 5.04 mm",
    tablePercent: 71,
    depthPercent: 71.7,
    fluorescence: "None",
  },
  {
    id: "ld-912207646",
    mode: "colorless",
    shape: "emerald",
    title: "Emerald Cut",
    carat: 2.04,
    color: "E",
    clarity: "VVS2",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.39,
    cert: "IGI",
    originalPrice: 168889,
    salePrice: 76000,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/912207646/Still_ec80f3ec-1415-4580-bc00-626588c899a3.JPG",
    has360: true,
    measurements: "8.52 × 6.13 × 4.08 mm",
    tablePercent: 64,
    depthPercent: 66.6,
    fluorescence: "None",
  },
  {
    id: "ld-930141323",
    mode: "colorless",
    shape: "princess",
    title: "Princess Cut",
    carat: 2.0,
    color: "E",
    clarity: "VVS2",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 1.0,
    cert: "IGI",
    originalPrice: 168889,
    salePrice: 76000,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930141323/838615018_RI_e0ada533-0176-4dba-9e0c-0a1663f7eb3d.jpg",
    has360: true,
    measurements: "6.96 × 6.95 × 4.91 mm",
    tablePercent: 70,
    depthPercent: 70.6,
    fluorescence: "None",
  },
  {
    id: "ld-930142431",
    mode: "colorless",
    shape: "round",
    title: "Round Cut",
    carat: 2.03,
    color: "E",
    clarity: "VS1",
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: 0.99,
    cert: "IGI",
    originalPrice: 169778,
    salePrice: 76400,
    discountPercent: 55,
    image: "https://d24ppbhzdyfrur.cloudfront.net/uploads/image_url/s3_image/930142431/834618640_RI_7c5ffa4e-024b-4f09-8384-73e6b1837dde.jpg",
    has360: true,
    measurements: "8.11 × 8.15 × 5.02 mm",
    tablePercent: 58,
    depthPercent: 61.7,
    fluorescence: "None",
  },
];

// 1-page sample catalog (ready to be replaced by a dynamic API / backend feed)
const LOCAL_SHAPE_IMAGES: Record<string, string> = {
  emerald: "/images/diamonds/emerald.jpg",
  round: "/images/diamonds/round.jpg",
  cushion: "/images/diamonds/elongated-cushion.jpg",
  radiant: "/images/diamonds/radiant.jpg",
  marquise: "/images/diamonds/marquise.jpg",
};

// Colored (Fancy Color) diamonds — 1-page sample only
const COLORED_SPECS: Array<{
  shape: DiamondShapeId;
  carat: number;
  fancyColor: FancyColorKey;
  intensity: ColorIntensity;
  clarity: ClarityGrade;
  ratio: number;
  salePrice: number;
  cert: DiamondCert;
}> = [
  { shape: "emerald", carat: 2.02, fancyColor: "blue", intensity: "INTENSE", clarity: "VS1", ratio: 1.38, salePrice: 77700, cert: "IGI" },
  { shape: "oval", carat: 2.05, fancyColor: "blue", intensity: "VIVID", clarity: "VS2", ratio: 1.4, salePrice: 78000, cert: "IGI" },
];

const COLORED_SAMPLES: DiamondItem[] = COLORED_SPECS.map((spec, idx) => {
  const shapeInfo = DIAMOND_SHAPES.find((s) => s.id === spec.shape)!;
  const colorInfo = FANCY_COLORS.find((c) => c.id === spec.fancyColor)!;
  const fallback =
    LOCAL_SHAPE_IMAGES[spec.shape] ??
    COLORLESS_SAMPLES[idx % COLORLESS_SAMPLES.length].image;
  return {
    id: `ld-color-${idx + 1}`,
    mode: "colored",
    shape: spec.shape,
    title: shapeInfo.title,
    carat: spec.carat,
    color: colorInfo.label,
    fancyColor: spec.fancyColor,
    intensity: spec.intensity,
    clarity: spec.clarity,
    cut: "EXCELLENT",
    symmetry: "EXCELLENT",
    polish: "EXCELLENT",
    ratio: spec.ratio,
    cert: spec.cert,
    originalPrice: Math.round(spec.salePrice / 0.45),
    salePrice: spec.salePrice,
    discountPercent: 55,
    image: fallback,
    has360: true,
    measurements: `${(6.3 + spec.carat * 1.05).toFixed(2)} × ${(5.7 + spec.carat * 0.68).toFixed(2)} × ${(3.9 + spec.carat * 0.38).toFixed(2)} mm`,
    tablePercent: 62 + (idx % 8),
    depthPercent: Number((62.1 + (idx % 7) * 0.7).toFixed(1)),
    fluorescence: "None",
  };
});

export const DIAMONDS_CATALOG: DiamondItem[] = [
  ...COLORLESS_SAMPLES,
  ...COLORED_SAMPLES,
];

export const formatInrPrice = (amount: number) =>
  `Rs. ${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount)}`;

export function filterDiamonds(
  items: DiamondItem[],
  filters: DiamondFilterState
): DiamondItem[] {
  const filtered = items.filter((item) => {
    if (item.mode !== filters.mode) return false;
    if (filters.shapes.length > 0 && !filters.shapes.includes(item.shape)) return false;

    if (filters.mode === "colorless") {
      if (
        filters.colorlessGrades.length > 0 &&
        !filters.colorlessGrades.includes(item.color as ColorlessGrade)
      ) {
        return false;
      }
    } else {
      if (
        filters.fancyColors.length > 0 &&
        (!item.fancyColor || !filters.fancyColors.includes(item.fancyColor))
      ) {
        return false;
      }
      if (
        filters.intensities.length > 0 &&
        (!item.intensity || !filters.intensities.includes(item.intensity))
      ) {
        return false;
      }
    }

    if (filters.clarities.length > 0 && !filters.clarities.includes(item.clarity)) {
      return false;
    }
    if (item.carat < filters.caratMin || item.carat > filters.caratMax) {
      return false;
    }
    if (filters.cuts.length > 0 && !filters.cuts.includes(item.cut)) {
      return false;
    }
    if (item.salePrice < filters.budgetMin || item.salePrice > filters.budgetMax) {
      return false;
    }
    if (filters.symmetries.length > 0 && !filters.symmetries.includes(item.symmetry)) {
      return false;
    }
    if (filters.polishes.length > 0 && !filters.polishes.includes(item.polish)) {
      return false;
    }
    if (item.ratio < filters.ratioMin || item.ratio > filters.ratioMax) {
      return false;
    }
    if (filters.certs.length > 0 && !filters.certs.includes(item.cert)) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.salePrice - b.salePrice || a.carat - b.carat;
      case "price-desc":
        return b.salePrice - a.salePrice || b.carat - a.carat;
      case "carat-asc":
        return a.carat - b.carat || a.salePrice - b.salePrice;
      case "carat-desc":
        return b.carat - a.carat || b.salePrice - a.salePrice;
    }
  });
}
