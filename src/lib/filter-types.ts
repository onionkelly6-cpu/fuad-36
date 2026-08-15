import type { PropertyType } from "@/lib/types";

export interface Filters {
  q: string;
  types: PropertyType[];
  priceRange: [number, number];
  beds: number;
  baths: number;
  sqftRange: [number, number];
  amenities: string[];
}

export type SortOption = "newest" | "price-asc" | "price-desc" | "sqft-desc";

export type ViewMode = "grid" | "list";
