"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

// Stand-in for a real map integration (Mapbox / Google Maps). Pins are
// placed by normalizing each property's lat/lng into the panel's bounds so
// the layout is easy to swap for a real map SDK later — same data shape in.
export function MapPlaceholder({ properties, className }: { properties: Property[]; className?: string }) {
  const lats = properties.map((p) => p.coordinates.lat);
  const lngs = properties.map((p) => p.coordinates.lng);
  const latMin = Math.min(...lats);
  const latMax = Math.max(...lats);
  const lngMin = Math.min(...lngs);
  const lngMax = Math.max(...lngs);
  const pad = 0.12;

  const position = (property: Property) => {
    const x = lngMax === lngMin ? 0.5 : (property.coordinates.lng - lngMin) / (lngMax - lngMin);
    const y = latMax === latMin ? 0.5 : (property.coordinates.lat - latMin) / (latMax - latMin);
    return {
      left: `${(pad + x * (1 - 2 * pad)) * 100}%`,
      top: `${((1 - pad) - y * (1 - 2 * pad)) * 100}%`,
    };
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden border-2 border-foreground bg-beige shadow-brutal-sm",
        className
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,17,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="absolute left-4 top-4 z-10 border-2 border-foreground bg-navy px-3 py-1.5 text-xs font-medium text-cream">
        Map view · connect Mapbox or Google Maps here
      </div>

      <div className="relative h-full w-full">
        {properties.map((property) => (
          <Link
            key={property.id}
            href={`/listings/${property.slug}`}
            style={position(property)}
            className="group absolute -translate-x-1/2 -translate-y-full"
          >
            <span className="flex flex-col items-center">
              <span className="mb-1 hidden whitespace-nowrap rounded-md bg-navy px-2 py-1 text-[11px] font-medium text-cream shadow-lg group-hover:block">
                {formatPrice(property)}
              </span>
              <MapPin
                className="h-7 w-7 text-gold drop-shadow-md transition-transform group-hover:scale-125 group-hover:text-gold-dark"
                fill="currentColor"
                strokeWidth={1.5}
                stroke="var(--navy)"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
