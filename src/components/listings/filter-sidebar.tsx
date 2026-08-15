"use client";

import { Fragment } from "react";
import type { Dispatch, SetStateAction } from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency, formatSqft, formatPropertyType } from "@/lib/format";
import type { Filters } from "@/lib/filter-types";
import type { PropertyType } from "@/lib/types";

const propertyTypes: PropertyType[] = ["house", "condo", "apartment", "land", "commercial"];
const bedOptions = [0, 1, 2, 3, 4, 5];
const bathOptions = [0, 1, 2, 3, 4];

interface FilterSidebarProps {
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  priceBounds: { min: number; max: number };
  sqftBounds: { min: number; max: number };
  amenityOptions: string[];
  onReset: () => void;
}

export function FilterSidebar({
  filters,
  setFilters,
  priceBounds,
  sqftBounds,
  amenityOptions,
  onReset,
}: FilterSidebarProps) {
  const toggleType = (type: PropertyType) => {
    setFilters((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
  };

  const toggleAmenity = (amenity: string) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold text-navy">Filters</h2>
        <Button variant="ghost" size="sm" onClick={onReset} className="text-xs text-muted-foreground">
          Clear all
        </Button>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-navy">Price Range</p>
        <Slider
          min={priceBounds.min}
          max={priceBounds.max}
          step={10000}
          value={filters.priceRange}
          onValueChange={(value: number[]) =>
            setFilters((prev) => ({ ...prev, priceRange: value as [number, number] }))
          }
        />
        <div className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatCurrency(filters.priceRange[0])}</span>
          <span>{formatCurrency(filters.priceRange[1])}</span>
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-navy">Property Type</p>
        <div className="flex flex-col gap-2.5">
          {propertyTypes.map((type) => (
            <label key={type} className="flex items-center gap-2.5 text-sm text-foreground">
              <Checkbox
                checked={filters.types.includes(type)}
                onCheckedChange={() => toggleType(type)}
              />
              {formatPropertyType(type)}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="mb-2 text-sm font-semibold text-navy">Bedrooms</Label>
          <Select
            value={String(filters.beds)}
            onValueChange={(v: string) => setFilters((prev) => ({ ...prev, beds: Number(v) }))}
          >
            <SelectTrigger className="mt-2 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {bedOptions.map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n === 0 ? "Any" : `${n}+`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="mb-2 text-sm font-semibold text-navy">Bathrooms</Label>
          <Select
            value={String(filters.baths)}
            onValueChange={(v: string) => setFilters((prev) => ({ ...prev, baths: Number(v) }))}
          >
            <SelectTrigger className="mt-2 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {bathOptions.map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n === 0 ? "Any" : `${n}+`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-navy">Square Footage</p>
        <Slider
          min={sqftBounds.min}
          max={sqftBounds.max}
          step={100}
          value={filters.sqftRange}
          onValueChange={(value: number[]) =>
            setFilters((prev) => ({ ...prev, sqftRange: value as [number, number] }))
          }
        />
        <div className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatSqft(filters.sqftRange[0])}</span>
          <span>{formatSqft(filters.sqftRange[1])}</span>
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-navy">Amenities</p>
        <div className="flex max-h-64 flex-col gap-2.5 overflow-y-auto pr-1">
          {amenityOptions.map((amenity) => (
            <Fragment key={amenity}>
              <label className="flex items-center gap-2.5 text-sm text-foreground">
                <Checkbox
                  checked={filters.amenities.includes(amenity)}
                  onCheckedChange={() => toggleAmenity(amenity)}
                />
                {amenity}
              </label>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
