"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { properties } from "@/lib/data/properties";
import { getAllAmenities, getPriceBounds, getSqftBounds } from "@/lib/data/properties";
import type { Filters, SortOption, ViewMode } from "@/lib/filter-types";
import { getStateName } from "@/lib/format";
import type { PropertyType } from "@/lib/types";
import { FilterSidebar } from "@/components/listings/filter-sidebar";
import { ListingsToolbar } from "@/components/listings/listings-toolbar";
import { MapPlaceholder } from "@/components/listings/map-placeholder";
import { PropertyCard } from "@/components/property-card";
import { PropertyListItem } from "@/components/property-list-item";
import { Pagination } from "@/components/pagination";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const PAGE_SIZE = 6;
const VALID_TYPES: PropertyType[] = ["house", "condo", "apartment", "land", "commercial"];

function buildInitialFilters(params: URLSearchParams, priceBounds: { min: number; max: number }, sqftBounds: { min: number; max: number }): Filters {
  const type = params.get("type");
  const minPrice = params.get("minPrice");
  const maxPrice = params.get("maxPrice");
  const beds = params.get("beds");

  return {
    q: params.get("q") ?? "",
    types: type && VALID_TYPES.includes(type as PropertyType) ? [type as PropertyType] : [],
    priceRange: [
      minPrice ? Number(minPrice) : priceBounds.min,
      maxPrice ? Number(maxPrice) : priceBounds.max,
    ],
    beds: beds ? Number(beds) : 0,
    baths: 0,
    sqftRange: [sqftBounds.min, sqftBounds.max],
    amenities: [],
  };
}

export function ListingsClient() {
  const searchParams = useSearchParams();
  const priceBounds = useMemo(() => getPriceBounds(), []);
  const sqftBounds = useMemo(() => getSqftBounds(), []);
  const amenityOptions = useMemo(() => getAllAmenities(), []);

  const [filters, setFilters] = useState<Filters>(() =>
    buildInitialFilters(searchParams, priceBounds, sqftBounds)
  );
  const [sort, setSort] = useState<SortOption>("newest");
  const [view, setView] = useState<ViewMode>("grid");
  const [showMap, setShowMap] = useState(false);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const resetFilters = () => {
    setFilters({
      q: "",
      types: [],
      priceRange: [priceBounds.min, priceBounds.max],
      beds: 0,
      baths: 0,
      sqftRange: [sqftBounds.min, sqftBounds.max],
      amenities: [],
    });
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const result = properties.filter((property) => {
      if (
        q &&
        !`${property.title} ${property.address.neighborhood} ${property.address.city} ${property.address.street} ${property.address.state} ${getStateName(property.address.state)} ${property.amenities.join(" ")}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (filters.types.length > 0 && !filters.types.includes(property.type)) return false;
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1])
        return false;
      if (filters.beds > 0 && property.beds < filters.beds) return false;
      if (filters.baths > 0 && property.baths < filters.baths) return false;
      if (property.sqft > 0 && (property.sqft < filters.sqftRange[0] || property.sqft > filters.sqftRange[1]))
        return false;
      if (filters.amenities.length > 0 && !filters.amenities.every((a) => property.amenities.includes(a)))
        return false;
      return true;
    });

    const sorted = [...result].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "sqft-desc":
          return b.sqft - a.sqft;
        case "newest":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return sorted;
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleFiltersChange: typeof setFilters = (value) => {
    setFilters(value);
    setPage(1);
  };

  return (
    <div className="container-site py-12 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
          {filtered.length} Properties
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold text-navy">
          Browse All Listings
        </h1>
        <p className="mt-3 text-muted-foreground">
          Filter by price, type, size, and amenities to find exactly what you&apos;re
          looking for.
        </p>
      </div>

      <div className="mt-6 flex max-w-xl items-center gap-2 border-2 border-foreground bg-card px-4 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
        <input
          type="text"
          value={filters.q}
          onChange={(e) => handleFiltersChange({ ...filters, q: e.target.value })}
          placeholder="Search by neighborhood, city, or address"
          aria-label="Search listings"
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        {filters.q && (
          <button
            type="button"
            onClick={() => handleFiltersChange({ ...filters, q: "" })}
            aria-label="Clear search"
            className="text-muted-foreground hover:text-navy"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <FilterSidebar
              filters={filters}
              setFilters={handleFiltersChange}
              priceBounds={priceBounds}
              sqftBounds={sqftBounds}
              amenityOptions={amenityOptions}
              onReset={resetFilters}
            />
          </div>
        </aside>

        <div>
          <ListingsToolbar
            resultCount={filtered.length}
            sort={sort}
            setSort={setSort}
            view={view}
            setView={setView}
            showMap={showMap}
            setShowMap={setShowMap}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          />

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <p className="font-heading text-xl text-navy">No properties match those filters</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Try widening your price range or clearing a few filters to see more results.
              </p>
              <Button onClick={resetFilters} className="bg-navy text-cream hover:bg-navy-light">
                Clear all filters
              </Button>
            </div>
          ) : showMap ? (
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="flex max-h-[900px] flex-col gap-6 overflow-y-auto pr-1">
                {filtered.map((property) => (
                  <PropertyListItem key={property.id} property={property} />
                ))}
              </div>
              <MapPlaceholder properties={filtered} className="h-[500px] lg:sticky lg:top-24 lg:h-[900px]" />
            </div>
          ) : (
            <>
              <div
                className={
                  view === "grid"
                    ? "mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3"
                    : "mt-8 flex flex-col gap-6"
                }
              >
                {paginated.map((property, i) =>
                  view === "grid" ? (
                    <PropertyCard key={property.id} property={property} priority={i < 3} />
                  ) : (
                    <PropertyListItem key={property.id} property={property} />
                  )
                )}
              </div>
              <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side="left" className="w-[320px] overflow-y-auto bg-background">
          <SheetTitle className="sr-only">Filter properties</SheetTitle>
          <div className="px-4 pb-6 pt-6">
            <FilterSidebar
              filters={filters}
              setFilters={handleFiltersChange}
              priceBounds={priceBounds}
              sqftBounds={sqftBounds}
              amenityOptions={amenityOptions}
              onReset={resetFilters}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
