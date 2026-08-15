"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bath, BedDouble, ChevronLeft, ChevronRight, Ruler } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatBaths, formatPrice, formatSqft, formatStatus } from "@/lib/format";
import { FavoriteHeartButton } from "@/components/favorite-heart-button";
import { cn } from "@/lib/utils";

const statusStyles: Record<Property["status"], string> = {
  "for-sale": "bg-navy text-cream",
  "for-rent": "bg-navy text-cream",
  pending: "bg-signal-ink text-cream",
  sold: "bg-charcoal text-cream",
};

export function PropertyCard({ property, priority = false }: { property: Property; priority?: boolean }) {
  const [index, setIndex] = useState(0);
  const hasMultiple = property.images.length > 1;

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((i) => (i + 1) % property.images.length);
  };
  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((i) => (i - 1 + property.images.length) % property.images.length);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden border-2 border-foreground bg-card shadow-brutal-sm transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal">
      <Link
        href={`/listings/${property.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View details for ${property.title}`}
      />

      <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
        {property.images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${property.title}, photo ${i + 1} of ${property.images.length}`}
            fill
            priority={priority && i === 0}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cn(
              "object-cover transition-opacity duration-500 ease-out",
              i === index ? "opacity-100" : "opacity-0"
            )}
          />
        ))}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span
            className={cn(
              "border-2 border-foreground px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
              statusStyles[property.status]
            )}
          >
            {formatStatus(property.status)}
          </span>
          <FavoriteHeartButton
            propertyId={property.id}
            buttonClassName="relative z-20 flex h-8 w-8 items-center justify-center border-2 border-foreground bg-white text-navy transition-transform hover:scale-105"
            iconClassName="h-4 w-4"
          />
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 gap-1">
              {property.images.map((src, i) => (
                <span
                  key={src}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-4 bg-white" : "w-1.5 bg-white/60"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-heading text-xl font-semibold text-navy">{formatPrice(property)}</p>
        </div>
        <h3 className="line-clamp-1 text-sm font-medium text-foreground">{property.title}</h3>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {property.address.neighborhood}, {property.address.city} {property.address.state}
        </p>

        {property.type !== "land" && property.type !== "commercial" ? (
          <div className="mt-1 flex items-center gap-4 border-t border-border pt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-gold" strokeWidth={1.75} />
              {property.beds} bd
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-gold" strokeWidth={1.75} />
              {formatBaths(property.baths)} ba
            </span>
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4 text-gold" strokeWidth={1.75} />
              {formatSqft(property.sqft)}
            </span>
          </div>
        ) : (
          <div className="mt-1 flex items-center gap-4 border-t border-border pt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4 text-gold" strokeWidth={1.75} />
              {property.sqft > 0 ? formatSqft(property.sqft) : "Lot size varies"}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
