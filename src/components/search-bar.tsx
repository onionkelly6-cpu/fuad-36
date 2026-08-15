"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const priceRanges = [
  { value: "any", label: "Any Price" },
  { value: "0-500000", label: "Under $500k" },
  { value: "500000-1000000", label: "$500k to $1M" },
  { value: "1000000-2000000", label: "$1M to $2M" },
  { value: "2000000-", label: "$2M+" },
];

const propertyTypes = [
  { value: "any", label: "Any Type" },
  { value: "house", label: "House" },
  { value: "condo", label: "Condo" },
  { value: "apartment", label: "Apartment" },
  { value: "land", label: "Land" },
  { value: "commercial", label: "Commercial" },
];

const bedOptions = [
  { value: "any", label: "Any Beds" },
  { value: "1", label: "1+ Beds" },
  { value: "2", label: "2+ Beds" },
  { value: "3", label: "3+ Beds" },
  { value: "4", label: "4+ Beds" },
  { value: "5", label: "5+ Beds" },
];

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("any");
  const [type, setType] = useState("any");
  const [beds, setBeds] = useState("any");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set("q", location.trim());
    if (price !== "any") {
      const [min, max] = price.split("-");
      if (min) params.set("minPrice", min);
      if (max) params.set("maxPrice", max);
    }
    if (type !== "any") params.set("type", type);
    if (beds !== "any") params.set("beds", beds);
    router.push(`/listings${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "flex w-full flex-col gap-3 border-2 border-foreground bg-white p-3 shadow-brutal-lg lg:flex-row lg:items-center lg:gap-2 lg:p-2",
        className
      )}
    >
      <div className="flex flex-1 items-center gap-2 px-3 py-2">
        <MapPin className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City, neighborhood, or address"
          aria-label="Location"
          className="w-full min-w-0 bg-transparent text-sm text-navy outline-none placeholder:text-navy/40"
        />
      </div>

      <div className="hidden h-8 w-px bg-border lg:block" />

      <Select value={price} onValueChange={setPrice}>
        <SelectTrigger className="w-full border-none bg-transparent text-navy shadow-none lg:w-40" aria-label="Price range">
          <SelectValue placeholder="Price" />
        </SelectTrigger>
        <SelectContent>
          {priceRanges.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="hidden h-8 w-px bg-border lg:block" />

      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="w-full border-none bg-transparent text-navy shadow-none lg:w-36" aria-label="Property type">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          {propertyTypes.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="hidden h-8 w-px bg-border lg:block" />

      <Select value={beds} onValueChange={setBeds}>
        <SelectTrigger className="w-full border-none bg-transparent text-navy shadow-none lg:w-32" aria-label="Bedrooms">
          <SelectValue placeholder="Beds" />
        </SelectTrigger>
        <SelectContent>
          {bedOptions.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        type="submit"
        className="h-11 shrink-0 gap-2 bg-navy px-6 text-cream hover:bg-navy-light lg:h-11"
      >
        <Search className="h-4 w-4" strokeWidth={2} />
        Search
      </Button>
    </form>
  );
}
