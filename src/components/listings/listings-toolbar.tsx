"use client";

import { motion } from "framer-motion";
import { LayoutGrid, List as ListIcon, Map as MapIcon, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { SortOption, ViewMode } from "@/lib/filter-types";
import { cn } from "@/lib/utils";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "sqft-desc", label: "Largest Sqft" },
];

export function ListingsToolbar({
  resultCount,
  sort,
  setSort,
  view,
  setView,
  showMap,
  setShowMap,
  onOpenMobileFilters,
}: {
  resultCount: number;
  sort: SortOption;
  setSort: (value: SortOption) => void;
  view: ViewMode;
  setView: (value: ViewMode) => void;
  showMap: boolean;
  setShowMap: (value: boolean) => void;
  onOpenMobileFilters: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenMobileFilters}
          className="gap-2 lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-navy">{resultCount}</span>{" "}
          {resultCount === 1 ? "property" : "properties"} found
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Select value={sort} onValueChange={(v: string) => setSort(v as SortOption)}>
          <SelectTrigger className="w-44" aria-label="Sort by">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center rounded-lg border border-border p-0.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "relative flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              view === "grid" ? "text-cream" : "text-muted-foreground hover:text-navy"
            )}
          >
            {view === "grid" && (
              <motion.span
                layoutId="view-toggle-pill"
                className="absolute inset-0 rounded-md bg-navy"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            <LayoutGrid className="relative z-10 h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(
              "relative flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              view === "list" ? "text-cream" : "text-muted-foreground hover:text-navy"
            )}
          >
            {view === "list" && (
              <motion.span
                layoutId="view-toggle-pill"
                className="absolute inset-0 rounded-md bg-navy"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            <ListIcon className="relative z-10 h-4 w-4" />
          </motion.button>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowMap(!showMap)}
          aria-pressed={showMap}
          className={cn(
            "flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors",
            showMap
              ? "border-navy bg-navy text-cream"
              : "border-border text-foreground hover:border-navy"
          )}
        >
          <MapIcon className="h-4 w-4" />
          Map
        </motion.button>
      </div>
    </div>
  );
}
