export type FilterKey = "shape" | "carat" | "metal" | "style" | "wedding";
export type Selection = Partial<Record<FilterKey, string[]>>;
export type SortKey = "featured" | "low" | "high" | "newest";

export interface CollectionProduct {
  id: string;
  name: string;
  date?: string;
  newestRank?: number;
  price: number;
  original?: number;
  image: string;
  sideImage?: string;
  gallery?: boolean;
  galleryImages?: string[];
  video?: string;
  eternity?: { label: string; metal: string; price: number; sku: string }[];
  subtitle?: string;
  description?: string;
  finishes: { label: string; image: string; sequence: string | null }[];
  attributes: Selection;
}

export interface CollectionFilter {
  key: FilterKey;
  label: string;
  options: string[];
  icons: Record<string, string>;
  matches?: Record<string, string>;
}

export interface JewelryCollection {
  title: string;
  breadcrumb: string;
  description: string;
  layout: "standard" | "compact" | "tabbed";
  banner?: { subtitle?: string; prefix: string; href: string; label: string };
  items: CollectionProduct[];
  showCount: boolean;
  pageSize?: number;
  comingSoonStyles?: string[];
  shapeQuery: string;
  shapeLabel: string;
  shapes: string[];
  shapeIcons: Record<string, string>;
  tabs?: { label: string; value: string; choices: string[]; pendingStyles?: string[] }[];
  filters: CollectionFilter[];
  sorting: { key: SortKey; label: string }[];
  empty: { title: string; href: string; action: string; noMatches: string };
}
