import type { DiamondShapeId } from "@/content/landing.types";

export type DiamondMode = "colorless" | "colored";

export type ColorlessGrade = "J" | "I" | "H" | "G" | "F" | "E" | "D";

export type FancyColorKey =
  | "black"
  | "gray"
  | "brown"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "pink";

export type ColorIntensity = "LIGHT" | "FANCY" | "INTENSE" | "VIVID";

export type ClarityGrade = "SI1" | "VS2" | "VS1" | "VVS2" | "VVS1" | "IF" | "FL";

export type CutGrade = "GOOD" | "VERY GOOD" | "EXCELLENT";

export type DiamondCert = "IGI" | "GIA";

export type DiamondSortKey =
  | "price-asc"
  | "price-desc"
  | "carat-asc"
  | "carat-desc";

export interface DiamondItem {
  id: string;
  mode: DiamondMode;
  shape: DiamondShapeId;
  title: string;
  carat: number;
  color: ColorlessGrade | string;
  fancyColor?: FancyColorKey;
  intensity?: ColorIntensity;
  clarity: ClarityGrade;
  cut: CutGrade;
  symmetry: CutGrade;
  polish: CutGrade;
  ratio: number;
  cert: DiamondCert;
  originalPrice: number;
  salePrice: number;
  discountPercent: number;
  image: string;
  has360: boolean;
  measurements?: string;
  tablePercent?: number;
  depthPercent?: number;
  fluorescence?: string;
}

export interface DiamondFilterState {
  mode: DiamondMode;
  shapes: DiamondShapeId[];
  colorlessGrades: ColorlessGrade[];
  fancyColors: FancyColorKey[];
  intensities: ColorIntensity[];
  clarities: ClarityGrade[];
  caratMin: number;
  caratMax: number;
  cuts: CutGrade[];
  budgetMin: number;
  budgetMax: number;
  symmetries: CutGrade[];
  polishes: CutGrade[];
  ratioMin: number;
  ratioMax: number;
  certs: DiamondCert[];
  sort: DiamondSortKey;
}
